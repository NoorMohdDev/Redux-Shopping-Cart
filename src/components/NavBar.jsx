import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'


export default function Navbar(){
const items = useSelector(s => s.cart.items)
const totalCount = Object.values(items).reduce((sum, it) => sum + it.quantity, 0)


return (
<nav  className="bg-white px-4 shadow-sm">
<div className="container flex items-center justify-between h-16">
<Link to="/" className="text-lg font-semibold">MyStore</Link>
<div className="flex items-center gap-4">
<Link to="/" className="hover:underline">Home</Link>
<Link to="/cart" className="relative">
Cart
<span className="ml-2 inline-block bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">{totalCount}</span>
</Link>
</div>
</div>
</nav>
)
}