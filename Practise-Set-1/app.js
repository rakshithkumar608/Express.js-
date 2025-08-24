 import express from 'express';
import router from '../route.js';
// import { usernameServer, userSearch } from './servers.js';


        const app = express();

        const PORT = 3000;

      app.get('/', (req, res) => {
          res.send('Hey This is your user RK');
        });

app.use('/user',router);

// app.get("/about/:username", usernameServer);

// app.get ("/search",userSearch);



        // Start the server
        app.listen(PORT, () => {
          console.log(`Server is listening at http://localhost:${PORT}`);
        });