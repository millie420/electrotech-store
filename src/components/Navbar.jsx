
import { useState } from 'react'
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  Zap
} from 'lucide-react'

function Navbar({
  searchTerm,
  setSearchTerm,
  cartCount,
  onCartClick,
  onSearchOpen
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">

      <div className="max-w-7xl mx-auto px-5 md:px-6">

        {/* Main navigation */}
        <div className="h-20 flex items-center justify-between gap-5">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 shrink-0"
          >
            <div className="bg-yellow-400 text-slate-950 p-2 rounded-lg">
              <Zap size={25} />
            </div>

            <span className="text-xl md:text-2xl font-extrabold text-slate-950">
              Electro<span className="text-blue-600">Tech</span>
            </span>
          </a>

          {/* Desktop search */}
          <div className="hidden md:flex flex-1 max-w-xl">
            <div className="w-full flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-3">
              <Search size={20} className="text-slate-500" />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                onFocus={onSearchOpen}
                onClick={onSearchOpen}
                placeholder="Search products, brands and tools..."
                className="w-full bg-transparent outline-none text-sm text-slate-900"
              />
            </div>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center gap-3">

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative flex items-center gap-2 p-2 rounded-lg hover:bg-slate-100 transition"
              aria-label="Open shopping cart"
            >
              <ShoppingCart size={25} className="text-slate-800" />

              <span className="hidden sm:inline font-semibold text-slate-800">
                Cart
              </span>

              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-slate-950 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100"
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-4">
          <div className="flex items-center gap-3 bg-slate-100 rounded-xl px-4 py-3">
            <Search size={20} className="text-slate-500" />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              onFocus={onSearchOpen}
              onClick={onSearchOpen}
              placeholder="Search products and brands..."
              className="w-full bg-transparent outline-none text-sm text-slate-900"
            />
          </div>
        </div>

        {/* Mobile navigation links */}
        {menuOpen && (
          <nav className="md:hidden border-t border-slate-200 py-4 flex flex-col gap-4">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="text-slate-700 font-medium hover:text-blue-600"
            >
              Home
            </a>

            <a
              href="#products"
              onClick={() => setMenuOpen(false)}
              className="text-slate-700 font-medium hover:text-blue-600"
            >
              Products
            </a>
          </nav>
        )}

      </div>
    </header>
  )
}

export default Navbar
