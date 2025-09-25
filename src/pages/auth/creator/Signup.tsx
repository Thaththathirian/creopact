import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { ChevronRight, Instagram, Loader } from 'lucide-react';
import { useAuthStore } from '../../../stores/auth';
import OTPInput from '../../../components/auth/OTPInput';

type StepOneData = {
  phone: string;
};

type StepTwoData = {
  name: string;
  instagramLink: string;
  email: string;
};

type StepThreeData = {
  categories: string[];
};

const categories = [
  'Fashion', 'Beauty', 'Lifestyle', 'Travel', 'Food', 'Fitness',
  'Technology', 'Gaming', 'Entertainment', 'Education', 'Business',
  'Home & Decor', 'Parenting', 'Pets', 'Sports', 'Art & Design'
];

const CreatorSignup = () => {
  const navigate = useNavigate();
  const { registerCreator } = useAuthStore();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [formData, setFormData] = useState({
    phone: '',
    name: '',
    instagramLink: '',
    email: '',
    categories: [] as string[],
  });
  
  const { register: registerStepOne, handleSubmit: handleSubmitStepOne, formState: { errors: errorsStepOne } } = useForm<StepOneData>();
  const { register: registerStepTwo, handleSubmit: handleSubmitStepTwo, formState: { errors: errorsStepTwo } } = useForm<StepTwoData>();
  const { register: registerStepThree, handleSubmit: handleSubmitStepThree, formState: { errors: errorsStepThree } } = useForm<StepThreeData>();
  
  const onSubmitStepOne = async (data: StepOneData) => {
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
      // Simulate OTP verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setFormData(prev => ({ ...prev, phone: phoneNumber }));
      setStep(2);
      setShowOTP(false);
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const onSubmitStepTwo = (data: StepTwoData) => {
    setFormData(prev => ({ ...prev, ...data }));
    setStep(3);
  };
  
  const handleCategoryToggle = (category: string) => {
    setFormData(prev => {
      const categories = [...prev.categories];
      
      if (categories.includes(category)) {
        return { ...prev, categories: categories.filter(c => c !== category) };
      } else {
        return { ...prev, categories: [...categories, category] };
      }
    });
  };
  
  const onSubmitStepThree = async (data: StepThreeData) => {
    setIsLoading(true);
    
    try {
      const finalData = {
        ...formData,
        categories: formData.categories,
      };
      
      await registerCreator(finalData);
      toast.success('Account created successfully!');
      navigate('/creator/dashboard');
    } catch (error) {
      toast.error('Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const renderStepOne = () => (
    <>
      <form onSubmit={handleSubmitStepOne(onSubmitStepOne)} className="space-y-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            placeholder="Enter your phone number"
            className="input"
            {...registerStepOne('phone', { 
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'Please enter a valid 10-digit phone number'
              }
            })}
          />
          {errorsStepOne.phone && (
            <p className="text-destructive text-xs mt-1">{errorsStepOne.phone.message}</p>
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
    </>
  );
  
  const renderOTPVerification = () => (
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
  );
  
  const renderStepTwo = () => (
    <form onSubmit={handleSubmitStepTwo(onSubmitStepTwo)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium mb-1">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          placeholder="Enter your full name"
          className="input"
          {...registerStepTwo('name', { 
            required: 'Name is required' 
          })}
        />
        {errorsStepTwo.name && (
          <p className="text-destructive text-xs mt-1">{errorsStepTwo.name.message}</p>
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
            placeholder="instagram.com/yourusername"
            className="input pl-10"
            {...registerStepTwo('instagramLink', { 
              required: 'Instagram link is required',
              pattern: {
                value: /instagram\.com\/[\w\.]+/,
                message: 'Please enter a valid Instagram URL'
              }
            })}
          />
        </div>
        {errorsStepTwo.instagramLink && (
          <p className="text-destructive text-xs mt-1">{errorsStepTwo.instagramLink.message}</p>
        )}
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium mb-1">
          Email Address
        </label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email address"
          className="input"
          {...registerStepTwo('email', { 
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Please enter a valid email address'
            }
          })}
        />
        {errorsStepTwo.email && (
          <p className="text-destructive text-xs mt-1">{errorsStepTwo.email.message}</p>
        )}
      </div>
      
      <button
        type="submit"
        className="btn btn-primary w-full"
      >
        Continue
      </button>
    </form>
  );
  
  const renderStepThree = () => (
    <form onSubmit={handleSubmitStepThree(onSubmitStepThree)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">
          Select Your Content Categories
        </label>
        <p className="text-muted-foreground text-xs mb-4">
          Choose the categories that best describe the content you create (select at least one)
        </p>
        
        <div className="grid grid-cols-2 gap-2">
          {categories.map(category => (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryToggle(category)}
              className={`px-3 py-2 text-sm rounded-md border transition-colors text-left ${
                formData.categories.includes(category)
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'bg-background border-input text-foreground hover:bg-muted'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {errorsStepThree.categories && (
          <p className="text-destructive text-xs mt-1">{errorsStepThree.categories.message}</p>
        )}
        {formData.categories.length === 0 && (
          <p className="text-amber-500 text-xs mt-2">Please select at least one category</p>
        )}
      </div>
      
      <button
        type="submit"
        className="btn btn-primary w-full"
        disabled={formData.categories.length === 0 || isLoading}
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
        <h1 className="text-2xl font-bold">Creator Sign Up</h1>
        <p className="text-muted-foreground mt-1">
          Join our platform as a creator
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
      
      {step === 1 && !showOTP && renderStepOne()}
      {step === 1 && showOTP && renderOTPVerification()}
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
            <p><strong>Creator Account:</strong> Phone ending with 1111 (e.g., 9876541111)</p>
            <p><strong>Brand Account:</strong> Phone ending with 2222 (e.g., 9876542222)</p>
            <p><strong>Admin Account:</strong> Phone ending with 3333 (e.g., 9876543333)</p>
            <p><strong>OTP:</strong> Any 4-digit code (e.g., 1234)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorSignup;