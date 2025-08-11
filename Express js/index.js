// // let express = require('express');
// // let app = express();
// // let host = "127.0.0.1";
// // let port = 3000;

// // app.get('/', (req, res) => {
// //     res.send(`<h1>Welcome to home page!<h1>`);
// // });
// // app.get('/about', (req, res) => {
// //     res.send(`<p>Welcome to about page!<p>`);
// // });
// // app.get('/product', (req, res) => {
// //     res.send(`<h3>Product page!<h3>`);
// // });

// // app.listen(port,host, () => {
// //     console.log(`Server is running on port http://${host}:${port} `);
// // });


// const express=require("express")
// // Importing all the routes
// const homeroute=require("C:\Users\karan\OneDrive\Documents\Vscode\Practice CCC\Express js\routes\home.js")
// const loginroute=require(".C:\Users\karan\OneDrive\Documents\Vscode\Practice CCC\Express js\routes\login.js")

// // Creating express server
// const app=express()

// // Handling routes request
// app.use("/",homeroute)
// app.use("/",loginroute)
// app.listen((3000),()=>{
//     console.log("Server is Running")
// })
// // Importing the 'product' route
// const productroute = require("./routes/product");

// // Handling the '/product' route request
// app.use("/", productroute);

const express = require('express');
const router = express.Router();


router.get('/contact', (req, res) => {
    res.send('<h1>Welcome to the Contact page</h1>');
});

router.get('/product', (req, res) => {
    res.send('<h2>Welcome to the Product page</h2>');
});

router.get('/about', (req, res) => {
    res.send('<h3>Welcome to the About page</h3>');
});

// Export the router
module.exports = router;