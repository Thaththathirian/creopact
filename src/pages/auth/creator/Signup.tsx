import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { ChevronRight, Instagram, Loader, CheckCircle2 } from 'lucide-react';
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
  const [showPhoneOTP, setShowPhoneOTP] = useState(false);
  const [showEmailOTP, setShowEmailOTP] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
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
      setShowPhoneOTP(true);
      toast.success('OTP sent to your phone!');
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleVerifyPhoneOTP = async (otp: string) => {
    setIsLoading(true);
    
    try {
      // Simulate OTP verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setFormData(prev => ({ ...prev, phone: phoneNumber }));
      setStep(2);
      setShowPhoneOTP(false);
      toast.success('Phone number verified!');
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const onSubmitStepTwo = async (data: StepTwoData) => {
    setIsLoading(true);
    
    try {
      // Validate Instagram link
      const instagramPattern = /^(https?:\/\/)?(www\.)?instagram\.com\/[\w\.]+\/?$/;
      if (!instagramPattern.test(data.instagramLink)) {
        toast.error('Please enter a valid Instagram profile link');
        setIsLoading(false);
        return;
      }
      
      // Store data temporarily
      setFormData(prev => ({ ...prev, name: data.name, instagramLink: data.instagramLink }));
      setEmail(data.email);
      
      // Simulate sending OTP to email
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setShowEmailOTP(true);
      toast.success('OTP sent to your email!');
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleVerifyEmailOTP = async (otp: string) => {
    setIsLoading(true);
    
    try {
      // Simulate OTP verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setFormData(prev => ({ ...prev, email }));
      setStep(3);
      setShowEmailOTP(false);
      toast.success('Email verified!');
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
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
  
  const onSubmitStepThree = async () => {
    if (formData.categories.length === 0) {
      toast.error('Please select at least one category');
      return;
    }
    
    // Show Terms & Conditions modal
    setShowTermsModal(true);
  };
  
  const handleAcceptTerms = async () => {
    setIsLoading(true);
    
    try {
      // Generate unique creator ID (format: CRT-YYYYMMDD-XXXXX)
      const date = new Date();
      const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const uniqueId = `CRT-${dateStr}-${randomNum}`;
      
      const finalData = {
        ...formData,
        uniqueId,
        categories: formData.categories,
        termsAccepted: true,
        verificationStatus: 'pending', // pending, verified, rejected
        registeredAt: new Date().toISOString(),
      };
      
      await registerCreator(finalData);
      setShowTermsModal(false);
      toast.success('Account created successfully! Your unique ID: ' + uniqueId);
      toast.success('Your account is under review. You will be notified within 24-72 hours.');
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
  
  const renderPhoneOTPVerification = () => (
    <div className="space-y-4">
      <p className="text-sm text-center">
        We've sent a verification code to <span className="font-medium">{phoneNumber}</span>
      </p>
      
      <OTPInput 
        onComplete={handleVerifyPhoneOTP}
        resendOTP={() => toast.success('OTP resent successfully!')}
      />
      
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setShowPhoneOTP(false)}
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
  
  const renderEmailOTPVerification = () => (
    <div className="space-y-4">
      <p className="text-sm text-center">
        We've sent a verification code to <span className="font-medium">{email}</span>
      </p>
      
      <OTPInput 
        length={6}
        onComplete={handleVerifyEmailOTP}
        resendOTP={() => toast.success('OTP resent successfully!')}
      />
      
      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => {
            setShowEmailOTP(false);
            setStep(2);
          }}
          className="text-sm text-muted-foreground hover:text-primary"
        >
          Change email address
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
    <div className="space-y-4">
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
        {formData.categories.length === 0 && (
          <p className="text-amber-500 text-xs mt-2">Please select at least one category</p>
        )}
      </div>
      
      <button
        type="button"
        onClick={onSubmitStepThree}
        className="btn btn-primary w-full"
        disabled={formData.categories.length === 0 || isLoading}
      >
        {isLoading ? (
          <Loader className="h-4 w-4 animate-spin mr-2" />
        ) : null}
        Continue
      </button>
    </div>
  );
  
  const renderTermsModal = () => {
    if (!showTermsModal) return null;
    
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden animate-fadeIn">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Terms and Conditions</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Please read and accept our terms to continue
            </p>
          </div>
          
          <div className="p-6 overflow-y-auto max-h-[50vh] space-y-4 text-sm">
            <section>
              <h3 className="font-semibold mb-2">1. Account Registration</h3>
              <p className="text-muted-foreground">
                By registering as a creator on our platform, you agree to provide accurate and complete information. 
                Your account will be reviewed within 24-72 hours by our internal team.
              </p>
            </section>
            
            <section>
              <h3 className="font-semibold mb-2">2. Verification Process</h3>
              <p className="text-muted-foreground">
                All creator accounts undergo manual verification. You will receive a notification once your account 
                is verified. Until verification is complete, some platform features may be restricted.
              </p>
            </section>
            
            <section>
              <h3 className="font-semibold mb-2">3. Content Guidelines</h3>
              <p className="text-muted-foreground">
                You agree to create authentic content that complies with brand requirements and platform guidelines. 
                Any violation may result in account suspension or termination.
              </p>
            </section>
            
            <section>
              <h3 className="font-semibold mb-2">4. Payment Terms</h3>
              <p className="text-muted-foreground">
                Payments will be processed according to campaign terms. You are responsible for any applicable taxes 
                on earnings received through the platform.
              </p>
            </section>
            
            <section>
              <h3 className="font-semibold mb-2">5. Privacy Policy</h3>
              <p className="text-muted-foreground">
                We respect your privacy and handle your personal data in accordance with applicable data protection laws. 
                Your information will be used solely for platform operations and campaign management.
              </p>
            </section>
          </div>
          
          <div className="p-6 border-t space-y-4">
            <label className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1"
              />
              <span className="text-sm">
                I have read and agree to the Terms and Conditions
              </span>
            </label>
            
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="btn btn-outline flex-1"
                disabled={isLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAcceptTerms}
                className="btn btn-primary flex-1"
                disabled={!termsAccepted || isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin mr-2" />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Accept & Continue
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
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
      
      {step === 1 && !showPhoneOTP && renderStepOne()}
      {step === 1 && showPhoneOTP && renderPhoneOTPVerification()}
      {step === 2 && !showEmailOTP && renderStepTwo()}
      {step === 2 && showEmailOTP && renderEmailOTPVerification()}
      {step === 3 && renderStepThree()}
      
      {renderTermsModal()}
      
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