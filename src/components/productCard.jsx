import React from 'react'


export default function ProductCard({ product, onAdd }){
return (
<div className="border rounded-lg overflow-hidden shadow-sm flex flex-col">
<img src={product.image} alt={product.title} className="h-40 w-full object-cover" />
<div className="p-4 flex-1 flex flex-col">
<h3 className="font-semibold text-lg">{product.title}</h3>
<p className="text-sm text-gray-500">{product.category}</p>
<div className="mt-2 flex items-center justify-between">
<span className="text-xl font-bold">${product.price.toFixed(2)}</span>
<button onClick={() => onAdd(product)} className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700">Add to cart</button>
</div>
</div>
</div>
)
}