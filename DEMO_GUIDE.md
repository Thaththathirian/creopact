# Creator Signup Demo Guide

## Quick Start

### Testing the Creator Signup Flow

#### Step 1: Navigate to Creator Signup
- Open your browser and go to: `http://localhost:5173/creator/signup`
- Or click "Sign Up as Creator" from the login page

#### Step 2: Phone Number Verification
1. Enter any 10-digit phone number (e.g., `9876541111`)
2. Click "Continue"
3. You'll see an OTP input screen
4. Enter any 4-digit OTP (e.g., `1234`)
5. The system will verify and move to next step

💡 **Demo Tip**: Use phone numbers ending in `1111` for creator testing

#### Step 3: Profile Information
1. **Name**: Enter your full name (e.g., `John Doe`)
2. **Instagram Link**: Enter a valid Instagram URL
   - ✅ Valid: `https://instagram.com/johndoe`
   - ✅ Valid: `instagram.com/johndoe`
   - ❌ Invalid: `johndoe` or `instagram.com`
3. **Email**: Enter your email (e.g., `john@example.com`)
4. Click "Continue"
5. You'll receive an email OTP screen
6. Enter any 6-digit OTP (e.g., `123456`)

#### Step 4: Select Categories
1. Choose at least one content category
2. You can select multiple categories
3. Selected categories will highlight in blue
4. Click "Continue" when done

#### Step 5: Accept Terms & Conditions
1. A modal will appear with Terms & Conditions
2. Scroll through the terms (optional)
3. Check the "I have read and agree" checkbox
4. Click "Accept & Continue"

#### Step 6: Success!
- You'll see success messages with your unique Creator ID
- Format: `CRT-YYYYMMDD-XXXXX` (e.g., `CRT-20251009-12345`)
- You'll be redirected to the Creator Dashboard
- A pending verification banner will appear at the top

---

## Testing Admin Verification

### Step 1: Login as Admin
1. Go to: `http://localhost:5173/admin/login`
2. Use admin credentials:
   - Phone ending in `3333` (e.g., `9876543333`)
   - OTP: any 4 digits (e.g., `1234`)

### Step 2: Navigate to Creator Verification
1. From admin dashboard, go to:
   - Super Admin → Creator Verification
   - Or directly: `http://localhost:5173/admin/super-admin/creator-verification`

### Step 3: Review Creators
1. You'll see statistics at the top:
   - Total Creators
   - Pending Review
   - Verified
   - Rejected

2. Use search bar to find specific creators
3. Use filter buttons to filter by status

### Step 4: Verify a Creator
1. Click "Review" button on any pending creator
2. Review all information:
   - Creator ID
   - Name & Contact
   - Instagram link (click to verify)
   - Categories
   - Terms acceptance
3. Add optional verification notes
4. Click either:
   - **Verify** (green button) - Approve the creator
   - **Reject** (red button) - Reject the creator
   - **Close** - Exit without action

### Step 5: Check Status Update
1. After verification, the creator's status updates
2. Status badges change color:
   - 🟡 Yellow: Pending
   - 🟢 Green: Verified
   - 🔴 Red: Rejected

---

## Testing Different Verification States

### Test Scenario 1: Pending Creator
1. Sign up as a new creator
2. Complete all steps
3. Login to dashboard
4. You should see:
   - Yellow "Verification Pending" banner
   - Your unique Creator ID
   - "24-72 hours" message
   - Restricted features notice

### Test Scenario 2: Verified Creator
1. Login as admin
2. Verify a pending creator
3. Logout from admin
4. Login as the verified creator
5. You should see:
   - Green "Account Verified" banner
   - Checkmark icon
   - Full access to features

### Test Scenario 3: Rejected Creator
1. Login as admin
2. Reject a pending creator
3. Logout from admin
4. Login as the rejected creator
5. You should see:
   - Red "Verification Failed" banner
   - Message to contact support
   - Restricted access

---

## Demo Data Examples

### Sample Creator Data
```
Name: Sarah Johnson
Phone: 9876541111
Email: sarah.johnson@example.com
Instagram: https://instagram.com/sarahjohnson
Categories: Fashion, Beauty, Lifestyle
```

```
Name: Alex Chen
Phone: 9876541112
Email: alex.chen@example.com
Instagram: instagram.com/alexchen
Categories: Technology, Gaming, Entertainment
```

```
Name: Maria Garcia
Phone: 9876541113
Email: maria.garcia@example.com
Instagram: https://instagram.com/mariagarcia
Categories: Food, Travel, Lifestyle
```

### Sample Admin Login
```
Phone: 9876543333
OTP: 1234 (any 4 digits work in demo)
```

---

## Key Features to Demonstrate

### 1. Progressive Stepper
- Watch the step indicator at the top (1 → 2 → 3)
- Each step highlights when active

### 2. Real-time Validation
- Try entering invalid phone numbers
- Try invalid Instagram links
- See instant error messages

