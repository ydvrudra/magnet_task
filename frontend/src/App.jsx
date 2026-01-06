import React from 'react';
import './App.css'
import {  BrowserRouter as Router,Routes,Route, Navigate } from 'react-router-dom';
import Register from '../src/pages/user/Register';
import Login from '../src/pages/user/Login';
import { Toaster } from "react-hot-toast";  
import Dashboard from './pages/dashboard/Dashboard';
import TaskDetails from './components/TaskDetails';
import EditTask from './pages/EditTask';


import PrivateRoute from './components/PrivateRoute'; 




function App() {

  return (
    <>
   <Router>
    <Routes>
       <Route path='/' element = {<Login/>}/>
      <Route path='/register' element = {<Register/>}/>
       <Route path='/login' element={<Login/>}/>
       <Route path='/dashboard' element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />

          <Route path='/task/:id' element={
          <PrivateRoute>
            <TaskDetails />
          </PrivateRoute>
        } />

        <Route path='/edit-task/:id' element={
          <PrivateRoute>
            <EditTask/>
          </PrivateRoute>
        } />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
   </Router>
    <Toaster position="top-center" reverseOrder={false} />
    </>
  );
};

export default App;
