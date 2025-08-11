let express= require('express')
let app = express()
let data=require('./practicefetch')
let host ="127.0.0.1"
let port=5000

app.get('/details',(req,res)=>{
    res.json(data)
})
app.get('/details/name/:Name', (req, res) => {
    let Name = req.params.Name;
    let result = data.find((doc) => doc.Name === Name);
    res.json(result);
});
app.get('/details/age/:age', (req, res) => {
    let age = Number(req.params.age);;
    let result = data.find((doc) => doc.age === age);
    res.json(result);
});
app.listen(port,host,()=>{
    console.log(`Server is running on port http://${host}:${port}`)
})
