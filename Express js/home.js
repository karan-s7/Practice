const express = require('express');
const app = express();
const newpage = require('./index'); // Import the router

const host = 'localhost';
const port =  4545;

// Mount the router at /home
app.use('/', newpage);

app.get('/', (req, res) => {
    res.send('<h1>Hello from Express</h1>');
});

// Start the server
app.listen(port, host, () => {
    console.log(`Server runs on http://${host}:${port}`);
});