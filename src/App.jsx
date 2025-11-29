import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Outlet } from 'react-router-dom';
import Header from './components/Header/Header.jsx';

function App() {


  return (
    <>
      <div className="app">
      <Header>
        <h2>SAVI</h2>
        </Header>
      <main aria-live="polite">
        <Outlet />
      </main>
    </div>
    </>
  )
}

export default App