### 3. OTP Countdown
- After sending OTP, watch the 30-second countdown
- "Resend OTP" button enables after countdown

### 4. Category Multi-select
- Click categories to toggle selection
- See visual feedback (blue highlight)
- Try clicking "Continue" without selecting (error message)

### 5. Terms Modal
- Scrollable content
- Accept button disabled until checkbox is checked
- Cancel to go back

### 6. Unique ID Generation
- Each signup generates a unique ID
- Format includes date for easy tracking
- ID displayed in success message and dashboard

### 7. Admin Search & Filter
- Search by name, email, or ID
- Filter by verification status
- Real-time results update

### 8. Verification Modal
- Full creator profile view
- Clickable Instagram link
- Approve/Reject actions
- Status update confirmation

---

## API Integration Points (Future)

When connecting to real backend, replace these mock functions:

### 1. Send Phone OTP
```typescript
// Current: Simulated delay
await new Promise(resolve => setTimeout(resolve, 1000));

// Replace with:
await api.post('/auth/send-phone-otp', { phone });
```

### 2. Verify Phone OTP
```typescript
// Current: Accepts any OTP
await new Promise(resolve => setTimeout(resolve, 1000));

// Replace with:
await api.post('/auth/verify-phone-otp', { phone, otp });
```

### 3. Send Email OTP
```typescript
// Replace with:
await api.post('/auth/send-email-otp', { email });
```

### 4. Verify Email OTP
```typescript
// Replace with:
await api.post('/auth/verify-email-otp', { email, otp });
```

### 5. Register Creator
```typescript
// Replace with:
await api.post('/creators/register', creatorData);
```

### 6. Get Creators List (Admin)
```typescript
// Replace with:
const creators = await api.get('/admin/creators');
```

### 7. Verify Creator (Admin)
```typescript
// Replace with:
await api.patch(`/admin/creators/${creatorId}/verify`, { status });
```

---

## Troubleshooting Demo Issues

### Issue: Can't proceed from Step 1
- **Check**: Did you enter 10 digits?
- **Check**: Did you enter the OTP after clicking Continue?
- **Solution**: Try phone number `9876541111` and OTP `1234`

### Issue: Instagram validation failing
- **Check**: URL includes "instagram.com"
- **Check**: URL has username after instagram.com/
- **Solution**: Use `instagram.com/username` or `https://instagram.com/username`

### Issue: Can't select categories
- **Check**: Are you clicking on the category buttons?
- **Solution**: Click multiple times to toggle selection

### Issue: Terms button disabled
- **Check**: Did you check the acceptance checkbox?
- **Solution**: Scroll down and check the box

### Issue: Not seeing verification banner
- **Check**: Did you complete signup?
- **Check**: Are you logged in?
- **Solution**: Refresh page or logout/login again

### Issue: Admin panel not showing creators
- **Check**: Are you logged in as admin? (phone ending in 3333)
- **Check**: Did you navigate to super-admin section?
- **Solution**: Go to `/admin/super-admin/creator-verification`

---

## Performance Testing

### What to Test:
1. **Form validation speed**: Should be instant
2. **OTP countdown**: Should count down smoothly (30s)
3. **Page transitions**: Should be smooth with animations
4. **Modal opening**: Should have fade-in animation
5. **Status updates**: Should reflect immediately

### Expected Response Times (Demo):
- Phone OTP send: ~1 second
- Phone OTP verify: ~1 second
- Email OTP send: ~1 second
- Email OTP verify: ~1 second
- Account creation: ~1 second
- Verification action: ~1 second

---

## Screenshots Checklist

Capture these screens for documentation:
- [ ] Step 1: Phone number input
- [ ] Step 1: OTP verification screen
- [ ] Step 2: Profile information form
- [ ] Step 2: Email OTP verification
- [ ] Step 3: Category selection
- [ ] Terms & Conditions modal
- [ ] Success message with Creator ID
- [ ] Creator Dashboard (pending status)
- [ ] Creator Dashboard (verified status)
- [ ] Admin verification list
- [ ] Admin review modal
- [ ] Statistics dashboard

---

## Next Steps After Demo

1. **Backend Integration**
   - Set up API endpoints
   - Implement real OTP service
   - Connect database

2. **Email Service**
   - Configure SendGrid/Mailgun
   - Create email templates
   - Set up notification system

3. **SMS Service**
   - Integrate Twilio/similar
   - Configure OTP messages
   - Set up rate limiting

4. **Instagram Validation**
   - Instagram Graph API integration
   - Verify account exists
   - Fetch basic metrics

5. **Production Deployment**
   - Environment variables
   - Security hardening
   - Performance optimization

---

## Questions & Feedback

After testing the demo, consider:
- Is the flow intuitive?
- Are error messages clear?
- Is the verification process smooth?
- What additional features would help?
- Any UI/UX improvements needed?

---

Enjoy testing the Creator Signup Flow! 🚀

