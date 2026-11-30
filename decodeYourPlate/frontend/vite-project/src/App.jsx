import "./App.css"
 import Home from "./home"
 import SignUp from "./SignUp";
 import SignIn from "./SignIn";
import {Routes,Route} from "react-router-dom"
function App() {
  return (
    <div>
      <Routes>
       <Route path="/" element={<Home/>}/>
       <Route path="/signUp" element={<SignUp/>}/>
        <Route path="/signIn" element={<SignIn/>}/>
      </Routes>
     
    </div>
  )
}

export default App
