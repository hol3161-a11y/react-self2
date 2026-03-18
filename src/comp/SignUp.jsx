import React from 'react'
import '../css/signup.css'
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';

function SignUp() {
  const ariaLabel = { 'aria-label': 'description' };
  return (
    <div className='signup'>
      <h2>SIGN UP</h2>
      <div className='log'>
        <p>Create Account</p>
        <div className='container'>
        <Box
          component="form"
          sx={{ '& > :not(style)': { m: 1 } }}
          noValidate
          autoComplete="off"
        >
          <div className='text'>
            <Input placeholder="Full Name" inputProps={ariaLabel} />
            <Input placeholder="Email" inputProps={ariaLabel} />
            <Input placeholder="Password" inputProps={ariaLabel} />
          </div>
        </Box>
        <button>Create Account</button>
        <p>Already have an account? <a href='#'>Log In</a></p>
        </div>
      </div>
    </div>
  );
}

export default SignUp