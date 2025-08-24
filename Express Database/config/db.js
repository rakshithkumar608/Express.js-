import mongoose from "mongoose"; 

export const connectDB = async () =>{
  const MONGODB_URI = 'mongodb+srv://Rakshith:Rakshithrk17@cluster0.hiykqto.mongodb.net/express'
  
  await mongoose.connect(MONGODB_URI).then(() =>{
    console.log("Database connected")
  }
  
  )
}