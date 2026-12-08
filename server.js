const http = require('http');

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end('<h1>Hello Docker!</h1><p>My Node.js app is running.</p>');
}).listen(3000, '0.0.0.0', () => {
  console.log('Server running on port 3000');
});
