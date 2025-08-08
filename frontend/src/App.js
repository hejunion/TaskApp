import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import TaksList from './components/TaskList';

import Header from './components/Headers';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import HomePage from './components/HomePage';

function App() {
  return (
    <>
    <Router>
      <div>
        <Header />
      </div>
      <Routes> 
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/alltasks" element={<TaksList />} />
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router> 
    <ToastContainer />
    </>
  );
}

export default App;
