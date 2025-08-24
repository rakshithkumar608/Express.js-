 import express from 'express';
 import bcrypt from 'bcryptjs';
 import jwt from 'jsonwebtoken';
// import session from 'express-session'
// import cookieParser from "cookie-parser";
const app = express();

const PORT = 3009;
// app.use(cookieParser())
app.use(express.json())

// app.use(session({
//   secret: 'sample-secret',
//   resave: false,
//   saveUninitialized: false
 
// }));

const users = []

//when user enter this details all the details wiil saved
app.post('/register',async (req,res)=>{
  const {username,password} = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({
    username,
    password:hashedPassword
  })
  res.send("User Registered Successfully");
})

//login details
app.post('/login',async (req,res)=>{
  const {username,password} = req.body;
const user = users.find(user=>user.username === username)
if (!user || !(await bcrypt.compare(password, user.password))) {
  return res.send("Invalid Credentials");
}
  const token = jwt.sign({username:username},'test#secret') 
  res.json({ token });
})


app.get('/dashboard',(req,res) =>{
  try{
 const token = req.header("Authorization");
 const decoded = jwt.verify(token,'test#secret')
  if (decodedToken.username){
    res.send(`welcome ${decodedToken.username}`);
  }else{
    res.send('access denied')
  }
}catch (error) {
   res.send('access denied')
}
})

 // Start the server
app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
 });