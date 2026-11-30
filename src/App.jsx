import { useState, useEffect } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  Search,
  Truck,
  ShieldCheck,
  Headphones,
  X,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ShoppingCart,
} from 'lucide-react'

import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import Checkout from './components/Checkout'
import products from './data/products'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [notification, setNotification] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  useEffect(() => {
    if (!notification) return

    const timer = setTimeout(() => {
      setNotification('')
    }, 2500)

    return () => clearTimeout(timer)
  }, [notification])

  const categories = [
    'All',
    'Laptops & Computers',
    'Power Tools',
    'Water Pumps',
    'Generators',
    'Electronics',
    'Electrical Equipment',
    'Hand Tools',
    'Solar Equipment',
  ]

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // Flexible product search
  const filteredProducts = products.filter((product) => {
    const searchWords = searchTerm
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean)

    const searchableText = [
      product.name,
      product.brand,
      product.category,
      product.description,
      ...(product.specifications || []),
    ]
      .join(' ')
      .toLowerCase()

    const searchableWords =
      searchableText.match(/[a-z0-9]+/g) || []

    const matchesSearch = searchWords.every((word) => {
      const singularWord =
        word.length > 3 && word.endsWith('s')
          ? word.slice(0, -1)
          : word

      return searchableWords.some((productWord) => {
        const singularProductWord =
          productWord.length > 3 && productWord.endsWith('s')
            ? productWord.slice(0, -1)
            : productWord

        return (
          productWord.includes(word) ||
          singularProductWord.includes(singularWord)
        )
      })
    })

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  function openSearch() {
    setSelectedCategory('All')
    setSearchOpen(true)
  }

  function closeSearch() {
    setSearchOpen(false)
  }

  function openProductDetails(product) {
    setSelectedProduct(product)
  }

  function handleAddToCart(product) {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousCart, { ...product, quantity: 1 }]
    })

    setNotification(`${product.name} added to cart!`)
  }

  function changeQuantity(id, amount) {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  function removeProduct(id) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    )
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Notification */}
      {notification && (
        <div className="fixed top-5 right-5 z-[110] bg-green-600 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3">
          <span className="text-xl">✓</span>
          <span className="font-semibold">{notification}</span>
        </div>
      )}

      {/* Navigation bar */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onSearchOpen={openSearch}
      />

      {/* Full-screen checkout page */}
      {checkoutOpen && (
        <Checkout
          cart={cart}
          cartTotal={cartTotal}
          orderPlaced={orderPlaced}
          onBack={() => {
            setCheckoutOpen(false)
            setOrderPlaced(false)
          }}
          onOrderPlaced={() => setOrderPlaced(true)}
          onContinueShopping={() => {
            setCart([])
            setCheckoutOpen(false)
            setOrderPlaced(false)
          }}
        />
      )}

      {/* Full-screen product details */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] bg-white overflow-y-auto">

          {/* Details page header */}
          <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 md:px-10 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">

              <button
                onClick={() => setSelectedProduct(null)}
                className="flex items-center gap-2 text-slate-700 hover:text-blue-600 font-semibold"
              >
                <ArrowLeft size={24} />
                Back
              </button>

              <h2 className="font-bold text-lg text-slate-900">
                Product Details
              </h2>

              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2"
                aria-label="Open shopping cart"
              >
                <ShoppingCart size={25} />

                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

            </div>
          </div>

          {/* Product information */}
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-10">

            <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-start">

              {/* Product image */}
              <div className="bg-slate-50 rounded-2xl overflow-hidden">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-[350px] md:h-[500px] object-contain"
                />
              </div>

              {/* Product information */}
              <div>

                <p className="text-blue-600 font-semibold uppercase tracking-wide text-sm">
                  {selectedProduct.category}
                </p>

                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-3">
                  {selectedProduct.name}
                </h1>

                <p className="text-slate-500 mt-3">
                  Brand:{' '}
                  <span className="font-semibold text-slate-800">
                    {selectedProduct.brand}
                  </span>
                </p>

                <p className="text-3xl font-extrabold text-blue-700 mt-6">
                  KSh {selectedProduct.price.toLocaleString('en-KE')}
                </p>

                <div className="border-t border-b border-slate-200 py-6 my-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    Product Description
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {selectedProduct.description}
                  </p>
                </div>

                {/* Product specifications */}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Key Features & Specifications
                  </h3>

                  {selectedProduct.specifications &&
                  selectedProduct.specifications.length > 0 ? (
                    <ul className="space-y-3">
                      {selectedProduct.specifications.map(
                        (specification, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-3 text-slate-600"
                          >
                            <CheckCircle2
                              size={20}
                              className="text-green-600 shrink-0 mt-0.5"
                            />
                            <span>{specification}</span>
                          </li>
                        )
                      )}
                    </ul>
                  ) : (
                    <p className="text-slate-500">
                      Product specifications will be added soon.
                    </p>
                  )}
                </div>

                {/* Add to cart */}
                <button
                  onClick={() => handleAddToCart(selectedProduct)}
                  className="w-full mt-8 bg-slate-950 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition"
                >
                  <ShoppingCart size={22} />
                  Add to Cart
                </button>

                <p className="text-sm text-slate-500 text-center mt-4">
                  Add this product to your shopping cart.
                </p>

              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-screen search page */}
      {searchOpen && (
        <div className="fixed inset-0 z-[90] bg-white min-h-screen overflow-y-auto">

          {/* Search header */}
          <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-4 md:px-10 py-5">
            <div className="max-w-7xl mx-auto flex items-center gap-4">

              <button
                onClick={closeSearch}
                className="p-2 rounded-full hover:bg-slate-100 transition"
                aria-label="Go back to store"
              >
                <ArrowLeft size={26} />
              </button>

              <div className="flex-1 flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-3">
                <Search size={21} className="text-slate-500 shrink-0" />

                <input
                  type="text"
                  autoFocus
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search products, brands and tools..."
                  className="w-full bg-transparent outline-none text-slate-900"
                />

                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="p-1 rounded-full hover:bg-slate-200 transition"
                    aria-label="Clear search"
                  >
                    <X size={21} />
                  </button>
                )}
              </div>

            </div>
          </div>

          {/* Search results */}
          <div className="max-w-7xl mx-auto px-5 md:px-10 py-8">

            {searchTerm.trim() === '' ? (
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Search ElectroTech Store
                </h2>

                <p className="text-slate-500 mt-2">
                  Search for a product, brand or category.
                </p>

                <div className="mt-8">
                  <h3 className="font-bold text-slate-800 mb-4">
                    Popular categories
                  </h3>

                  <div className="flex flex-wrap gap-3">
                    {categories
                      .filter((category) => category !== 'All')
                      .map((category) => (
                        <button
                          key={category}
                          onClick={() => setSearchTerm(category)}
                          className="px-5 py-3 rounded-full border border-slate-200 hover:bg-slate-100 text-slate-700 transition"
                        >
                          {category}
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Search Results
                </h2>

                <p className="text-slate-500 mb-7">
                  {filteredProducts.length} products found for "{searchTerm}"
                </p>

                {filteredProducts.length > 0 ? (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onAddToCart={handleAddToCart}
                        onProductClick={openProductDetails}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <Search
                      size={45}
                      className="mx-auto text-slate-300 mb-4"
                    />

                    <h3 className="text-xl font-bold text-slate-800">
                      No products found
                    </h3>

                    <p className="text-slate-500 mt-2">
                      Try another product name or brand.
                    </p>
                  </div>
                )}
              </>
            )}

          </div>
        </div>
      )}

      {/* Shopping cart */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50">
          <div className="ml-auto w-full max-w-md h-full bg-white shadow-xl flex flex-col">

            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-2xl font-bold">
                Shopping Cart
              </h2>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping cart"
              >
                <X size={26} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {cart.length === 0 ? (
                <p className="text-center text-slate-500 mt-10">
                  Your cart is empty. Add some products!
                </p>
              ) : (
                <div className="space-y-5">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 border-b pb-5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />

                      <div className="flex-1">
                        <h3 className="font-bold">
                          {item.name}
                        </h3>

                        <p className="text-blue-700 font-semibold mt-1">
                          KSh {item.price.toLocaleString('en-KE')}
                        </p>

                        <div className="flex items-center gap-3 mt-3">
                          <button
                            onClick={() => changeQuantity(item.id, -1)}
                            className="p-1 border rounded"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => changeQuantity(item.id, 1)}
                            className="p-1 border rounded"
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} />
                          </button>

                          <button
                            onClick={() => removeProduct(item.id)}
                            className="text-red-600 ml-auto"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t p-5">
              <div className="flex justify-between font-bold text-lg mb-4">
                <span>Total:</span>
                <span>
                  KSh {cartTotal.toLocaleString('en-KE')}
                </span>
              </div>

              <button
                onClick={() => {
                  setCartOpen(false)
                  setCheckoutOpen(true)
                }}
                disabled={cart.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-semibold py-3 rounded-lg transition"
              >
                Proceed to Checkout
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Hero section */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-yellow-400 font-semibold mb-4">
              QUALITY PRODUCTS. GREAT VALUE.
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Everything You Need,
              <span className="text-yellow-400">
                {' '}All in One Place.
              </span>
            </h1>

            <p className="text-slate-300 mt-6 text-lg leading-relaxed">
              Discover quality electronics, power tools, generators
              and water pumps at ElectroTech Store.
            </p>

            <a
              href="#products"
              className="inline-flex items-center gap-2 mt-8 bg-yellow-400 text-slate-950 font-bold px-7 py-4 rounded-lg hover:bg-yellow-300 transition"
            >
              Shop Products <ArrowRight size={20} />
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000"
              alt="Professional tools and equipment"
              className="w-full h-80 object-cover"
            />
          </div>

        </div>
      </section>

      {/* Benefits section */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid sm:grid-cols-3 gap-6">

        <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm">
          <Truck size={35} className="text-blue-600" />
          <div>
            <h3 className="font-bold">Reliable Service</h3>
            <p className="text-sm text-slate-500">
              Convenient shopping
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm">
          <ShieldCheck size={35} className="text-blue-600" />
          <div>
            <h3 className="font-bold">Quality Products</h3>
            <p className="text-sm text-slate-500">
              Products you can trust
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm">
          <Headphones size={35} className="text-blue-600" />
          <div>
            <h3 className="font-bold">Customer Support</h3>
            <p className="text-sm text-slate-500">
              Here to help you
            </p>
          </div>
        </div>

      </section>

      {/* Products section */}
      <section
        id="products"
        className="max-w-7xl mx-auto px-6 py-12"
      >
        <div className="mb-8">
          <p className="text-blue-600 font-semibold">
            OUR COLLECTION
          </p>

          <h2 className="text-3xl font-bold text-slate-900 mt-2">
            Explore Our Products
          </h2>

          <p className="text-slate-500 mt-2">
            Find the right electronics and equipment for your needs.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                selectedCategory === category
                  ? 'bg-slate-950 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onProductClick={openProductDetails}
              />
            ))}
          </div>
        ) : (
          <p className="text-center py-16 text-slate-500">
            No products found in our catalogue. Try another search.
          </p>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white mt-16">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">

          <h2 className="text-2xl font-bold">
            Electro<span className="text-yellow-400">Tech</span> Store
          </h2>

          <p className="text-slate-400 mt-3">
            Your trusted destination for electronics and tools.
          </p>

          <p className="text-slate-500 text-sm mt-6">
            © {new Date().getFullYear()} ElectroTech Store. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  )
}

export default App