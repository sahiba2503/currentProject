import { useState } from "react";

function App() {
  const [email,setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [detail,setDetail] = useState([]);

  function signupFormHandle(e){
   e.preventDefault();
   if(email.trim() === "" || name.trim() === "" || password.trim() === ""){
    setMessage("name");
    return;
   }
   else if (email.length < 3 || name.trim < 3 || password.trim < 3){
    setMessage("email");
   return;
   }
   else{
    const object = {
      email:email,
      name:email,
      password:password
    }
    setDetail([...detail,object]);
    console.log(object);
    console.log(detail);
    setEmail("");
    setName("");
    setPassword("");
   }

  }
  return (
    <div>
      <form >
      <input type="email" placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
      <input type="text" placeholder="Enter your name" value={name} onChange={(e)=>setName(e.target.value)}/>
      <input type="password" placeholder="Enter your password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
      <button onClick={signupFormHandle}>click</button>
      </form>
      <p>{message}</p>
    </div>
  )
}

export default App
