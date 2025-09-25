import { useState, useEffect } from 'react';
import ReactOTPInput from 'react-otp-input';

interface OTPInputProps {
  length?: number;
  onComplete: (otp: string) => void;
  resendOTP?: () => void;
}

const OTPInput = ({ length = 4, onComplete, resendOTP }: OTPInputProps) => {
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (countdown > 0 && !canResend) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (countdown === 0 && !canResend) {
      setCanResend(true);
    }
    
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [countdown, canResend]);
  
  const handleChange = (value: string) => {
    setOtp(value);
    
    if (value.length === length) {
      onComplete(value);
    }
  };
  
  const handleResend = () => {
    if (canResend && resendOTP) {
      resendOTP();
      setCountdown(30);
      setCanResend(false);
    }
  };
  
  return (
    <div className="space-y-4">
      <ReactOTPInput
        value={otp}
        onChange={handleChange}
        numInputs={length}
        renderInput={(props) => <input {...props} />}
        inputStyle="!w-12 !h-12 !text-center !text-lg !font-medium !border !border-input !rounded-md !focus:border-primary !focus:ring-1 !focus:ring-primary"
        containerStyle="flex justify-center space-x-3"
      />
      
      <div className="text-center">
        <button
          type="button"
          onClick={handleResend}
          disabled={!canResend}
          className="text-sm text-primary hover:underline disabled:text-gray-400 disabled:no-underline"
        >
          {canResend ? 'Resend OTP' : `Resend OTP in ${countdown}s`}
        </button>
      </div>
    </div>
  );
};

export default OTPInput;