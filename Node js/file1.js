// let m = require('./Sample.js');
// let { add, sub } = m;
// console.log(`Sum: ${add(2, 3)}`);
// console.log(`Sum: ${sub(2, 3)}`);

// const url=require('url');
// const url2 = "https://www.google.co.in"
// const url3=url.parse(url2, true);
// console.log(url3.protocol);
// console.log(url3.hostname);

// const a=require('querystring');
// const b="id:1234&Name:Karan";
// const c=a.parse(b);
// console.log(c)

// const a=require('querystring');
// const b={ id:1234, Name:"Karan"};
// const c=a.stringify(b);
// console.log(c)

let query=require('querystring');
let str="Hello@karan";
let e=query.escape(str);
console.log(e);
let d= query.decode(str);
console.log(d);