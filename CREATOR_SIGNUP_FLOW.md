# Creator Signup Flow Documentation

## Overview
This document describes the complete creator signup flow implemented in the platform, including phone verification, email verification, category selection, terms acceptance, unique ID generation, and manual verification process.

---

## Signup Flow Steps

### **Step 1: Phone Number Verification**

#### What happens:
1. Creator enters their phone number (10-digit format)
2. System validates the phone number format
3. OTP is sent to the provided phone number
4. Creator enters the 4-digit OTP
5. System verifies the OTP
6. Upon successful verification, creator proceeds to Step 2

#### Features:
- Phone number format validation (10 digits)
- OTP resend functionality with 30-second countdown
- Option to change phone number before verification
- Real-time error handling and user feedback

#### File: `src/pages/auth/creator/Signup.tsx` (Lines 52-84)

---

### **Step 2: Profile Information & Email Verification**

#### What happens:
1. Creator provides:
   - Full Name (required)
   - Instagram Page Link (required, validated)
   - Email Address (required, validated)

2. Instagram Link Validation:
   - Checks if the URL matches Instagram's format
   - Pattern: `https://instagram.com/username` or `instagram.com/username`
   - Provides instant feedback on invalid links

3. Email OTP Verification:
   - After form submission, OTP is sent to the email
   - Creator enters 6-digit email OTP
   - System verifies the email OTP
   - Upon success, proceeds to Step 3

#### Features:
- Name validation (required field)
- Instagram URL validation with regex pattern
- Email format validation
- Separate OTP verification for email (6 digits)
- Option to change email if OTP was sent to wrong address

#### File: `src/pages/auth/creator/Signup.tsx` (Lines 87-131, 254-285, 287-361)

---

### **Step 3: Category Selection**

#### What happens:
1. Creator sees a list of available content categories:
   - Fashion, Beauty, Lifestyle, Travel, Food, Fitness
   - Technology, Gaming, Entertainment, Education, Business
   - Home & Decor, Parenting, Pets, Sports, Art & Design

2. Creator can select multiple categories (minimum 1 required)
3. Selected categories are highlighted
4. Upon clicking "Continue", Terms & Conditions modal appears

#### Features:
- Multi-select category buttons
- Visual feedback for selected categories
- Minimum 1 category requirement
- Clear indication of selection requirement

#### File: `src/pages/auth/creator/Signup.tsx` (Lines 363-406)

---

### **Step 4: Terms & Conditions Acceptance**

#### What happens:
1. A modal appears with comprehensive Terms & Conditions covering:
   - Account Registration
   - Verification Process (24-72 hours)
   - Content Guidelines
   - Payment Terms
   - Privacy Policy

2. Creator must read and check the acceptance checkbox
3. "Accept & Continue" button is enabled only after checking the box
4. Upon acceptance, account is created

#### Features:
- Scrollable terms content
- Mandatory checkbox acceptance
- Cannot proceed without acceptance
- Cancel option available

#### File: `src/pages/auth/creator/Signup.tsx` (Lines 408-508)

---

### **Step 5: Account Creation & Unique ID Generation**

#### What happens:
1. System generates a unique Creator ID with format: `CRT-YYYYMMDD-XXXXX`
   - `CRT`: Creator prefix
   - `YYYYMMDD`: Registration date
   - `XXXXX`: Random 5-digit number

2. Account is created with the following data:
   ```typescript
   {
     uniqueId: "CRT-20251009-12345",
     phone: "verified phone number",
     name: "creator name",
     email: "verified email",
     instagramLink: "validated Instagram URL",
     categories: ["Fashion", "Lifestyle"],
     verificationStatus: "pending",
     termsAccepted: true,
     registeredAt: "2025-10-09T12:00:00.000Z"
   }
   ```

3. Creator is notified of:
   - Successful account creation
   - Their unique Creator ID
   - Verification timeline (24-72 hours)

4. Creator is redirected to Dashboard

#### Features:
- Automatic unique ID generation
- Timestamp-based ID for tracking
- Success notifications with ID display
- Verification timeline notification

#### File: `src/pages/auth/creator/Signup.tsx` (Lines 155-184)
#### File: `src/stores/auth.ts` (Lines 128-150)

---

