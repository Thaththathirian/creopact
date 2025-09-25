export type AdminRole = 'campaign_manager' | 'business_development' | 'sourcing_team' | 'super_admin';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  permissions: string[];
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface Creator {
  id: string;
  name: string;
  email: string;
  phone: string;
  categories: string[];
  instagramHandle: string;
  followers: number;
  engagement: number;
  status: 'requested' | 'verified' | 'rejected';
  verifiedBy?: string;
  verifiedAt?: string;
  rejectionReason?: string;
  createdAt: string;
}

export interface Brand {
  id: string;
  companyName: string;
  email: string;
  phone: string;
  gstNumber: string;
  website?: string;
  contactPerson: string;
  status: 'requested' | 'verified' | 'rejected';
  verifiedBy?: string;
  verifiedAt?: string;
  rejectionReason?: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  campaignId: string;
  campaignName: string;
  raisedBy: 'brand' | 'creator';
  raisedByName: string;
  subject: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  assignedTo?: string;
  createdAt: string;
  resolvedAt?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedBy: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  dueDate: string;
  createdAt: string;
  completedAt?: string;
}

export interface CreatorList {
  id: string;
  name: string;
  description: string;
  creatorIds: string[];
  categories: string[];
  isPublic: boolean;
  shareLink: string;
  createdBy: string;
  createdAt: string;
}