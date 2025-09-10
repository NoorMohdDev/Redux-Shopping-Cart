import React from 'react'
import products from '../data/products.js'
import ProductCard from '../components/productCard.jsx'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice.js'


export default function Home(){
const dispatch = useDispatch()
const handleAdd = (p) => dispatch(addToCart(p))


return (
<div className="container px-4 py-8">
<h1 className="text-2xl font-semibold mb-6">Products</h1>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
{products.map(p => (
<ProductCard key={p.id} product={p} onAdd={handleAdd} />
))}
</div>
</div>
)
}