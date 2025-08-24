 import express from 'express';

const app = express();

const PORT = 3007;

app.use(express.json())

app.get('/',(req, res) =>{
  res.send('Hello World');
})

//GET ALL product
app.get('/api/products',(req,res) =>{
  const products = [
    { id: 1, name: 'Laptop', price:'20,000'},
   { id: 2, name: 'mobile', price:'10,000'},
   { id: 3, name: 'CPU', price:'5,000'},
  ]

  res.status(200).json({products})
})

//Data of single product get a single product
app.get('/api/products/:id',(req,res)=>{
const products = [
    { id: 1, name: 'Laptop', price:'20,000'},
   { id: 2, name: 'mobile', price:'10,000'},
   { id: 3, name: 'CPU', price:'5,000'},
  ]
  const product =products.find(p => p.id === Number(req.params.id))

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.status(200).json(product)
})


//create a new product
app.post('/api/products',(req,res)=>{
  const newProduct = req.body
  newProduct.id = Date.now()
  res.status(201).json(newProduct);
})





app.listen(PORT, () => {
  console.log(`Server is listening at http://localhost:${PORT}`);
 });