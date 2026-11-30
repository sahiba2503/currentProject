

function SignUp() {
  return (
   
    <div className='AuthContainer'>
     
        <div className='Container'>
          {" "}
          <p>Already have a blog ? </p>
          <button>Log in</button>
        </div>
        <div className='claimContainer'>
          <h2>Claim your corner</h2>
         
          <label>Your blog address</label>
          <input placeholder='https://john.blogify.com' />
          <label>Your name</label>
          <input placeholder='🧑‍🦱Ada Lovelace' />
          <label>Email</label>
          <input placeholder='john@doe.dev' />
          <label>Password</label>
          <input placeholder='At least 8 characters' />
                  </div>
        <div className='claimbtn'>
          <button className='createbtn'> Create my blog</button>
          <button>Continue with Google</button>
          <button>Continue with GitHub</button>
          
        </div>
      
    </div>
  );
}

export default SignUp;
