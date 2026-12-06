const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
let users = [];
app.post("/updatePass",(req,res)=>{
    let {name,email,newPassword} = req.body;
    let obj = {name:name,email:email,password:newPassword};
    users.push(obj);

  res.json({
        message: "Signup successful"
    });

});

app.post("/signup",(req,res)=>{
    let {name,email,password} = req.body;
    let obj = {name:name,email:email,password:password};
    users.push(obj);

  res.json({
        message: "Signup successful"
    });

});


app.listen(3000,()=>{
    console.log("server is running on port 3000");
})
