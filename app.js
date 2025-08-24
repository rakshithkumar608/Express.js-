 import express from 'express';

// import router from './route.js';

// import { searchController, usernameController } from './controller.js';

const app = express();

const PORT = 3000;

//serving static files
app.use('/public',express.static("public"));
app.use('/images',express.static("images"));

app.get('/', (req, res) => {
  res.send('Hello Express!')
})

//set ejs as view engine
// app.set('view engine','ejs');

// Application-level middleware - write7
// app.use((req,res,next)=>{
//   console.log('Start')

// res.on('finish',()=>{
//   console.log('End')
// })
//   next()
// })

//Middleware - function that runs before the route handler-write6
// app.use('/welcome',(req, res, next) => {
//     console.log('A new request received at ' + new Date().toISOString());
//     next();
// });

//  write below the middlewrare-ejs template-write9
// app.get('/', (req, res) => {
//     res.render('index', { userName: 'Rakshith' }); // ✅ Pass userName
// });

        // Error-handling middleware - write8
// app.get('/error',() =>{
//   throw new Error("This is an error");
// })        
// app.use((err,req,res,next)=>{
//   console.log('err.message')
//   res.send('Internal serverError')
// })

//aplying middile ware to specific route-write5
// app.get('/welcome', (req, res) => {
//   res.send('welcome to express  app');
//         });        

//multiple params - write4
// app.get('/things/:name/:id', (req, res) => {
//     const { name, id } = req.params;
    
//     // Validate id format
//     if (!/^[0-9]{5}$/.test(id)) {
//         return res.status(400).json({ error: 'ID must be exactly 5 digits' });
//     }
    
//     res.json({
//         id,
//         name
//     });
// });

//catch-all invalid route-write3
// function functionName (parameters) {
//   app.get('*', (req, res) => {
//       res.status(404).json({
//           error: 'Route not found',
//           message: 'The requested route does not exist',
//           path: req.originalUrl
//       });
//   });
// }



// app.use('/user',router)     

// app.use(express.json())

// POST Request
// app.post('/user' ,(req, res) =>{
// const { name, email} = req.body 
// res.json({
//   message: `User ${name} with email ${email} created successfully!`,
// });
// })

// PUT Request-write1
// app.put('/user/:id', (req, res) => {
//   const userId = req.params.id;
//   const { name, email} = req.body
//   res.json({
//     message: `Userid :${userId} with name :${name}, email :${email} updated successfully!`,
// })
// })

// DELETE Request-write2
// app.delete('/user/:id', (req, res) =>{
// const userId = req.params.id;
// res.json({
//   message: `Userid :${userId} deleted successfully!`,
//  })
// })
      // Route Parameters
        // app.get('/user/:username',usernameController)


      // Query Parameters
        // app.get('/search',searchController)


        //   // Define a route for the about
        // app.get('/about', (req, res) => {
        //   res.send('This is about Route');
        // });

        //    // Define a route for the contact
        // app.get('/contact', (req, res) =>{
        //   res.send('This is contact Route');
        // });


        // Start the server
        app.listen(PORT, () => {
          console.log(`Server is listening at http://localhost:${PORT}`);
        });