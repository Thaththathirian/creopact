import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { Shield, Loader, Mail, Lock } from 'lucide-react';
import { useAdminStore } from '../../stores/admin';

type FormData = {
  email: string;
  password: string;
};

const AdminLogin = () => {
  const navigate = useNavigate();
  const { loginAdmin } = useAdminStore();
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  
  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    try {
      const admin = await loginAdmin(data.email, data.password);
      
      // Redirect based on admin role
      const roleRoutes = {
        campaign_manager: '/admin/campaign-manager/dashboard',
        business_development: '/admin/business-development/dashboard',
        sourcing_team: '/admin/sourcing-team/dashboard',
        super_admin: '/admin/super-admin/home'
      };
      
      const redirectPath = roleRoutes[admin.role as keyof typeof roleRoutes];
      navigate(redirectPath);
      toast.success(`Welcome back, ${admin.name}!`);
    } catch (error) {
      toast.error('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-6">
      <div className="w-full max-w-md">
        <div className="card">
          <div className="text-center mb-8">
            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Admin Login</h1>
            <p className="text-muted-foreground mt-2">
              Access the Creopact admin panel
            </p>
          </div>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your admin email"
                  className="input pl-10"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Please enter a valid email address'
                    }
                  })}
                />
              </div>
              {errors.email && (
                <p className="text-destructive text-xs mt-1">{errors.email.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  className="input pl-10"
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                />
              </div>
              {errors.password && (
                <p className="text-destructive text-xs mt-1">{errors.password.message}</p>
              )}
            </div>
            
            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Sign In
            </button>
          </form>
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="text-sm font-medium text-blue-900 mb-3">Demo Admin Accounts</h4>
            <div className="space-y-2 text-xs text-blue-800">
              <div>
                <strong>Campaign Manager:</strong> cm@creopact.com / password123
              </div>
              <div>
                <strong>Business Development:</strong> bde@creopact.com / password123
              </div>
              <div>
                <strong>Sourcing Team:</strong> sourcing@creopact.com / password123
              </div>
              <div>
                <strong>Super Admin:</strong> admin@creopact.com / password123
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;