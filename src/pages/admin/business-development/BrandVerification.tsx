import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Eye, Building2, Globe, Mail, Phone } from 'lucide-react';

const BrandVerification = () => {
  const [selectedTab, setSelectedTab] = useState('pending');
  const [selectedBrand, setSelectedBrand] = useState<any>(null);

  const pendingBrands = [
    {
      id: 1,
      brandName: 'TechCorp Solutions',
      companyName: 'TechCorp Inc.',
      email: 'contact@techcorp.com',
      phone: '+1 (555) 123-4567',
      website: 'https://techcorp.com',
      industry: 'Technology',
      submittedAt: '2024-01-15T10:30:00Z',
      contactPerson: {
        name: 'John Smith',
        position: 'Marketing Director',
        email: 'john.smith@techcorp.com'
      },
      documents: ['business_license.pdf', 'tax_certificate.pdf'],
      status: 'pending'
    },
    {
      id: 2,
      brandName: 'Fashion Forward',
      companyName: 'Fashion Forward LLC',
      email: 'hello@fashionforward.com',
      phone: '+1 (555) 987-6543',
      website: 'https://fashionforward.com',
      industry: 'Fashion & Beauty',
      submittedAt: '2024-01-14T15:45:00Z',
      contactPerson: {
        name: 'Sarah Johnson',
        position: 'Brand Manager',
        email: 'sarah@fashionforward.com'
      },
      documents: ['registration.pdf', 'brand_guidelines.pdf'],
      status: 'pending'
    }
  ];

  const verifiedBrands = [
    {
      id: 3,
      brandName: 'Green Energy Co.',
      companyName: 'Green Energy Corporation',
      email: 'info@greenenergy.com',
      phone: '+1 (555) 456-7890',
      website: 'https://greenenergy.com',
      industry: 'Energy',
      verifiedAt: '2024-01-10T09:15:00Z',
      verifiedBy: 'Admin User',
      status: 'verified'
    }
  ];

  const rejectedBrands = [
    {
      id: 4,
      brandName: 'Quick Solutions',
      companyName: 'Quick Solutions Ltd.',
      email: 'contact@quicksolutions.com',
      rejectedAt: '2024-01-12T14:20:00Z',
      rejectedBy: 'Admin User',
      reason: 'Incomplete documentation',
      status: 'rejected'
    }
  ];

  const handleVerify = (brandId: number) => {
    console.log('Verifying brand:', brandId);
    // Handle verification logic
  };

  const handleReject = (brandId: number, reason: string) => {
    console.log('Rejecting brand:', brandId, 'Reason:', reason);
    // Handle rejection logic
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getBrands = () => {
    switch (selectedTab) {
      case 'pending':
        return pendingBrands;
      case 'verified':
        return verifiedBrands;
      case 'rejected':
        return rejectedBrands;
      default:
        return [];
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Brand Verification</h1>
          <p className="text-gray-600">Review and verify brand applications</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { key: 'pending', label: 'Pending', count: pendingBrands.length, icon: Clock },
              { key: 'verified', label: 'Verified', count: verifiedBrands.length, icon: CheckCircle },
              { key: 'rejected', label: 'Rejected', count: rejectedBrands.length, icon: XCircle }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setSelectedTab(tab.key)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                    selectedTab === tab.key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    selectedTab === tab.key
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Brand List */}
        <div className="p-6">
          <div className="space-y-4">
            {getBrands().map((brand) => (
              <div key={brand.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Building2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{brand.brandName}</h3>
                      <p className="text-sm text-gray-600">{brand.companyName}</p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-500 flex items-center">
                          <Mail className="h-3 w-3 mr-1" />
                          {brand.email}
                        </span>
                        {brand.phone && (
                          <span className="text-xs text-gray-500 flex items-center">
                            <Phone className="h-3 w-3 mr-1" />
                            {brand.phone}
                          </span>
                        )}
                        {brand.website && (
                          <span className="text-xs text-gray-500 flex items-center">
                            <Globe className="h-3 w-3 mr-1" />
                            Website
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {selectedTab === 'pending' && (
                      <>
                        <button
                          onClick={() => setSelectedBrand(brand)}
                          className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Review
                        </button>
                        <button
                          onClick={() => handleReject(brand.id, 'Reason needed')}
                          className="px-3 py-1 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </button>
                        <button
                          onClick={() => handleVerify(brand.id)}
                          className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Verify
                        </button>
                      </>
                    )}
                    
                    {selectedTab === 'verified' && (
                      <div className="text-right">
                        <p className="text-sm text-green-600 font-medium">Verified</p>
                        <p className="text-xs text-gray-500">
                          {formatDate(brand.verifiedAt)} by {brand.verifiedBy}
                        </p>
                      </div>
                    )}
                    
                    {selectedTab === 'rejected' && (
                      <div className="text-right">
                        <p className="text-sm text-red-600 font-medium">Rejected</p>
                        <p className="text-xs text-gray-500">
                          {formatDate(brand.rejectedAt)} by {brand.rejectedBy}
                        </p>
                        <p className="text-xs text-gray-600 mt-1">{brand.reason}</p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {brand.industry}
                    </span>
                    {selectedTab === 'pending' && (
                      <span className="text-xs text-gray-500">
                        Submitted: {formatDate(brand.submittedAt)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {getBrands().length === 0 && (
            <div className="text-center py-12">
              <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No brands found</h3>
              <p className="text-gray-600">
                {selectedTab === 'pending' && 'No pending brand applications at the moment.'}
                {selectedTab === 'verified' && 'No verified brands yet.'}
                {selectedTab === 'rejected' && 'No rejected brand applications.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Brand Details Modal */}
      {selectedBrand && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Brand Details</h2>
                <button
                  onClick={() => setSelectedBrand(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Brand Name</label>
                  <p className="text-gray-900">{selectedBrand.brandName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                  <p className="text-gray-900">{selectedBrand.companyName}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <p className="text-gray-900">{selectedBrand.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <p className="text-gray-900">{selectedBrand.phone}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                  <a href={selectedBrand.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    {selectedBrand.website}
                  </a>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                  <p className="text-gray-900">{selectedBrand.industry}</p>
                </div>
              </div>
              
              {selectedBrand.contactPerson && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Contact Person</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <p className="text-gray-900">{selectedBrand.contactPerson.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                      <p className="text-gray-900">{selectedBrand.contactPerson.position}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                      <p className="text-gray-900">{selectedBrand.contactPerson.email}</p>
                    </div>
                  </div>
                </div>
              )}
              
              {selectedBrand.documents && (
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">Documents</h3>
                  <div className="space-y-2">
                    {selectedBrand.documents.map((doc: string, index: number) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <span className="text-gray-900">{doc}</span>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedBrand(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  handleReject(selectedBrand.id, 'Reason needed');
                  setSelectedBrand(null);
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reject
              </button>
              <button
                onClick={() => {
                  handleVerify(selectedBrand.id);
                  setSelectedBrand(null);
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Verify
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandVerification;