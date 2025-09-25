import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import { useCampaignStore } from '../../stores/campaign';
import { useAuthStore } from '../../stores/auth';
import { Film, DollarSign, Box, Calendar, MapPin } from 'lucide-react';

type FormData = {
  campaignName: string;
  campaignType: 'paid' | 'barter';
  paymentAmount: number;
  productName: string;
  productLink: string;
  productDescription: string;
  videoType: 'open_box' | 'product_review' | 'transformation';
  videoInputs: string;
  startDate: string;
  endDate: string;
  state: string;
  location: string;
};

const BrandPost = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { createCampaign } = useCampaignStore();
  const [isLoading, setIsLoading] = useState(false);
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      campaignType: 'paid',
      paymentAmount: 1000,
      videoType: 'product_review',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    }
  });
  
  const campaignType = watch('campaignType');
  const paymentAmount = watch('paymentAmount');
  
  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    try {
      await createCampaign({
        ...data,
        brandId: user?.id,
        brandName: user?.name,
      });
      
      toast.success('Campaign created successfully!');
      navigate('/brand/campaigns');
    } catch (error) {
      toast.error('Failed to create campaign');
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      <div>
        <h2 className="text-2xl font-bold">Create New Campaign</h2>
        <p className="text-muted-foreground mt-1">
          Fill in the details below to create a new campaign
        </p>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Campaign Details</h3>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="campaignName" className="block text-sm font-medium mb-1">
                Campaign Name
              </label>
              <input
                type="text"
                id="campaignName"
                className="input"
                placeholder="Enter campaign name"
                {...register('campaignName', { required: 'Campaign name is required' })}
              />
              {errors.campaignName && (
                <p className="text-destructive text-xs mt-1">{errors.campaignName.message}</p>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2">Campaign Type</label>
              <div className="grid grid-cols-2 gap-4">
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  campaignType === 'paid' 
                    ? 'bg-primary/10 border-primary' 
                    : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="paid"
                    className="sr-only"
                    {...register('campaignType')}
                  />
                  <DollarSign className={`h-5 w-5 mr-2 ${
                    campaignType === 'paid' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <div>
                    <p className={`font-medium ${
                      campaignType === 'paid' ? 'text-primary' : 'text-foreground'
                    }`}>
                      Paid Campaign
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Pay creators for their content
                    </p>
                  </div>
                </label>
                
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  campaignType === 'barter' 
                    ? 'bg-secondary/10 border-secondary' 
                    : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="barter"
                    className="sr-only"
                    {...register('campaignType')}
                  />
                  <Box className={`h-5 w-5 mr-2 ${
                    campaignType === 'barter' ? 'text-secondary' : 'text-muted-foreground'
                  }`} />
                  <div>
                    <p className={`font-medium ${
                      campaignType === 'barter' ? 'text-secondary' : 'text-foreground'
                    }`}>
                      Barter Campaign
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Exchange products for content
                    </p>
                  </div>
                </label>
              </div>
            </div>
            
            {campaignType === 'paid' && (
              <div>
                <label htmlFor="paymentAmount" className="block text-sm font-medium mb-1">
                  Payment Amount (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <input
                    type="number"
                    id="paymentAmount"
                    min="1000"
                    step="100"
                    placeholder="Enter payment amount"
                    className="input pl-8"
                    {...register('paymentAmount', { 
                      required: campaignType === 'paid' ? 'Payment amount is required for paid campaigns' : false,
                      min: {
                        value: 1000,
                        message: 'Minimum payment amount is ₹1,000'
                      }
                    })}
                  />
                </div>
                {errors.paymentAmount && (
                  <p className="text-destructive text-xs mt-1">{errors.paymentAmount.message}</p>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  Minimum payment amount: ₹1,000
                </p>
              </div>
            )}
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Product Information</h3>
          
          <div className="space-y-4">
            <div>
              <label htmlFor="productName" className="block text-sm font-medium mb-1">
                Product Name
              </label>
              <input
                type="text"
                id="productName"
                className="input"
                placeholder="Enter product name"
                {...register('productName', { required: 'Product name is required' })}
              />
              {errors.productName && (
                <p className="text-destructive text-xs mt-1">{errors.productName.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="productLink" className="block text-sm font-medium mb-1">
                Product Link (Optional)
              </label>
              <input
                type="url"
                id="productLink"
                className="input"
                placeholder="https://example.com/product"
                {...register('productLink')}
              />
            </div>
            
            <div>
              <label htmlFor="productDescription" className="block text-sm font-medium mb-1">
                Product Description
              </label>
              <textarea
                id="productDescription"
                rows={4}
                className="input min-h-[100px]"
                placeholder="Describe your product..."
                {...register('productDescription', { required: 'Product description is required' })}
              />
              {errors.productDescription && (
                <p className="text-destructive text-xs mt-1">{errors.productDescription.message}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Content Requirements</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Video Type</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  watch('videoType') === 'open_box' ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="open_box"
                    className="sr-only"
                    {...register('videoType')}
                  />
                  <Film className={`h-5 w-5 mr-2 ${
                    watch('videoType') === 'open_box' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <span className="font-medium">Unboxing</span>
                </label>
                
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  watch('videoType') === 'product_review' ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="product_review"
                    className="sr-only"
                    {...register('videoType')}
                  />
                  <Film className={`h-5 w-5 mr-2 ${
                    watch('videoType') === 'product_review' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <span className="font-medium">Review</span>
                </label>
                
                <label className={`flex items-center p-4 rounded-lg border cursor-pointer transition-colors ${
                  watch('videoType') === 'transformation' ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                }`}>
                  <input
                    type="radio"
                    value="transformation"
                    className="sr-only"
                    {...register('videoType')}
                  />
                  <Film className={`h-5 w-5 mr-2 ${
                    watch('videoType') === 'transformation' ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                  <span className="font-medium">Transformation</span>
                </label>
              </div>
            </div>
            
            <div>
              <label htmlFor="videoInputs" className="block text-sm font-medium mb-1">
                Video Requirements
              </label>
              <textarea
                id="videoInputs"
                rows={4}
                className="input min-h-[100px]"
                placeholder="Describe what you want creators to include in their videos..."
                {...register('videoInputs', { required: 'Video requirements are required' })}
              />
              {errors.videoInputs && (
                <p className="text-destructive text-xs mt-1">{errors.videoInputs.message}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Campaign Schedule & Location</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium mb-1">
                Start Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="date"
                  id="startDate"
                  className="input pl-10"
                  {...register('startDate', { required: 'Start date is required' })}
                />
              </div>
              {errors.startDate && (
                <p className="text-destructive text-xs mt-1">{errors.startDate.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium mb-1">
                End Date
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="date"
                  id="endDate"
                  className="input pl-10"
                  {...register('endDate', { required: 'End date is required' })}
                />
              </div>
              {errors.endDate && (
                <p className="text-destructive text-xs mt-1">{errors.endDate.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="state" className="block text-sm font-medium mb-1">
                State
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="text"
                  id="state"
                  className="input pl-10"
                  placeholder="Enter state"
                  {...register('state', { required: 'State is required' })}
                />
              </div>
              {errors.state && (
                <p className="text-destructive text-xs mt-1">{errors.state.message}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="location" className="block text-sm font-medium mb-1">
                City
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input
                  type="text"
                  id="location"
                  className="input pl-10"
                  placeholder="Enter city"
                  {...register('location', { required: 'City is required' })}
                />
              </div>
              {errors.location && (
                <p className="text-destructive text-xs mt-1">{errors.location.message}</p>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="btn btn-outline"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary min-w-[120px]"
            disabled={isLoading}
          >
            {isLoading ? 'Creating...' : 'Create Campaign'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BrandPost;