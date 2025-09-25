import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { ChevronRight, Instagram, Loader } from 'lucide-react';
import { useAuthStore } from '../../../stores/auth';
import OTPInput from '../../../components/auth/OTPInput';

type StepOneData = {
  companyName: string;
  gstNumber: string;
  type: 'brand' | 'agency';
};

type StepTwoData = {
  userName: string;
  phone: string;
};

type StepThreeData = {
  email: string;
  instagramLink: string;
};

const BrandSignup = () => {
  const navigate = useNavigate();
  const { registerBrand } = useAuthStore();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [formData, setFormData] = useState({
    type: 'brand' as const,
    companyName: '',
    gstNumber: '',
    userName: '',
    phone: '',
    email: '',
    instagramLink: '',
  });
  
  const { register: registerStepOne, handleSubmit: handleSubmitStepOne, formState: { errors: errorsStepOne } } = useForm<StepOneData>();
  const { register: registerStepTwo, handleSubmit: handleSubmitStepTwo, formState: { errors: errorsStepTwo } } = useForm<StepTwoData>();
  const { register: registerStepThree, handleSubmit: handleSubmitStepThree, formState: { errors: errorsStepThree } } = useForm<StepThreeData>();
  
  const onSubmitStepOne = async (data: StepOneData) => {
    // Simulate GST verification
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setFormData(prev => ({ ...prev, ...data }));
      setStep(2);
    } catch (error) {
      toast.error('Failed to verify GST. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const onSubmitStepTwo = async (data: StepTwoData) => {
    setIsLoading(true);
    try {
      // Simulate sending OTP
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPhoneNumber(data.phone);
      setFormData(prev => ({ ...prev, ...data }));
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
      // Simulate OTP verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      setStep(3);
      setShowOTP(false);
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const onSubmitStepThree = async (data: StepThreeData) => {
    setIsLoading(true);
    try {
      const finalData = {
        ...formData,
        ...data,
      };
      
      await registerBrand(finalData);
      toast.success('Account created successfully!');
      navigate('/brand/dashboard');
    } catch (error) {
      toast.error('Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderStepOne = () => (
    <form onSubmit={handleSubmitStepOne(onSubmitStepOne)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">
          Account Type
        </label>
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, type: 'brand' }))}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
              formData.type === 'brand'
                ? 'bg-primary/10 border-primary text-primary'
                : 'bg-background border-input text-foreground hover:bg-muted'
            }`}
          >
            Brand
          </button>
          <button
            type="button"
            onClick={() => setFormData(prev => ({ ...prev, type: 'agency' }))}
            className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${
              formData.type === 'agency'
                ? 'bg-primary/10 border-primary text-primary'
                : 'bg-background border-input text-foreground hover:bg-muted'
            }`}
          >
            Agency
          </button>
        </div>
      </div>
      
      <div>
        <label htmlFor="companyName" className="block text-sm font-medium mb-1">
          Company Name
        </label>
        <input
          type="text"
          id="companyName"
          placeholder="Enter company name as per GST"
          className="input"
          {...registerStepOne('companyName', { 
            required: 'Company name is required' 
          })}
        />
        {errorsStepOne.companyName && (
          <p className="text-destructive text-xs mt-1">{errorsStepOne.companyName.message}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="gstNumber" className="block text-sm font-medium mb-1">
          GST Number
        </label>
        <input
          type="text"
          id="gstNumber"
          placeholder="Enter GST number"
          className="input"
          {...registerStepOne('gstNumber', { 
            required: 'GST number is required',
            pattern: {
              value: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
              message: 'Please enter a valid GST number'
            }
          })}
        />
        {errorsStepOne.gstNumber && (
          <p className="text-destructive text-xs mt-1">{errorsStepOne.gstNumber.message}</p>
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
        Continue
      </button>
    </form>
  );
  
  const renderStepTwo = () => (
    <>
      {!showOTP ? (
        <form onSubmit={handleSubmitStepTwo(onSubmitStepTwo)} className="space-y-4">
          <div>
            <label htmlFor="userName" className="block text-sm font-medium mb-1">
              User Name
            </label>
            <input
              type="text"
              id="userName"
              placeholder="Enter your name"
              className="input"
              {...registerStepTwo('userName', { 
                required: 'User name is required' 
              })}
            />
            {errorsStepTwo.userName && (
              <p className="text-destructive text-xs mt-1">{errorsStepTwo.userName.message}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-1">
              Contact Number
            </label>
            <input
              type="tel"
              id="phone"
              placeholder="Enter contact number"
              className="input"
              {...registerStepTwo('phone', { 
                required: 'Phone number is required',
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: 'Please enter a valid 10-digit phone number'
                }
              })}
            />
            {errorsStepTwo.phone && (
              <p className="text-destructive text-xs mt-1">{errorsStepTwo.phone.message}</p>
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
            resendOTP={() => toast.success('OTP resent successfully!')}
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
    </>
  );
  
  const renderStepThree = () => (
    <form onSubmit={handleSubmitStepThree(onSubmitStepThree)} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Work Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter work email"
          className="input"
          {...registerStepThree('email', { 
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address'
            }
          })}
        />
        {errorsStepThree.email && (
          <p className="text-destructive text-xs mt-1">{errorsStepThree.email.message}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="instagramLink" className="block text-sm font-medium mb-1">
          Instagram Page Link
        </label>
        <div className="relative">
          <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            id="instagramLink"
            placeholder="instagram.com/yourbrand"
            className="input pl-10"
            {...registerStepThree('instagramLink', { 
              required: 'Instagram link is required',
              pattern: {
                value: /instagram\.com\/[\w\.]+/,
                message: 'Please enter a valid Instagram URL'
              }
            })}
          />
        </div>
        {errorsStepThree.instagramLink && (
          <p className="text-destructive text-xs mt-1">{errorsStepThree.instagramLink.message}</p>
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
        Complete Registration
      </button>
    </form>
  );
  
  return (
    <div className="card w-full animate-fadeIn">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">Brand Sign Up</h1>
        <p className="text-muted-foreground mt-1">
          Join our platform as a brand or agency
        </p>
      </div>
      
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= 1 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
          }`}>
            1
          </div>
          <ChevronRight className="h-4 w-4 mx-1 text-muted-foreground" />
          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= 2 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
          }`}>
            2
          </div>
          <ChevronRight className="h-4 w-4 mx-1 text-muted-foreground" />
          <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= 3 ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
          }`}>
            3
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          Step {step} of 3
        </div>
      </div>
      
      {step === 1 && renderStepOne()}
      {step === 2 && renderStepTwo()}
      {step === 3 && renderStepThree()}
      
      <div className="mt-6 pt-6 border-t text-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <a href="/login" className="text-primary hover:underline">Sign In</a>
        </p>
        
        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="text-sm font-medium text-blue-900 mb-2">Demo Credentials for Testing</h4>
          <div className="text-xs text-blue-800 space-y-1">
            <p><strong>Brand Account:</strong> Phone ending with 2222 (e.g., 9876542222)</p>
            <p><strong>Creator Account:</strong> Phone ending with 1111 (e.g., 9876541111)</p>
            <p><strong>Admin Account:</strong> Phone ending with 3333 (e.g., 9876543333)</p>
            <p><strong>OTP:</strong> Any 4-digit code (e.g., 1234)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandSignup;