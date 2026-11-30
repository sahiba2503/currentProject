


function SignIn() {
  return (
    <div className='AuthContainer'>
     
        <div className='claimContainer'>
          <h2>Log in to your notebook</h2>
          <label>Email</label>
          <input placeholder='✉️john@doe.dev' />
            </div>
        <div className='claimbtn'>
          <button className='createbtn'>⩥Email me a magic link</button>
          <button>Continue with Google</button>
          <button>Continue with GitHub</button>
                  </div>
      
    </div>
  );
}

export default SignIn;
