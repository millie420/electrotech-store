
import { ShoppingCart } from 'lucide-react'

function ProductCard({ product, onAddToCart, onProductClick }) {
  function handleAddClick(event) {
    event.stopPropagation()
    onAddToCart(product)
  }

  return (
    <div
      onClick={() => onProductClick(product)}
      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden border border-slate-100 cursor-pointer group"
    >
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      <div className="p-5">
        <p className="text-sm text-blue-600 font-semibold mb-2">
          {product.category}
        </p>

        <h3 className="text-lg font-bold text-slate-900">
          {product.name}
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          Brand: {product.brand}
        </p>

        <p className="text-sm text-slate-500 mt-2 min-h-10">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-5 gap-2">
          <span className="text-lg font-bold text-slate-900">
            KSh {product.price.toLocaleString('en-KE')}
          </span>

          <button
            onClick={handleAddClick}
            className="bg-slate-950 hover:bg-blue-700 text-white p-3 rounded-lg transition"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={19} />
          </button>
        </div>

        <p className="text-blue-600 text-sm font-semibold mt-4">
          View product details →
        </p>
      </div>
    </div>
  )
}

export default ProductCard
