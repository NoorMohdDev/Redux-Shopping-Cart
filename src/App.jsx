import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/NavBar.jsx'
import Home from './pages/Home.jsx'
import Cart from './pages/Cart.jsx'


export default function App(){
return (
<div className="min-h-screen bg-gray-50">
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/cart" element={<Cart />} />
</Routes>
</div>
)
}