import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/stores/authStore';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Phone,
  LogOut,
  Package,
  LayoutDashboard,
  ChevronDown,
  Home,
  Sun,
  Droplets,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Sparkles
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface MainLayoutProps {
  children: React.ReactNode;
}

const navLinks = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Products', href: '/products', icon: Package },
  { label: 'Plumbing', href: '/products?category=plumbing', icon: Droplets },
  { label: 'Solar', href: '/products?category=solar', icon: Sun },
  { label: 'Contact', href: '/contact', icon: Mail },
];

export function MainLayout({ children }: MainLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout, hasRole } = useAuthStore();
  const { itemCount } = useCartStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href.split('?')[0]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7]">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-gray-200/20' 
            : 'bg-transparent'
        }`}
      >
        <div className="container-premium">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 md:w-13 md:h-13 bg-gradient-to-br from-[#E85D2B] to-[#C94A1E] rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:shadow-orange-500/40 transition-all group-hover:scale-105">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className={`font-bold text-lg md:text-xl block leading-tight transition-colors ${
                  scrolled ? 'text-[#1A1A1A]' : 'text-[#1A1A1A]'
                }`}>
                  Mumbele
                </span>
                <span className={`text-xs transition-colors ${
                  scrolled ? 'text-[#6B7280]' : 'text-[#6B7280]'
                }`}>
                  Hardware
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 bg-gray-100/50 rounded-2xl p-1.5">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`relative px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                    isActive(link.href)
                      ? 'bg-[#E85D2B] text-white shadow-md shadow-orange-500/25'
                      : 'text-[#6B7280] hover:text-[#1A1A1A] hover:bg-white'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* WhatsApp Button - Desktop */}
              <a
                href="https://wa.me/254722123456"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-green-600 bg-green-50 rounded-xl hover:bg-green-100 transition-colors border border-green-100"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

              {/* Cart */}
              <Link to="/cart">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={`relative rounded-xl h-11 w-11 transition-colors ${
                    scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/50'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5 text-[#1A1A1A]" />
                  {itemCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-[#E85D2B] text-white text-xs border-2 border-white">
                      {itemCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* User Menu */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className={`flex items-center gap-2 rounded-xl px-3 h-11 ${
                        scrolled ? 'hover:bg-gray-100' : 'hover:bg-white/50'
                      }`}
                    >
                      <div className="w-9 h-9 bg-gradient-to-br from-[#256F46] to-[#1B5233] rounded-lg flex items-center justify-center shadow-md">
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <span className="hidden sm:inline text-sm font-semibold text-[#1A1A1A]">{user?.name.split(' ')[0]}</span>
                      <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 p-2 rounded-xl">
                    <div className="px-3 py-3 mb-2 border-b border-gray-100">
                      <p className="font-bold text-[#1A1A1A]">{user?.name}</p>
                      <p className="text-xs text-[#6B7280]">{user?.email}</p>
                    </div>
                    <DropdownMenuItem onClick={() => navigate('/orders')} className="rounded-lg cursor-pointer py-2.5">
                      <Package className="w-4 h-4 mr-3 text-[#6B7280]" />
                      My Orders
                    </DropdownMenuItem>
                    {hasRole(['manager', 'admin']) && (
                      <DropdownMenuItem onClick={() => navigate('/pos')} className="rounded-lg cursor-pointer py-2.5">
                        <LayoutDashboard className="w-4 h-4 mr-3 text-[#6B7280]" />
                        POS System
                      </DropdownMenuItem>
                    )}
                    {hasRole(['admin']) && (
                      <DropdownMenuItem onClick={() => navigate('/admin')} className="rounded-lg cursor-pointer py-2.5">
                        <LayoutDashboard className="w-4 h-4 mr-3 text-[#6B7280]" />
                        Admin Panel
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 rounded-lg cursor-pointer py-2.5 focus:text-red-600 focus:bg-red-50">
                      <LogOut className="w-4 h-4 mr-3" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/login">
                  <Button 
                    variant="outline" 
                    className="rounded-xl border-[#E85D2B] text-[#E85D2B] hover:bg-[#E85D2B] hover:text-white transition-all font-semibold h-11 px-5"
                  >
                    <User className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Sign In</span>
                  </Button>
                </Link>
              )}

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden rounded-xl h-11 w-11"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <nav className="container-premium py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${
                      isActive(link.href)
                        ? 'bg-[#E85D2B] text-white'
                        : 'text-[#6B7280] hover:bg-gray-50'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <link.icon className="w-5 h-5" />
                    {link.label}
                  </Link>
                ))}
                <Separator className="my-3" />
                <a
                  href="https://wa.me/254722123456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-3 text-green-600 rounded-xl hover:bg-green-50 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Phone className="w-5 h-5" />
                  WhatsApp Order
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16 md:h-20" />

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white">
        {/* Top Section */}
        <div className="container-premium py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#E85D2B] to-[#C94A1E] rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="font-bold text-xl block leading-tight">Mumbele</span>
                  <span className="text-sm text-gray-400">Hardware</span>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Your trusted partner for quality plumbing, solar, and hardware products in Kenya. 
                Serving homes, farms, and businesses since 2010.
              </p>
              {/* Social Links */}
              <div className="flex items-center gap-3">
                <a href="#" className="w-11 h-11 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-[#E85D2B] transition-all hover:scale-110">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-11 h-11 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-[#E85D2B] transition-all hover:scale-110">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-11 h-11 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-[#E85D2B] transition-all hover:scale-110">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {[
                  { label: 'All Products', href: '/products' },
                  { label: 'Plumbing', href: '/products?category=plumbing' },
                  { label: 'Solar Power', href: '/products?category=solar' },
                  { label: 'Tools', href: '/products?category=tools' },
                  { label: 'Contact Us', href: '/contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link 
                      to={link.href} 
                      className="text-gray-400 hover:text-[#E85D2B] transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-lg mb-6">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E85D2B] flex-shrink-0 mt-0.5" />
                  <span className="text-gray-400 text-sm">
                    P.O. Box 123, Nairobi, Kenya<br />
                    Industrial Area, Enterprise Road
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#E85D2B] flex-shrink-0" />
                  <a href="tel:+254722123456" className="text-gray-400 hover:text-white transition-colors text-sm">
                    +254 722 123 456
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#E85D2B] flex-shrink-0" />
                  <a href="mailto:info@mumbele.co.ke" className="text-gray-400 hover:text-white transition-colors text-sm">
                    info@mumbele.co.ke
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#E85D2B] flex-shrink-0" />
                  <span className="text-gray-400 text-sm">
                    Mon - Sat: 8:00 AM - 6:00 PM
                  </span>
                </li>
              </ul>
            </div>

            {/* Payment Methods & Newsletter */}
            <div>
              <h4 className="font-bold text-lg mb-6">We Accept</h4>
              <div className="flex flex-wrap gap-2 mb-10">
                <span className="px-4 py-2 bg-gray-800 rounded-lg text-sm text-gray-300 font-medium">M-Pesa</span>
                <span className="px-4 py-2 bg-gray-800 rounded-lg text-sm text-gray-300 font-medium">Cash</span>
                <span className="px-4 py-2 bg-gray-800 rounded-lg text-sm text-gray-300 font-medium">Card</span>
                <span className="px-4 py-2 bg-gray-800 rounded-lg text-sm text-gray-300 font-medium">Bank Transfer</span>
              </div>
              
              <h4 className="font-bold text-lg mb-4">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive deals and updates.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 bg-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#E85D2B] text-white placeholder:text-gray-500"
                />
                <Button size="sm" className="bg-[#E85D2B] hover:bg-[#C94A1E] rounded-xl px-5">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="container-premium py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-500">
                &copy; {new Date().getFullYear()} Mumbele Hardware. All rights reserved.
              </p>
              <div className="flex items-center gap-8 text-sm text-gray-500">
                <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                <Link to="/faq" className="hover:text-white transition-colors">FAQ</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
