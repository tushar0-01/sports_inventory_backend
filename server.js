const express=require('express')
const app=express();
require('dotenv').config();
const Router=require('./routes/routes')
require('./config/db')()
const bodyparser=require('body-parser');
const swagger = require('./swagger')






swagger(app)
app.use(bodyparser.json())
const PORT = (process.env.PORT ?? 4000);
app.listen(PORT,()=>{
    console.log("server is running.....",PORT);
});

app.use('/api',Router)



app.get('/',(req,res)=>{
    res.send("welcome to the server");
})