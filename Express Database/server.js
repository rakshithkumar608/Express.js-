import express from 'express';
import { connectDB } from './config/db.js';
import { Person } from './models/person.js';


const app = express();
const PORT = 3000;
app.use (express.json());

await connectDB();

app.get('/', (req, res) => {
  res.send('Hello Express!')
})

//saving data in mangodb
app.post("/person", async(req, res) => {
 
  const{ email,name,age } = req.body
  const newPerson = new Person({
    name,
    age,
    email
  })
  await newPerson.save();
  console.log(newPerson)
  res.send("Person data received");
});

app.post("/person", async(req, res) => {
try{
    const{ email,name,age } = req.body
  const newPerson = new Person({
    name,
    age,
    email
  })
  await newPerson.save();
  console.log(newPerson)
  res.send("Person data received");
}catch (error) {
  console.error(error);
  res.status(500).json({ message: error.message });
}
});


//updating data in mongodb
app.put("/person", async(req, res) => {
 
  const{ id} = req.body

  const personData = await Person.findByIdAndUpdate(id,{age:'28'})
  //directly modify the data
//   personData.age = 30
//   await personData.save()
  console.log(personData)
  res.send("Person updata received");
});


//deleting data in mongodb
app.delete("/person/:id",async (req,res)=>
{
  const {id} = req.params
await Person.findByIdAndDelete(id)
res.send('User deleted')
})





// Start the server
app.listen(PORT, () => {
console.log(`Server is listening at http://localhost:${PORT}`);
        });