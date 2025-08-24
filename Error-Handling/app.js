 import express from 'express';

const app = express();

const PORT = 3007;

app.use(express.json())
//uncaugth error
process.on("uncaughtException",(err)=>{
console.log(TypeError)
process.exit(1)
 })

 process.on("unhandledRejection",(reason,Promise) =>{
  console.log(reason)
 })

 
app.get('/',(req, res) =>{
  res.send('Hello World');
})


// Synchronous Error
app.get('/sync-error', (req, res,next) =>{
try{
   throw new Error("Something went wrong ");
} catch(error){
    next(error)
}
})

//Asynchronous Error
app.get('/async-error', async (req, res, next) =>{
 try {
    await Promise.reject(new Error('Something went wrong'))
 } catch (error) {
  next(error)
 }
})


//Global handling middle ware to handle errors in app.js
app.use((err,req,res,next) =>{
 console.log(err.message)
 console.log(err.stack);
 res.status(500).send(err.message)
 
})




app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
 });