import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Package, 
  ShoppingCart, 
  Users, 
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  LogOut,
  Store,
  BarChart3,
  Settings
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useInventoryStore } from '@/stores/inventoryStore';
import { useOrderStore } from '@/stores/orderStore';
import { formatCurrency, getToday } from '@/lib/utils';

export function AdminDashboard() {
  const navigate = useNavigate();
  const { user, logout, hasRole } = useAuthStore();
  const { products, getLowStock } = useInventoryStore();
  const { orders, getDailySales } = useOrderStore();

  // Check admin access
  useEffect(() => {
    if (!hasRole(['admin', 'manager'])) {
      navigate('/');
    }
  }, [hasRole, navigate]);

  if (!user) return null;

  const isAdmin = user.role === 'admin';
  const today = getToday();
  const dailySales = getDailySales(today);
  const lowStockItems = getLowStock();
  
  // Calculate stats
  const totalProducts = products.filter(p => p.isActive).length;

  const stats = [
    { 
      label: 'Today\'s Sales', 
      value: formatCurrency(dailySales.total), 
      icon: TrendingUp,
      color: 'bg-green-500',
      link: '/admin/reports'
    },
    { 
      label: 'Orders Today', 
      value: dailySales.count.toString(), 
      icon: ShoppingCart,
      color: 'bg-blue-500',
      link: '/admin/orders'
    },
    { 
      label: 'Products', 
      value: totalProducts.toString(), 
      icon: Package,
      color: 'bg-purple-500',
      link: '/admin/products'
    },
    { 
      label: 'Low Stock', 
      value: lowStockItems.length.toString(), 
      icon: AlertTriangle,
      color: 'bg-amber-500',
      link: '/admin/inventory'
    },
  ];

  const quickActions = [
    { label: 'POS System', icon: Store, href: '/pos', color: 'bg-[#E07B39]' },
    { label: 'Add Product', icon: Package, href: '/admin/products', color: 'bg-blue-500' },
    { label: 'View Orders', icon: ShoppingCart, href: '/admin/orders', color: 'bg-green-500' },
    { label: 'Reports', icon: BarChart3, href: '/admin/reports', color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#2D5A3D] text-white px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#E07B39] rounded-lg flex items-center justify-center">
                <span className="font-bold">MH</span>
              </div>
              <div>
                <span className="font-bold text-lg block">Mumbele</span>
                <span className="text-xs text-white/70">Admin Dashboard</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm">{user.name}</span>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:bg-white/10"
              onClick={() => { logout(); navigate('/'); }}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Security Warning for Admin */}
        {isAdmin && user.forcePasswordChange && (
          <Alert className="mb-6 bg-amber-50 border-amber-200">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <AlertDescription className="text-amber-800">
              <strong>Security Warning:</strong> You are using the default admin password. 
              Please change it immediately in <Link to="/admin/settings" className="underline">Settings</Link>.
            </AlertDescription>
          </Alert>
        )}

        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold">Welcome, {user.name.split(' ')[0]}!</h1>
          <p className="text-gray-600">Here's what's happening today at Mumbele Hardware.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Link key={stat.label} to={stat.link}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                      <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    </div>
                    <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                      <stat.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickActions.map((action) => (
              <Link key={action.label} to={action.href}>
                <Button 
                  variant="outline" 
                  className="w-full h-auto py-6 flex flex-col items-center gap-3 hover:border-[#E07B39] hover:bg-[#E07B39]/5"
                >
                  <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                    <action.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-medium">{action.label}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Low Stock Alert */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Low Stock Alert</CardTitle>
              <Link to="/admin/inventory">
                <Button variant="ghost" size="sm" className="text-[#E07B39]">
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {lowStockItems.length === 0 ? (
                <p className="text-gray-500 text-center py-4">All products have sufficient stock</p>
              ) : (
                <div className="space-y-3">
                  {lowStockItems.slice(0, 5).map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.sku}</p>
                      </div>
                      <Badge variant="outline" className="text-amber-600 border-amber-300">
                        {product.stockQuantity} left
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Orders</CardTitle>
              <Link to="/admin/orders">
                <Button variant="ghost" size="sm" className="text-[#E07B39]">
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {orders.slice(0, 5).length === 0 ? (
                <p className="text-gray-500 text-center py-4">No orders yet</p>
              ) : (
                <div className="space-y-3">
                  {orders.slice(0, 5).map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium">{order.orderNumber}</p>
                        <p className="text-sm text-gray-500">{order.customerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#E07B39]">{formatCurrency(order.total)}</p>
                        <Badge 
                          variant="outline" 
                          className={
                            order.status === 'delivered' ? 'text-green-600 border-green-300' :
                            order.status === 'pending' ? 'text-yellow-600 border-yellow-300' :
                            'text-blue-600 border-blue-300'
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Admin-only Menu */}
        {isAdmin && (
          <div className="mt-8">
            <h2 className="text-lg font-bold mb-4">Administration</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Link to="/admin/products">
                <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <Package className="w-8 h-8 text-[#E07B39] mb-2" />
                    <p className="font-medium">Products</p>
                    <p className="text-sm text-gray-500">Manage catalog</p>
                  </CardContent>
                </Card>
              </Link>
              <Link to="/admin/inventory">
                <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <TrendingUp className="w-8 h-8 text-green-600 mb-2" />
                    <p className="font-medium">Inventory</p>
                    <p className="text-sm text-gray-500">Stock management</p>
                  </CardContent>
                </Card>
              </Link>
              <Link to="/admin/users">
                <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <Users className="w-8 h-8 text-blue-600 mb-2" />
                    <p className="font-medium">Users</p>
                    <p className="text-sm text-gray-500">Manage staff</p>
                  </CardContent>
                </Card>
              </Link>
              <Link to="/admin/settings">
                <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                  <CardContent className="p-4 flex flex-col items-center text-center">
                    <Settings className="w-8 h-8 text-purple-600 mb-2" />
                    <p className="font-medium">Settings</p>
                    <p className="text-sm text-gray-500">System config</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