## Creator Dashboard - Verification Status

### Pending Verification Status
When a creator first logs in, they see:
- **Verification Pending Banner** at the top of dashboard
- Display of their unique Creator ID
- Message: "Account Under Review"
- Information about 24-72 hour review period
- Notice that some features may be restricted

### Verified Status
Once verified by admin:
- **Account Verified Banner** (green) at the top
- Checkmark icon with "Account Verified" message
- Display of unique Creator ID
- Full access to all platform features

### Rejected Status
If verification fails:
- **Verification Failed Banner** (red)
- Message to contact support
- Restricted access to features

#### File: `src/pages/creator/Dashboard.tsx` (Lines 40-93, 186-238)

---

## Admin Panel - Creator Verification

### Access
Path: `/admin/super-admin/creator-verification`

### Features

#### 1. Overview Dashboard
- **Total Creators**: Count of all registered creators
- **Pending Review**: Count awaiting verification
- **Verified**: Count of approved creators
- **Rejected**: Count of rejected creators

#### 2. Search & Filter
- Search by:
  - Creator name
  - Email address
  - Phone number
  - Unique Creator ID
  
- Filter by status:
  - All
  - Pending
  - Verified
  - Rejected

#### 3. Creator List Table
Displays:
- Creator ID (unique identifier)
- Name
- Contact information (email & phone)
- Categories (with overflow indicator)
- Registration time (relative)
- Verification status badge
- Review action button

#### 4. Detailed Review Modal
When clicking "Review", admin sees:
- **Creator ID**: Unique identifier
- **Basic Information**: Name, registration date
- **Contact Details**: Email, phone (verified)
- **Instagram Profile**: Clickable link to verify profile
- **Categories**: All selected categories
- **Terms Acceptance**: Status indicator
- **Verification Notes**: Optional notes field

**Actions Available:**
- **Close**: Exit without action
- **Reject**: Mark creator as rejected
- **Verify**: Approve creator account

#### File: `src/pages/admin/super-admin/CreatorVerification.tsx`

---

## Verification Workflow

### For Creators:
1. **Signup** → Complete 3-step registration
2. **Accept Terms** → Agree to platform terms
3. **Receive ID** → Get unique Creator ID
4. **Wait** → 24-72 hours for review
5. **Get Notified** → Receive verification status
6. **Access Dashboard** → Full or restricted based on status

### For Admin Team:
1. **Access Verification Panel** → Navigate to admin panel
2. **View Pending Creators** → See list of new signups
3. **Review Details** → Click to view full profile
4. **Verify Information** → Check Instagram, email, phone
5. **Make Decision** → Approve or reject
6. **Creator Notified** → System updates creator status

---

## Data Structure

### User Interface (Extended)
```typescript
interface User {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  type: UserType;
  categories?: string[];
  isVerified: boolean;
  profilePicture?: string;
  uniqueId?: string;                              // NEW
  verificationStatus?: 'pending' | 'verified' | 'rejected';  // NEW
  registeredAt?: string;                          // NEW
  instagramLink?: string;                         // NEW
  termsAccepted?: boolean;                        // NEW
}
```

### Creator Verification Interface
```typescript
interface Creator {
  id: string;
  uniqueId: string;
  name: string;
  email: string;
  phone: string;
  instagramLink: string;
  categories: string[];
  verificationStatus: 'pending' | 'verified' | 'rejected';
  registeredAt: string;
  termsAccepted: boolean;
}
```

---

## Key Components

### 1. OTP Input Component
- **Location**: `src/components/auth/OTPInput.tsx`
- **Features**: 
  - Configurable length (4 or 6 digits)
  - Auto-submit on completion
  - Resend functionality with countdown
  - Visual feedback

### 2. Signup Component
- **Location**: `src/pages/auth/creator/Signup.tsx`
- **Features**:
  - Multi-step wizard (3 steps)
  - Progress indicator
  - Form validation
  - OTP verification (phone & email)
  - Category selection
  - Terms modal
  - Success notifications

### 3. Dashboard Component
- **Location**: `src/pages/creator/Dashboard.tsx`
- **Features**:
  - Verification status banners
  - Unique ID display
  - Feature access control
  - Status-based UI

