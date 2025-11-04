import { useState, type ReactNode } from 'react'
import './App.css'

import { NavLink, Outlet } from 'react-router';

function App() {

  return <div>
    <nav>
      <NavLink to="/">Főoldal</NavLink>
      <NavLink to="/user">Users</NavLink>
    </nav>
    <main>
      <Outlet />
    </main>
  </div>


}

export default App
