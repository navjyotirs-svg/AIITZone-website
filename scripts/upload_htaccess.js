const { Client } = require('ssh2');
const fs = require('fs');
const conn = new Client();
conn.on('ready', () => {
    conn.sftp((err, sftp) => {
        if (err) throw err;
        const localPath = 'public/.htaccess';
        const remotePath = '/home/aiitzone/public_html/.htaccess';
        sftp.fastPut(localPath, remotePath, (err) => {
            if (err) throw err;
            console.log('Successfully uploaded .htaccess');
            conn.end();
        });
    });
}).connect({
    host: '148.66.158.25',
    port: 22,
    username: 'gskngspl',
    password: '@Navjyoti04321'
});
