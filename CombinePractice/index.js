let express=require('express');
let app = express();
let mongoose = require('mongoose');
let host ="127.0.0.1";
let port =5500 
let uri="mongodb+srv://karan072527a1:Karan2004@clustermain.bsurc.mongodb.net/?retryWrites=true&w=majority&appName=ClusterMain"

    mongoose.connect(uri, {dbName: 'Products'})
      .then(() => {
        console.log("Database Connected");
      })
      .catch((err) => {
        console.error("Error", err.message);
      })

const document= new mongoose.Schema(
    {
        Name:String,
        RAM:String,
        Cost:Number
    }

)
const coll=mongoose.model("Mobiles",document)

app.get('/', (req,res) => {
    res.sendFile(__dirname+ '/index.html')
})
app.use(express.urlencoded({ extended: true}))
app.post('/submit',  async(req,res) => {
    try{
        let {Name,RAM,Cost}= req.body;
        let newDoc=new coll({Name,RAM,Cost})
        await newDoc.save()
        res.redirect('/all');
        
        
    
    }
    catch(err){
        (err)=>{
            console.error("Error", err.message);
            res.send('Error saving data')
        }
    }

   })
   app.get('/all',  async(req,res) => {
    try{
      let result = await coll.find()
      res.json(result)
       
    
    }
    catch(err){
        (err)=>{
            console.error("Error", err.message);
            res.send('Error saving data')
        }
    }
})
app.put('/update', async(req,res) => {
    try{
        await coll.updateMany({ Name: "Realme" }, { $set: { Cost: 1000000} });
        res.send('Data updated successfully')
    }
    catch(err){
        (err)=>{
            console.error("Error", err.message);
            res.send('Error saving data')
        }
    }
    })
    app.delete('/delete', async(req,res) => {
        try{
            await coll.deleteOne({ Name: "Nokio" } );
            res.send('Data updated successfully')
        }
        catch(err){
            (err)=>{
                console.error("Error", err.message);
                res.send('Error saving data')
            }
        }
        })
app.listen(port,host,() => {
    console.log(`Server is running on port 5500 http://${host}:${port}`);
})