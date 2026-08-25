const { Client } = require('ssh2');

const conn = new Client();
const config = {
  host: '148.66.158.25',
  port: 22,
  username: 'gskngspl',
  password: '@Navjyoti04321'
};

const cmd = process.argv[2] || 'whoami';

conn.on('ready', () => {
  conn.exec(cmd, (err, stream) => {
    if (err) throw err;
    stream.on('close', (code, signal) => {
      conn.end();
    }).on('data', (data) => {
      process.stdout.write(data);
    }).stderr.on('data', (data) => {
      process.stderr.write(data);
    });
  });
}).on('error', (err) => {
  console.error('SSH Error:', err);
}).connect(config);
