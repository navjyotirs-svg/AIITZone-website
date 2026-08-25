const { Client } = require('ssh2');
const fs = require('fs');
const path = require('path');

const conn = new Client();
const config = {
  host: '148.66.158.25',
  port: 22,
  username: 'aiitzone',
  password: 'AiitZone2026!@#$'
};

const localBackendDir = path.join(__dirname, '..', 'backend');
const remoteBackendDir = 'public_html/api';
const localFrontendDir = path.join(__dirname, '..', 'out');
const remoteFrontendDir = 'public_html';

async function uploadDir(sftp, localPath, remotePath) {
  if (!fs.existsSync(localPath)) return;
  const items = fs.readdirSync(localPath);
  for (const item of items) {
    if (item === 'node_modules' || item === '.git') continue;
    const localItemPath = path.join(localPath, item);
    const remoteItemPath = `${remotePath}/${item}`;
    const stat = fs.statSync(localItemPath);
    if (stat.isDirectory()) {
      try {
        await new Promise((resolve) => sftp.mkdir(remoteItemPath, resolve));
      } catch (e) {} // ignore if exists
      await uploadDir(sftp, localItemPath, remoteItemPath);
    } else {
      await new Promise((resolve, reject) => {
        sftp.fastPut(localItemPath, remoteItemPath, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
      console.log(`Uploaded ${remoteItemPath}`);
    }
  }
}

conn.on('ready', () => {
  console.log('SSH Connection ready');
  conn.sftp(async (err, sftp) => {
    if (err) throw err;
    console.log('SFTP session started');
    
    // Ensure public_html/api exists
    try {
      await new Promise((resolve) => sftp.mkdir('public_html', resolve));
    } catch(e) {}
    try {
      await new Promise((resolve) => sftp.mkdir('public_html/api', resolve));
    } catch(e) {}
    
    try {
      console.log('Uploading Backend API...');
      await uploadDir(sftp, localBackendDir, remoteBackendDir);
      console.log('Uploading Frontend Static Build...');
      await uploadDir(sftp, localFrontendDir, remoteFrontendDir);
      console.log('Upload complete!');
    } catch (err) {
      console.error('Upload failed:', err);
    }
    conn.end();
  });
}).connect(config);
