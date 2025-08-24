import mongoose from "mongoose";

const personSchema = new mongoose.Schema(
  {
    //adding unique users
    name: { type: String, require: true }, //String,
    age: { type: Number, require: true }, //Number,
    email: { type: String, require: true, unique: true }, //String,
    userOrder : {type:Object, default:{}}
  },
  { timestamps: true, minimize:false}
);

export const Person = mongoose.model("Person", personSchema)