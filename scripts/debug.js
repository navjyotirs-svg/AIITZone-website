const { Client } = require('ssh2');
const conn = new Client();
conn.on('ready', () => {
  conn.exec('echo "@Navjyoti04321" | sudo -S mysql aiitzone_database -e "SELECT id, public_id, customer_id, order_number, status, total_paise FROM orders ORDER BY id DESC LIMIT 5"', (err, stream) => {
    if (err) throw err;
    stream.on('close', (code, signal) => {
      conn.end();
    }).on('data', (data) => {
      console.log('STDOUT: ' + data);
    }).stderr.on('data', (data) => {
      console.log('STDERR: ' + data);
    });
  });
}).connect({
  host: '148.66.158.25',
  port: 22,
  username: 'gskngspl',
  password: '@Navjyoti04321',
  readyTimeout: 20000,
});
