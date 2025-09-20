import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { 
  Home, 
  CreditCard, 
  ArrowUpDown, 
  PieChart, 
  Settings, 
  LogOut,
  Wallet,
  Plus
} from 'lucide-react';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navigationItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: ArrowUpDown, label: 'Transações', path: '/transactions' },
    { icon: Wallet, label: 'Carteiras', path: '/wallets' },
    { icon: CreditCard, label: 'Cartões', path: '/credit-cards' },
    { icon: PieChart, label: 'Categorias', path: '/categories' },
  ];

  const isActivePath = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile-first layout */}
      <div className="max-w-md mx-auto bg-white dark:bg-gray-900 min-h-screen shadow-lg">
        {/* Header */}
        <header className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Wimm</h1>
            <p className="text-sm opacity-90">Olá, {user?.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/settings')}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <Settings className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 pb-20">
          <Outlet />
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white dark:bg-gray-900 border-t border-border">
          <div className="flex items-center justify-around py-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = isActivePath(item.path);
              
              return (
                <Button
                  key={item.path}
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(item.path)}
                  className={`flex flex-col items-center gap-1 h-auto py-2 px-3 ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </nav>

        {/* Floating Action Button */}
        <Button
          onClick={() => navigate('/transactions/new')}
          className="fixed bottom-20 right-4 h-14 w-14 rounded-full shadow-lg z-10"
          size="icon"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
};

export default Layout;
