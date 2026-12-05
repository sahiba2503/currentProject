
import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const [detail, setDetail] = useState([]);

  function signupFormHandle(e) {
    e.preventDefault();

    if (
      email.trim() === "" ||
      name.trim() === "" ||
      password.trim() === ""
    ) {
      setMessage("All fields are required");
      return;
    }
    else if (
      email.trim().length < 3 ||
      name.trim().length < 3 ||
      password.trim().length < 3
    ) {
      setMessage("All fields must contain at least 3 characters");
      return;
    }
    else {
      const object = {
        email: email,
        name: name,
        password: password
      };

      fetch("http://localhost:3000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(object)
      })
        .then((data) => data.json())
        .then((res) => {
          setMessage(res.message);

          setDetail([...detail, object]);

          console.log(object);
          console.log(detail);

          setEmail("");
          setName("");
          setPassword("");
        })
        .catch((err) => {
          console.log("Please try again", err);
        });
    }
  }

  return (
    <div>
      <form onSubmit={signupFormHandle}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Signup</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default App;
