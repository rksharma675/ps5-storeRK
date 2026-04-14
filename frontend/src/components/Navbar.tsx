import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Gamepad2, User, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { useCart } from '../contexts/CartContext';
import { authAPI, getStoredUser } from '../services/api';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { getCartCount } = useCart();
  const cartCount = getCartCount();
  const user = getStoredUser();
  const accountLabel = user?.fullName?.trim() || 'Account';
  const isLoggedIn = Boolean(user);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/controllers', label: 'Controllers' },
  ];

  const handleLogout = () => {
    authAPI.logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 mt-4 px-4">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between rounded-full border border-white/5 bg-[#191F2F]/90 px-6 backdrop-blur-md">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Gamepad2 className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-white">PS5 Store</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm transition-colors duration-300 hover:text-[#00439C] ${
                  location.pathname === link.path
                    ? 'text-[#00439C]'
                    : 'text-gray-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Link to="/cart">
                <Button variant="ghost" size="icon" className="relative duration-300">
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>
            {isLoggedIn ? (
              <>
                <Link to="/login">
                  <Button variant="ghost" className="gap-2 text-gray-300 transition-colors duration-300 hover:text-white">
                    <User className="h-5 w-5" />
                    <span className="hidden text-sm md:inline">{accountLabel}</span>
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="gap-2 text-gray-300 transition-colors duration-300 hover:text-red-500"
                >
                  <LogOut className="h-5 w-5" />
                  <span className="hidden text-sm md:inline">Logout</span>
                </Button>
              </>
            ) : (
              <Link to="/login">
                <Button variant="ghost" className="gap-2 text-gray-300 transition-colors duration-300 hover:text-white">
                  <User className="h-5 w-5" />
                  <span className="hidden text-sm md:inline">Login / Sign Up</span>
                </Button>
              </Link>
            )}
          </div>
      </div>
    </nav>
  );
}