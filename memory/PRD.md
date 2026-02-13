# Arcanext - Enterprise SaaS Website PRD

## Project Overview
**Project Name:** Arcanext - Premium B2B AI Automation SaaS Website  
**Start Date:** February 13, 2025  
**Current Status:** Frontend Complete (Mock Data)

## Company Profile
- **Name:** Arcanext
- **Type:** B2B AI Automation SaaS Company
- **Services:** Lead capture automation, AI follow-ups, CRM workflows, reporting dashboards, custom integrations

## Brand Identity
- **Primary Color:** Royal Blue (#1E3A8A)
- **Secondary Color:** White
- **Accent Color:** Black
- **Typography:** Inter (Google Fonts)
- **Design Style:** Enterprise-level, Clean, Modern SaaS, Professional Corporate

## Target Audience
1. **Marketing Agencies** - Need to scale client acquisition and campaign management
2. **Real Estate Businesses** - Automate property inquiries and lead management
3. **SaaS Companies** - Streamline onboarding and customer communication
4. **Service Businesses** - Automate bookings and CRM workflows

## Website Structure (Implemented)

### 1. **Home Page** ✅
- Hero section with compelling headline and CTAs
- Services overview (5 services with animated cards)
- How It Works (3-step process)
- Industries section (4 industries)
- Case study preview (3 highlighted cases)
- Pricing preview (3 tiers)
- Final CTA section

### 2. **Services Page** ✅
- Detailed service descriptions
- 5 core services with features
- Integration partners showcase
- CTA section

### 3. **Solutions Page** ✅
- Industry-specific solutions (Marketing Agencies, Real Estate)
- Tabbed interface
- Feature breakdown for each industry
- Automated workflow diagrams
- Benefits showcase

### 4. **Case Studies Page** ✅
- 3 detailed case studies
- Problem-Solution-Results format
- Client testimonials
- Aggregate impact statistics
- Industries served showcase

### 5. **Pricing Page** ✅
- 3 pricing tiers (Starter, Growth, Scale)
- Monthly/Annual billing toggle (15% discount)
- Feature comparison
- FAQ section
- CTA for consultation

### 6. **Team Page** ✅
- Team statistics (20+ specialists, 250+ projects)
- Leadership profiles (Rishi Sawant, Ayush Singh)
- Avatar placeholders with initials
- Core values section
- Expertise areas
- Career CTA

### 7. **Header & Footer** ✅
- Sticky header with smooth scroll effect
- Multi-page navigation
- Professional footer with links and contact info

## Technical Implementation

### Frontend Stack
- **Framework:** React 19.0.0
- **Routing:** React Router DOM v7.5.1
- **Styling:** Tailwind CSS v3.4.17
- **Components:** Shadcn UI (Radix UI primitives)
- **Animations:** CSS animations, IntersectionObserver for scroll effects
- **Icons:** Lucide React

### Data Structure
- Mock data stored in `/app/frontend/src/data/mock.js`
- Includes: services, case studies, pricing, team, solutions, industries

### Key Features Implemented
✅ Smooth scrolling and animations  
✅ Fade-in, slide-up, scale-in effects  
✅ Hover interactions on all interactive elements  
✅ Responsive design (mobile, tablet, desktop)  
✅ Professional color scheme (Royal Blue #1E3A8A)  
✅ Inter font from Google Fonts  
✅ Avatar components for team members  
✅ Pricing toggle (monthly/annual)  
✅ Tab interface for solutions  
✅ Sticky header with transparency effect  
✅ Professional footer with links  

## Mock Data Summary
All data is currently static mock data for frontend demonstration:
- 5 services with features
- 3 case studies with testimonials
- 3 pricing tiers
- 2 team members
- 4 industries
- 2 solution types

## Next Phase: Backend Development

### API Endpoints to Build
1. **Contact/Lead Capture**
   - POST `/api/contact` - Submit inquiry forms
   - Store: name, email, phone, company, message

2. **Newsletter Subscription**
   - POST `/api/newsletter` - Email subscriptions

3. **Case Studies**
   - GET `/api/case-studies` - Fetch all case studies
   - GET `/api/case-studies/:id` - Fetch single case study

4. **Team Members**
   - GET `/api/team` - Fetch team profiles

5. **Analytics/Metrics**
   - GET `/api/stats` - Aggregate business metrics

### Database Schema (MongoDB)
```
collections:
  - contacts: { name, email, phone, company, message, timestamp }
  - newsletters: { email, timestamp, status }
  - case_studies: { company, industry, problem, solution, results, testimonial }
  - team_members: { name, role, bio, linkedin, avatar_url }
```

## Design Guidelines Followed
✅ No dark purple/blue or purple/pink gradients  
✅ No emoji icons - used Lucide React icons only  
✅ Inter typography for professional look  
✅ Proper color contrast for accessibility  
✅ Smooth transitions (0.3s cubic-bezier)  
✅ Hover effects on all interactive elements  
✅ No text-align: center on App container  
✅ Named exports for components, default for pages  
✅ Royal Blue as primary brand color  
✅ Clean, spacious layouts with proper padding  

## Prioritized Backlog

### P0 - Critical (Next Sprint)
- [ ] Backend API development (contact forms, newsletter)
- [ ] MongoDB integration for data storage
- [ ] Form validation and error handling
- [ ] Email notification system for inquiries

### P1 - High Priority
- [ ] Admin dashboard for managing inquiries
- [ ] Analytics tracking (Google Analytics)
- [ ] SEO optimization (meta tags, sitemap)
- [ ] Performance optimization (lazy loading, code splitting)

### P2 - Nice to Have
- [ ] Blog section
- [ ] Client testimonial carousel
- [ ] Live chat integration
- [ ] Video testimonials
- [ ] Resource library (whitepapers, case studies PDFs)

## Success Metrics
- Page load time < 3 seconds
- Mobile-responsive across all devices
- Accessibility score > 90
- Clean code with no console errors
- Smooth animations at 60fps

## Notes
- Client Portal page was excluded per user request
- Using avatar placeholders instead of real photos
- All third-party integrations are display-only (no functional APIs)
- FastAPI backend ready for integration when needed
