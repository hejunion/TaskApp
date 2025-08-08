import { useState , useEffect} from 'react';
import { FaSignInAlt  } from 'react-icons/fa';

import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { toast } from 'react-toastify';

import { loginUser, reset } from '../features/auth/authSlice'; // Adjust the import path as necessary

import Spiner from "./Spanner";


const Login = () => {
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: ''
  });

  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    if (isError) {
      toast.error(message);
    }
    if (isSuccess || user) {
      navigate('/dashboard');
    }
    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);  
  

  const handleChange = (e) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Logging in:', loginForm);
    const { email, password } = loginForm;
    dispatch(loginUser({ email, password }));
  };

  return (
    <div>
      <section className="form" style={{ textAlign: 'center' }}>
        <h2><FaSignInAlt /> Login</h2>
      </section>
      <section className="form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email:</label>
          <input
            className="form-control"
            type="email"
            name="email"
            value={loginForm.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            className="form-control"
            type="password"
            name="password"
            value={loginForm.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="btn btn-block">
          Login
        </button>
      </form>
      </section>
    </div>
  );
}

export default Login;