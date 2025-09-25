import { Outlet, Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';

const AuthLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="py-4 px-6 bg-white shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 text-primary">
            <Instagram size={32} />
            <span className="font-bold text-xl">Creopact</span>
          </Link>
          <div className="space-x-4">
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-primary">
              Sign In
            </Link>
            <div className="inline-block">
              <span className="text-sm text-gray-500">Sign Up As:</span>
              <div className="flex space-x-3 mt-1">
                <Link to="/creator/signup" className="text-sm font-medium text-primary hover:underline">
                  Creator
                </Link>
                <Link to="/brand/signup" className="text-sm font-medium text-primary hover:underline">
                  Brand
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
      
      <footer className="py-6 px-6 bg-white border-t">
        <div className="container mx-auto text-center text-sm text-gray-500">
          <p>© 2025 Creopact. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default AuthLayout;