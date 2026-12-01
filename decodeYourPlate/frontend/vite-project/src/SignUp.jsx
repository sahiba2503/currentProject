

// function SignUp() {
//   return (
   
//     <div className='AuthContainer'>
     
//         <div className='Container'>
//           {" "}
//           <p>Already have a blog ? </p>
//           <button>Log in</button>
//         </div>
//         <div className='claimContainer'>
//           <h2>Claim your corner</h2>
         
//           <label>Your blog address</label>
//           <input placeholder='https://john.blogify.com' />
//           <label>Your name</label>
//           <input placeholder='🧑‍🦱Ada Lovelace' />
//           <label>Email</label>
//           <input placeholder='john@doe.dev' />
//           <label>Password</label>
//           <input placeholder='At least 8 characters' />
//                   </div>
//         <div className='claimbtn'>
//           <button className='createbtn'> Create my blog</button>
//           <button>Continue with Google</button>
//           <button>Continue with GitHub</button>
          
//         </div>
      
//     </div>
//   );
// }

// export default SignUp;


import { useState } from "react";

function SignUp() {
  const [formData, setFormData] = useState({
    blogAddress: "",
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:3000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);

        if (data.success) {
          setFormData({
            blogAddress: "",
            name: "",
            email: "",
            password: ""
          });
        }
      })
      .catch((error) => {
        console.log(error);
        setMessage("Something went wrong");
      });
  }

  return (
    <div className="AuthContainer">

      <div className="Container">
        <p>Already have a blog?</p>
        <button type="button">Log in</button>
      </div>

      <form onSubmit={handleSubmit}>

        <div className="claimContainer">
          <h2>Claim your corner</h2>

          <label>Blog address</label>
          <input
            type="text"
            name="blogAddress"
            placeholder="https://john.blogify.com"
            value={formData.blogAddress}
            onChange={handleChange}
            required
          />

          <label>Your name</label>
          <input
            type="text"
            name="name"
            placeholder="Ada Lovelace"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="john@doe.dev"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="At least 8 characters"
            value={formData.password}
            onChange={handleChange}
            minLength="8"
            required
          />
        </div>

        <div className="claimbtn">
          <button type="submit" className="createbtn">
            Create my blog
          </button>

          <button type="button">Continue with Google</button>
          <button type="button">Continue with GitHub</button>
        </div>

      </form>

      <p>{message}</p>

    </div>
  );
}

export default SignUp;
