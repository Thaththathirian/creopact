import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { Loader } from 'lucide-react';
import { useAuthStore } from '../../stores/auth';
import OTPInput from '../../components/auth/OTPInput';

type FormData = {
  phone: string;
};

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [showOTP, setShowOTP] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
  
  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    try {
      // Simulate sending OTP
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setPhoneNumber(data.phone);
      setShowOTP(true);
      toast.success('OTP sent successfully!');
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleVerifyOTP = async (otp: string) => {
    setIsLoading(true);
    
    try {
      await login(phoneNumber, otp);
      
      // For demonstration, redirect based on phone number
      if (phoneNumber.endsWith('1111')) {
        navigate('/creator/dashboard');
      } else if (phoneNumber.endsWith('2222')) {
        navigate('/brand/dashboard');
      } else if (phoneNumber.endsWith('3333')) {
        navigate('/admin/dashboard');
      } else {
        // Default to creator dashboard
        navigate('/creator/dashboard');
      }
      
      toast.success('Logged in successfully!');
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleResendOTP = () => {
    toast.success('OTP resent successfully!');
  };
  
  return (
    <div className="card w-full animate-fadeIn">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <p className="text-muted-foreground mt-1">
          Sign in to your account to continue
        </p>
      </div>
      
      {!showOTP ? (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="Enter your phone number"
              className="input"
              {...register('phone', { 
                required: 'Phone number is required',
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: 'Please enter a valid 10-digit phone number'
                }
              })}
            />
            {errors.phone && (
              <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>
            )}
            <p className="text-xs text-muted-foreground mt-1">
              Demo: Use 1111, 2222, or 3333 as last 4 digits for different user types
            </p>
          </div>
          
          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader className="h-4 w-4 animate-spin mr-2" />
            ) : null}
            Send OTP
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-center">
            We've sent a verification code to <span className="font-medium">{phoneNumber}</span>
          </p>
          
          <OTPInput 
            onComplete={handleVerifyOTP}
            resendOTP={handleResendOTP}
          />
          
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowOTP(false)}
              className="text-sm text-muted-foreground hover:text-primary"
            >
              Change phone number
            </button>
          </div>
          
          {isLoading && (
            <div className="flex justify-center">
              <Loader className="h-5 w-5 animate-spin text-primary" />
            </div>
          )}
        </div>
      )}
      
      <div className="mt-6 pt-6 border-t text-center">
        <p className="text-sm text-muted-foreground">
          Don't have an account? Sign up as a{' '}
          <a href="/creator/signup" className="text-primary hover:underline">Creator</a>
          {' '}or a{' '}
          <a href="/brand/signup" className="text-primary hover:underline">Brand</a>
        </p>
        
        <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
          <h4 className="text-sm font-medium text-green-900 mb-2">Quick Demo Access</h4>
          <div className="text-xs text-green-800 space-y-1">
            <p><strong>Creator:</strong> 9876541111 | <strong>Brand:</strong> 9876542222 | <strong>Admin:</strong> 9876543333</p>
            <p><strong>OTP:</strong> Any 4-digit code works (e.g., 1234, 0000, 9999)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;