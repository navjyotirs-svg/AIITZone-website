const ftp = require("basic-ftp");
const fs = require("fs");
const path = require("path");

async function deployMigrations() {
    const client = new ftp.Client();
    try {
        await client.access({
            host: "148.66.158.25",
            user: "gskngspl",
            password: "@Navjyoti04321",
            secure: false
        });

        const migrationFiles = fs.readdirSync(path.join(__dirname, "../backend/database/migrations"))
            .filter(f => f.endsWith(".sql"))
            .map(f => path.join(__dirname, "../backend/database/migrations", f))
            .sort();
            
        let allSql = fs.readFileSync(path.join(__dirname, "../backend/database/schema.sql"), 'utf8') + "\n";
        for (const file of migrationFiles) {
            allSql += fs.readFileSync(file, 'utf8') + "\n";
        }
        
        const phpScript = `<?php
        require_once __DIR__ . '/bootstrap.php';
        
        $sql = <<<SQL
        ${allSql}
        SQL;
        
        // Split by semicolon (naive, but enough for these files)
        $queries = explode(';', $sql);
        
        $db = \Ngspl\Api\Database::getInstance();
        $pdo = $db->getConnection();
        
        $success = 0;
        $errors = [];
        foreach ($queries as $q) {
            $q = trim($q);
            if (empty($q)) continue;
            try {
                $pdo->exec($q);
                $success++;
            } catch (Exception $e) {
                // Ignore duplicate columns or tables, just collect errors
                $errors[] = $e->getMessage();
            }
        }
        
        echo json_encode(['success' => true, 'queries_run' => $success, 'errors' => $errors]);
        unlink(__FILE__); // self destruct
        `;
        
        fs.writeFileSync(path.join(__dirname, "run_migrations.php"), phpScript);
        
        await client.ensureDir("/public_html/api");
        await client.uploadFrom(path.join(__dirname, "run_migrations.php"), "run_migrations.php");
        
        console.log("Uploaded run_migrations.php. Now curl https://aiitzone.com/api/run_migrations.php");
    } catch (err) {
        console.error("FTP error:", err);
    } finally {
        client.close();
    }
}
deployMigrations();
