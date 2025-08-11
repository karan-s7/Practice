const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  // 1
  if (req.url == '/') {
    res.writeHead(200);
    res.end('Welcome to the Home Page');
  }
  // 2
  else if (req.url == '/about') {
    res.writeHead(200);
    res.end('About Us');
  }
  //3
  else if (req.url == '/contact') {
    res.writeHead(200);
    res.end('Contact Us');
  }
  // 4
  else if (req.url.startsWith('/greet')) {
    const parsedUrl = url.parse(req.url, true);
    if (parsedUrl.query.name) {
      res.writeHead(200);
      res.end(`Hello, ${parsedUrl.query.name}`);
    } else {
      res.writeHead(404);
      res.end('Page not found');
    }
  }
  // 5
  else if (req.url == '/products') {
    res.writeHead(200);
    res.end('Product List');
  }
  // 6
  else if (req.url == '/services') {
    res.writeHead(200);
    res.end('Our Services');
  }
  // 7
  else if (req.url == '/help') {
    res.writeHead(200);
    res.end('Help Page');
  }
  // 8
  else if (req.url == '/blog') {
    res.writeHead(200);
    res.end('Blog Posts');
  }
  // 9
  else if (req.url == '/team') {
    res.writeHead(200)
    res.end('Meet Our Team');
  }
  // 10
  else {
    res.writeHead(404);
    res.end('404 - Page Not Found');
  }
  
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
