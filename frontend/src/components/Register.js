import React, { useEffect, useState } from "react";
import { FaUser } from 'react-icons/fa';

import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser, reset } from '../features/auth/authSlice'; // Adjust the import path as necessary
import { toast } from 'react-toastify';

import Spiner from "./Spanner";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isLoading, isError, isSuccess, message } = useSelector((state) => state.auth);

  useEffect( () => {
    if (isError) {
      toast.error(message);
    }
    if (isSuccess || user) {
      navigate('/');
    }
    dispatch(reset());
  }, [user,  isError, isSuccess, message, navigate, dispatch]); 

  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
    password2: "",
  });

  const handleChange = (e) => {
    setRegisterForm({
      ...registerForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle registration logic here
    console.log("Registering user:", registerForm);
    const { name, email, password, password2 } = registerForm;
    if (password !== password2) {
      toast.error("Passwords do not match");
      return;
    }
    dispatch(registerUser({ name, email, password }));
  };

  return (
    isLoading ? 
      <Spiner />
    : 
    <>
    <div>
      <section className="heading" style={{ textAlign: 'center' }}>
        <h1><FaUser /></h1>
        <p>Please create an Account</p>
      </section>
      <section className="form">
        <form onSubmit={handleSubmit} className="form">
          <div className="form-group">
            <label>Name:</label>
            <input
              className="form-control"
              type="text"
              name="name"
              value={registerForm.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              className="form-control"
              type="email"
              name="email"
              value={registerForm.email}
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
              value={registerForm.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Confirm Password:</label>
            <input
              className="form-control"
              type="password"
              name="password2"
              value={registerForm.password2}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <button type="submit" className="btn btn-block">
              Register
            </button>
          </div>
        </form>
      </section>
    </div>
    </>
  );
};

export default Register;
