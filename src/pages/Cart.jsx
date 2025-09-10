import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { incrementQty, decrementQty, removeFromCart, clearCart } from '../store/cartSlice.js'

export default function Cart(){
    const itemsObj = useSelector(s => s.cart.items)
    const dispatch = useDispatch()
    const items = Object.values(itemsObj)
    
    
    const subtotal = items.reduce((sum, it) => sum + it.product.price * it.quantity, 0)
    
    
    return (
    <div className="container px-4 py-8">
    <h1 className="text-2xl font-semibold mb-6">Your Cart</h1>
    {items.length === 0 ? (
    <p className="text-gray-600">Your cart is empty.</p>
    ) : (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="lg:col-span-2">
    <ul className="space-y-4">
    {items.map(it => (
    <li key={it.product.id} className="flex items-center gap-4 border p-4 rounded">
    <img src={it.product.image} alt="" className="w-24 h-24 object-cover rounded" />
    <div className="flex-1">
    <h3 className="font-semibold">{it.product.title}</h3>
    <p className="text-sm text-gray-500">{it.product.category}</p>
    <div className="mt-2 flex items-center gap-2">
    <button className="px-2 py-1 border rounded" onClick={() => dispatch(decrementQty(it.product.id))}>-</button>
    <span className="px-3">{it.quantity}</span>
    <button className="px-2 py-1 border rounded" onClick={() => dispatch(incrementQty(it.product.id))}>+</button>
    </div>
    </div>
    <div className="text-right">
    <div className="font-semibold">${(it.product.price * it.quantity).toFixed(2)}</div>
    <div className="text-sm text-gray-500">${it.product.price.toFixed(2)} each</div>
    <button onClick={() => dispatch(removeFromCart(it.product.id))} className="mt-2 text-sm text-red-600">Remove</button>
    </div>
    </li>
    ))}
    </ul>
    </div>
    
    
    <aside className="border p-4 rounded">
    <h2 className="text-lg font-semibold">Summary</h2>
    <div className="mt-4 space-y-2">
    <div className="flex justify-between"><span>Items</span><span>{items.reduce((s, i) => s + i.quantity, 0)}</span></div>
    <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
    </div>
    <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded">Checkout</button>
    <button onClick={() => dispatch(clearCart())} className="mt-2 w-full border py-2 rounded">Clear Cart</button>
    </aside>
    </div>
    )}
    </div>
    )
    }