import React , {useEffect, useState} from 'react'
import './Login.css'
import logo from '../../assets/netflix.png'

const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    // replace with real auth flow
    const form = e.target
    const email = form.email.value
    console.log('Sign in:', email)
  }

  const [signState, setSignState] = useState("Sign in")

  return (
    <div className="login">
      <img src={logo} className="login-logo" alt="Netflix" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form onSubmit={handleSubmit}>
          {signState==="Sign Up"?<input name="name" type="text" placeholder="Your name" />:<></>}
          <input name="email" type="email" placeholder="Email or phone number" />
          <input name="password" type="password" placeholder="Password" />
          <button type="submit">{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input id="remember" type="checkbox" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <p>Need help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signState==="Sign in"?
          <p>New to Netflix? <span className="form-switch-span" onClick={()=>{setSignState('Sign Up')}}>Sign Up Now</span></p>
          :<p>Already have account? <span className="form-switch-span" onClick={()=>{setSignState('Sign In')}}>Sign In Now</span></p>
          }
        </div>
      </div>

    </div>
  )
}

export default Login;