import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app=express();
const PORT=2375;
const uri="mongodb+srv://larisadragomir903_db_user:larisaDB67_@bendlarisa.ntokvbi.mongodb.net/"

mongoose.connect("mongodb+srv://larisadragomir903_db_user:larisaDB67_@bendlarisa.ntokvbi.mongodb.net/").then(() =>{
    console.log("da ma daa");
}).catch((e) =>{
    console.log(e);
})

app.use(cors())
app.use(express.json())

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

app.post("/user-post", async (req, res)=>{

    console.log(req.body);
    
    userModel.create({
            name: req.body.name,
            phonenumber: req.body.phone,
            email: req.body.email,
            password: req.body.password,
            confirmpass: req.body.confirmpass
    });

    res.status(200).send()
})

app.listen(PORT, () =>{

    console.log("Viata de caine");

})

startServer();