// //here we are using node.js to create server
// const express = require("express");
// const cors = require("cors");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// const student = {
//   email: "",
//   password: "",

// };
// //sign up
// app.post("/signup",(req,res)=>{
//   const {email,password} = req.body;
//   student.email = email;
//   student.password = password;

//   if(email === user.email && password === user.password){
//     res.status(200).json({message:"sign up is success full"});
//   }
//   else{
//     res.status(400).json({message:"invalid email and password"});
//   }
// });

// // Login API
// app.post("/login", (req, res) => {
//   const { email, password } = req.body;
//   //or   const email = req.body.email;             const password = req.body.password;

//   // Check email and password
//   if (email === student.email && password === student.password) {
//     res.status(200).json({
//       message: "Login successful",
//     });
    
//   } else {
//     res.status(401).json({
//       message: "Invalid email or password",
//     });
   
//   }
// });

// // Start server
// app.listen(3000, () => {
//   console.log("Server  is running on port 3000");
// });


const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Temporary user storage
const users = {};


// =============== SIGNUP API ===============

app.post("/signup", (req, res) => {

  const { email, password } = req.body;

  // Check empty fields
  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  // Check input types
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      message: "Invalid input"
    });
  }

  const userEmail = email.trim().toLowerCase();

  // Check password length
  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must contain at least 8 characters"
    });
  }

  // Check whether user already exists
  if (users[userEmail]) {
    return res.status(409).json({
      message: "Email already exists"
    });
  }

  // Store user
  users[userEmail] = {
    email: userEmail,
    password: password
  };

  res.status(201).json({
    message: "Signup successful"
  });

});


// =============== LOGIN API ===============

app.post("/login", (req, res) => {

  const { email, password } = req.body;

  // Check empty fields
  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  // Check input types
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({
      message: "Invalid input"
    });
  }

  const userEmail = email.trim().toLowerCase();

  // Find user
  const existingUser = users[userEmail];

  if (!existingUser) {
    return res.status(401).json({
      message: "Invalid email or password"
    });
  }

  // Check password
  if (password !== existingUser.password) {
    return res.status(401).json({
      message: "Invalid email or password"
    });
  }

  res.status(200).json({
    message: "Login successful"
  });

});


// =============== START SERVER ===============

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
