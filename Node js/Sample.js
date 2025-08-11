// let a=5;
// let b=10;
// console.log(`Sum : ${a + b}`);

// function calculate(a, b) {
    
//     return a + b;
// }
// console.log(calculate(10, 10));


// const div=(a,b) =>a/b;
// console.log(div(15,5));

// var a="Welcome"
// var b="Hello"

// console.log(a+b);
// var to=require("to-case");

// var a=to.lower("HeLLO");
// console.log(to.upper("hello"));
// console.log(a)
// console.log(to.title("welcome to sunaday samyal"));

// var http = require("http");
// let host="localhost";
// let http = require("http");
// let a = http.createServer(function(req, res){
//     res.writeHead(200, {"Content-Type": "text/plain"});
//     res.end("Hello World\n");
// })

// a.listen(8080, host);

// console.log(`Server running at http://${host}:8080`);

// let host = "127.0.0.1"
// let http = require('http');
// let fs = require('fs');

// let s1 = http.createServer(function (req, res) {
//     if (req.url === "/") {
//         fs.readFile('Portfolio.html', function(err, data) {
//             if (err) {
//                 res.writeHead(500, {'Content-Type': 'text/html'});
//                 res.end('<h1>Server Error</h1>');
//             } else {
//                 res.writeHead(200, {'Content-Type': 'text/html'});
//                 res.end(data);
//             }
//         });
//     } else if (req.url === "/portfolio.css") { // Adjust the path if necessary
//         fs.readFile('portfolio.css', function(err, data) {
//             if (err) {
//                 res.writeHead(500, {'Content-Type': 'text/css'});
//                 res.end('/* Server Error */');
//             } else {
//                 res.writeHead(200, {'Content-Type': 'text/css'});
//                 res.end(data);
//             }
//         });
//     } else if (req.url === "/about") {
//         res.writeHead(200, {'Content-Type': 'text/html'});
//         res.end('<h1>About Us</h1><p>This is the about page.</p>');
//     } else if (req.url === "/products") {
//         res.writeHead(200, {'Content-Type': 'text/html'});
//         res.end('<h1>Products Page</h1><p>Here are our products.</p>');
//     } else {
//         res.writeHead(404, {'Content-Type': 'text/html'});
//         res.end('<h1>Not Found!</h1><p>The page you are looking for does not exist.</p>');
//     }
// })

// s1.listen(8484, host)
// console.log("Listening on " + host);

// const url=require('url');
// const baseUrl="http://www.google.com";
// const shortUrl=relaiveurl="/about";
// const r=url.resolve(baseUrl, shortUrl);
// console.log(r);
//  let http = require('http');
//  const host = "127.0.0.1";
//  const port = 3000;
//  let server = http.createServer((req, res) => {
//     if(req.url=='/'){
//      res.writeHead(200);
//      res.write("Hello Home Page");
//      res.end();
//     }
//     else if(req.url=='/about'){
//      res.writeHead(200);
//      res.write("About Page");
//      res.end();
//     }
//     else{
//      res.writeHead(404);
//      res.write("Page not found");
//      res.end();
//     }
//  });

//  server.listen(port, host, () => {
//      console.log(`Server running at http://${host}:${port}`);
//  });

function add(a,b){
    return a + b;
}
function sub(a,b){
    return a - b;
}
module.exports={add,sub};
 