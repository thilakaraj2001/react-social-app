import logo from './logo.svg';
import './App.css';
import Header from './Header';
import Nav from './Nav';
import Home from './Home';
import NewPost from './NewPost';
import PostPage from './PostPage';
import Missing from './Missing';
import About from './About';
import Footer from './Footer';
import Post from './Post';
import PostLayout from './PostLayout';
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import React, { use, useEffect, useState } from 'react';
import { format } from 'date-fns';
import api from './api/Posts';
import EditPost from './EditPost';
import useWindowSize from './hooks/useWindowSize';
import useAxiosFetch from './hooks/useAxiosFetch';
import { DataProvider } from './context/DataContext';

function App() {
  

  return (
   <div className="App">
    <DataProvider>
    <Header title="SOCIAL MEDIA APP" />
    <Nav  />
     <Routes>
        <Route path="/" element={<Home />}/>    
        <Route path="post" >
          <Route index element={<NewPost  />} />
          <Route path=":id" element={<PostPage  />} />     
        </Route>
        <Route path="edit/:id" element={<EditPost  />} />  
        <Route path="*" element={<Missing />} />
        <Route path="about" element={<About />} />
     </Routes>
    <Footer /> 
    </DataProvider>    
   </div>
  );
}

export default App;
