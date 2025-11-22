import React from 'react';
import './App.css';
import Footer from './components/Footer';
import Home from './components/Home';
import Navbar from './components/NavBar';


function App() {
  return (
    <div className="App bg-gradient-to-b from-slate-50 via-white to-white">
      
      <Navbar/>
      <Home/>
      <Footer/>
    </div>
  );
}

export default App;
