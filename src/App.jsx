import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Packages from './pages/Packages';
import Reservations from './pages/Reservations';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <nav className='p-4 bg-blue-600 text-white flex gap-4'>
        <Link to='/'>Inicio</Link>
        <Link to='/packages'>Paquetes</Link>
        <Link to='/reservations'>Reservas</Link>
        <Link to='/reviews'>Opiniones</Link>
        <Link to='/contact'>Contacto</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/packages' element={<Packages />} />
        <Route path='/reservations' element={<Reservations />} />
        <Route path='/reviews' element={<Reviews />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;