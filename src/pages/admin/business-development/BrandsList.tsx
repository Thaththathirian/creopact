import React, { useState } from 'react';
import { Building2, Search, Filter, Eye, Edit, Trash2, Plus, Globe, Mail, Phone } from 'lucide-react';

const BrandsList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState<any>(null);

  const brands = [
    {
      id: 1,
      brandName: 'TechCorp Solutions',
      companyName: 'TechCorp Inc.',
      email: 'contact@techcorp.com',
      phone: '+1 (555) 123-4567',
      website: 'https://techcorp.com',
      industry: 'Technology',
      status: 'verified',
      campaigns: 12,
      totalSpent: '$45,230',
      joinedAt: '2024-01-15T10:30:00Z',
      contactPerson: {
        name: 'John Smith',
        position: 'Marketing Director',
        email: 'john.smith@techcorp.com'
      }
    },
    {
      id: 2,
      brandName: 'Fashion Forward',
      companyName: 'Fashion Forward LLC',
      email: 'hello@fashionforward.com',
      phone: '+1 (555) 987-6543',
      website: 'https://fashionforward.com',
      industry: 'Fashion & Beauty',
      status: 'verified',
      campaigns: 8,
      totalSpent: '$32,150',
      joinedAt: '2024-01-14T15:45:00Z',
      contactPerson: {
        name: 'Sarah Johnson',
        position: 'Brand Manager',
        email: 'sarah@fashionforward.com'
      }
    },
    {
      id: 3,
      brandName: 'Green Energy Co.',
      companyName: 'Green Energy Corporation',
      email: 'info@greenenergy.com',
      phone: '+1 (555) 456-7890',
      website: 'https://greenenergy.com',
      industry: 'Energy',
      status: 'verified',
      campaigns: 15,
      totalSpent: '$67,890',
      joinedAt: '2024-01-10T09:15:00Z',
      contactPerson: {
        name: 'Mike Wilson',
        position: 'CMO',
        email: 'mike@greenenergy.com'
      }
    },
    {
      id: 4,
      brandName: 'Food Delight',
      companyName: 'Food Delight Inc.',
      email: 'contact@fooddelight.com',
      phone: '+1 (555) 321-9876',
      website: 'https://fooddelight.com',
      industry: 'Food & Beverage',
      status: 'pending',
      campaigns: 0,
      totalSpent: '$0',
      joinedAt: '2024-01-16T14:20:00Z',
      contactPerson: {
        name: 'Lisa Chen',
        position: 'Marketing Manager',
        email: 'lisa@fooddelight.com'
      }
    }
  ];

  const industries = ['All', 'Technology', 'Fashion & Beauty', 'Energy', 'Food & Beverage', 'Health & Fitness', 'Travel & Tourism'];
  const statuses = ['All', 'Verified', 'Pending', 'Rejected'];

  const filteredBrands = brands.filter(brand => {
    const matchesSearch = brand.brandName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         brand.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         brand.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = selectedFilter === 'all' || 
                         brand.status.toLowerCase() === selectedFilter.toLowerCase() ||
                         brand.industry.toLowerCase() === selectedFilter.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'verified':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Brands List</h1>
          <p className="text-gray-600">Manage all brands on the platform</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
          <Plus className="h-4 w-4 mr-2" />
          Add Brand
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Brands</option>
                <optgroup label="Status">
                  {statuses.slice(1).map(status => (
                    <option key={status} value={status.toLowerCase()}>{status}</option>
                  ))}
                </optgroup>
                <optgroup label="Industry">
                  {industries.slice(1).map(industry => (
                    <option key={industry} value={industry.toLowerCase()}>{industry}</option>
                  ))}
                </optgroup>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Brands Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBrands.map((brand) => (
          <div key={brand.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{brand.brandName}</h3>
                  <p className="text-sm text-gray-600">{brand.companyName}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(brand.status)}`}>
                {brand.status.charAt(0).toUpperCase() + brand.status.slice(1)}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <Mail className="h-4 w-4 mr-2" />
                {brand.email}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Phone className="h-4 w-4 mr-2" />
                {brand.phone}
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Globe className="h-4 w-4 mr-2" />
                <a href={brand.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  Website
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {brand.industry}
              </span>
              <span className="text-xs text-gray-500">
                Joined {formatDate(brand.joinedAt)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{brand.campaigns}</p>
                <p className="text-xs text-gray-600">Campaigns</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900">{brand.totalSpent}</p>
                <p className="text-xs text-gray-600">Total Spent</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={() => setSelectedBrand(brand)}
                className="flex items-center text-sm text-blue-600 hover:text-blue-700"
              >
                <Eye className="h-4 w-4 mr-1" />
                View Details
              </button>
              <div className="flex items-center space-x-2">
                <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBrands.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No brands found</h3>
          <p className="text-gray-600">
            {searchTerm ? 'Try adjusting your search terms.' : 'No brands match the selected filters.'}
          </p>
        </div>
      )}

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
                  <Eye className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Building2 className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{selectedBrand.brandName}</h3>
                  <p className="text-gray-600">{selectedBrand.companyName}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${getStatusColor(selectedBrand.status)}`}>
                    {selectedBrand.status.charAt(0).toUpperCase() + selectedBrand.status.slice(1)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Contact Information</h4>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Mail className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{selectedBrand.email}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-gray-400" />
                      <span>{selectedBrand.phone}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Globe className="h-4 w-4 mr-2 text-gray-400" />
                      <a href={selectedBrand.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                        {selectedBrand.website}
                      </a>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Business Details</h4>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="text-gray-600">Industry: </span>
                      <span className="font-medium">{selectedBrand.industry}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Joined: </span>
                      <span className="font-medium">{formatDate(selectedBrand.joinedAt)}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Campaigns: </span>
                      <span className="font-medium">{selectedBrand.campaigns}</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Total Spent: </span>
                      <span className="font-medium">{selectedBrand.totalSpent}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Contact Person</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-gray-600">Name: </span>
                      <span className="font-medium">{selectedBrand.contactPerson.name}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Position: </span>
                      <span className="font-medium">{selectedBrand.contactPerson.position}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="text-sm text-gray-600">Email: </span>
                      <span className="font-medium">{selectedBrand.contactPerson.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedBrand(null)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center">
                <Edit className="h-4 w-4 mr-2" />
                Edit Brand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandsList;