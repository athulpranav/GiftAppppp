import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { mycontext } from './Mycontext';
import './Reg.css';

export function Registration() {
  const { user, setUser } = useContext(mycontext);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const nav = useNavigate();

  const userAlreadyRegistered = () => {
    return user.find((data) => data.email === email);
  };

  const validateEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const handleButtonClick = () => {
    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address.');
      return;
    } else {
      setEmailError('');
    }

    if (!validatePassword(password)) {
      setPasswordError('Password must be at least 6 characters long.');
      return;
    } else {
      setPasswordError('');
    }

    if (userAlreadyRegistered()) {
      alert('User already registered. Please use a different email.');
      return;
    }

    const userData = { name, email, password };
    setUser([...user, userData]);

    nav('/login');
    console.log('Registered user:', userData);
  };

  return (
    <div className='img'>
      <div className='wrapper'>
        {/* Home Icon Button */}
        <div className='home-button'>
          <Link to="/" className='home-link'>
            <i className="fa fa-home"></i> Home
          </Link>
        </div>

        <form>
          <h1>Register</h1>

          <div className='input-box'>
            <input
              type='text'
              placeholder='Full Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className='input-box'>
            <input
              type='email'
              placeholder='Email Address'
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError('');
              }}
            />
            {emailError && <p className='error-message'>{emailError}</p>}
          </div>

          <div className='input-box'>
            <input
              type='password'
              placeholder='Password'
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError('');
              }}
            />
            {passwordError && <p className='error-message'>{passwordError}</p>}
          </div>

          <button onClick={handleButtonClick} type='button' className='btn'>
            Sign Up
          </button>

          <div className='register-link'>
            <p>
              Already have an account? <Link to='/login'>Login</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
