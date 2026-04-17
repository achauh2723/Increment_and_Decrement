import React from 'react'
import Header from './Components/Header';
import { useState } from 'react';
import './App.css'

function App() {
  const [num, setNum] = useState(1) 

  function inc() {  
    setNum(num + 1)
  }

  function dec() {
    setNum(num - 1)
  }

  return (
    <>
    <Header />
    <div className='container'>
      <h1>{num}</h1><br></br>
      <button className='btn' onClick={inc}>Increment</button>
      <button className='btn' onClick={dec}>Decrement</button>
    </div>
    </>
  );
}

export default App;