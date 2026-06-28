import { useState } from 'react'
import './App.css'
import SignupPage from './Signup' 
import logo from './assets/logo.png'
import leavesTop from './assets/leaves-top.png'
import leavesLeft from './assets/leaves-left.png'

function App() {
  const [currentPage, setCurrentPage] = useState('login')

  return (
    <div className="login-page">
      <img src={leavesTop} className="leaves-top" alt="" />
      <img src={leavesLeft} className="leaves-left" alt="" />
      
      <div className="logo-box">
        <img src={logo} alt="Bonsai Digital" />
      </div>

      {currentPage === 'login' ? (
        <LoginPage onSwitchToSignup={() => setCurrentPage('signup')} />
      ) : (
        <SignupPage onSwitchToLogin={() => setCurrentPage('login')} />
      )}
    </div>
  )
}

function LoginPage({ onSwitchToSignup }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    if (email && password) {
      alert(`Login success! Welcome ${email}`)
    } else {
      alert('Please enter email and password')
    }
  }

  return (
    <>
      <div className="login-box">
        <h1>Welcome Back!</h1>
        <p className="subtitle">Login to continue...</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email Id</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <div className="forgot">Forget Password?</div>
          
          <div className="signup-line">
            Don't have an account?
            <button type="button" className="signup-btn" onClick={onSwitchToSignup}>
              Sign Up -&gt;
            </button>
          </div>
        </form>
      </div>

      <div className="bottom-bar">
        <button onClick={handleLogin} className="main-login-btn">LOGIN</button>
      </div>
    </>
  )
}

export default App