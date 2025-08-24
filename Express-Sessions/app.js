 import express from 'express';
import session from 'express-session'
import cookieParser from "cookie-parser";
const app = express();

const PORT = 3002;
app.use(cookieParser())

app.use(session({
  secret: 'sample-secret',
  resave: false,
  saveUninitialized: false
 
}));

app.get('/pass', (req, res) => {
  try {
    if (req.session.page_views) {
      req.session.page_views++;
      res.send(`You have visited this page ${req.session.page_views} times`);
    } else {
      req.session.page_views = 1;
      res.send("Welcome to this page for the first time!");
    }
  } catch (error) {
    res.status(500).send('Error processing session');
  }
});

app.get('/remove-visit',(req,res) => {
  req.session.destroy()
  res.send("session removed");
})

//pasing cookies
app.get('/', (req, res) => {
  res.send('Hello Express!')
})





 // Start the server
app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
 });