### 4. Admin Verification Component
- **Location**: `src/pages/admin/super-admin/CreatorVerification.tsx`
- **Features**:
  - Statistics dashboard
  - Search & filter
  - Detailed review modal
  - Bulk actions support (future)

---

## Validation Rules

### Phone Number
- Format: 10 digits
- Regex: `/^[0-9]{10}$/`
- Required field

### Instagram Link
- Format: Must contain `instagram.com/username`
- Regex: `/^(https?:\/\/)?(www\.)?instagram\.com\/[\w\.]+\/?$/`
- Required field

### Email
- Format: Standard email format
- Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Required field
- Must be verified via OTP

### Name
- Required field
- No specific format restrictions

### Categories
- Minimum: 1 category
- Maximum: No limit
- Must select at least one

---

## Security Considerations

### OTP Verification
- **Phone OTP**: 4 digits (can be configured)
- **Email OTP**: 6 digits (can be configured)
- Resend delay: 30 seconds
- In production, implement:
  - OTP expiration (5-10 minutes)
  - Maximum retry attempts
  - Rate limiting on OTP requests

### Data Validation
- Client-side validation for UX
- Server-side validation required (to be implemented)
- Input sanitization
- XSS prevention

### Instagram Verification
- Link validation via regex
- In production, consider:
  - API integration to verify account exists
  - Follower count verification
  - Account authenticity checks

---

## Future Enhancements

### Immediate Priority
1. **Real API Integration**
   - Replace mock data with actual API calls
   - Implement proper OTP service (Twilio, etc.)
   - Email service integration (SendGrid, etc.)

2. **Instagram API Integration**
   - Verify account exists
   - Fetch follower count
   - Validate account type (business/creator)

3. **Notification System**
   - Email notifications for verification status
   - SMS notifications for important updates
   - In-app notification center

### Medium Priority
4. **Enhanced Verification**
   - Document upload (ID verification)
   - Social media metrics validation
   - Previous work portfolio

5. **Analytics Dashboard**
   - Verification time tracking
   - Success/rejection rates
   - Admin performance metrics

6. **Bulk Operations**
   - Batch approval/rejection
   - Export creator data
   - Advanced filtering

### Long-term
7. **Automated Verification**
   - AI-based profile analysis
   - Automatic risk scoring
   - Fraud detection

8. **Multi-language Support**
   - Internationalization
   - RTL language support

---

## Testing Checklist

### Creator Signup Flow
- [ ] Phone number validation works correctly
- [ ] Phone OTP sends and verifies
- [ ] Can change phone number before verification
- [ ] Name field validates correctly
- [ ] Instagram link validation works
- [ ] Email validation works
- [ ] Email OTP sends and verifies
- [ ] Can change email before verification
- [ ] Category selection requires minimum 1
- [ ] Terms modal appears correctly
- [ ] Cannot proceed without accepting terms
- [ ] Unique ID generates correctly
- [ ] Account created with all data
- [ ] Redirects to dashboard after signup
- [ ] Dashboard shows pending status

### Admin Verification
- [ ] Admin can access verification panel
- [ ] Statistics display correctly
- [ ] Search functionality works
- [ ] Filter by status works
- [ ] Review modal shows all details
- [ ] Instagram link is clickable
- [ ] Can verify creator
- [ ] Can reject creator
- [ ] Status updates reflect in UI
- [ ] Notifications work correctly

---

## Support & Troubleshooting

### Common Issues

**Issue**: OTP not received
- **Solution**: Check phone/email format, implement resend functionality

**Issue**: Instagram link not validating
- **Solution**: Ensure URL includes "instagram.com" and username

**Issue**: Can't proceed without category
- **Solution**: This is intentional; minimum 1 category required

**Issue**: Terms modal won't close
- **Solution**: Click Cancel or Accept & Continue buttons

**Issue**: Dashboard shows wrong verification status
- **Solution**: Check localStorage, implement proper session management

---

## Contact & Support

For technical support or questions about the creator signup flow:
- Check documentation above
- Review code comments in source files
- Test with demo credentials provided in signup page

---

## Version History

- **v1.0** (Current): Initial implementation with complete signup flow
  - Phone & email OTP verification
  - Category selection
  - Terms acceptance
  - Unique ID generation
  - Admin verification panel
  - Dashboard status display

