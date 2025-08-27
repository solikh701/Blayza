const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('Тестовый сервер работает!');
});
server.listen(8000, '0.0.0.0', () => {
  console.log('Сервер запущен на http://0.0.0.0:8000/');
});