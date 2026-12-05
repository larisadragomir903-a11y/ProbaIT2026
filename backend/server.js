import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app=express();
const PORT=2375;
const uri="mongodb+srv://larisadragomir903_db_user:CvNOr7LyLj684Jl8@bendlarisa.ntokvbi.mongodb.net/"

app.use(cors())

async function startServer() {
  try {
    await mongoose.connect(uri);
    console.log("yeaahhh");

    app.listen(PORT, () => {
      console.log("porneste de pe", PORT);
    });
  } catch (err) {
    console.log("hell naahh:", err.message);
  }
}

const userSchema=new mongoose.Schema({
    name: String,
    email: String,
    phonenumber: String,
    password: String,
    confirm: String,
})

const userModel= new mongoose.model("users", userSchema);

app.post("/user-post", (req, res)=>{

    userModel.create({
            name: req.body.name,
            phonenumber: req.body.phonenumber,
            email: req.body.email,
            password: req.body.password,
            confirm: req.body.confirm
    });

    res.status().send()
})

startServer();