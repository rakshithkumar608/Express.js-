 import express from 'express';
import cookieParser from "cookie-parser";

const app = express();

const PORT = 3001;
app.use(cookieParser());

//pasing cookies
app.get('/', (req, res) => {
  res.cookie('name','express-app',{ maxAge : 360000})
  res.send('Hello Express!')
})

app.get('/fetch', (req,res) =>{
console.log(req.cookies)
res.send('API called')
})

//renoving cookie manually
app.get('/remove-cookie',(req,res)=>{
  res.clearCookie('name')
  res.send("cookie removed");
})

 // Start the server
app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
 });