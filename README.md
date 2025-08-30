# ClarifyMe - AI Learning Companion

ClarifyMe is a comprehensive SaaS platform that helps users simplify complex topics, generate quizzes, track learning progress, and discover curated educational resources through AI-powered assistance.

## 🌟 Features

### Core Learning Features
- **AI Topic Clarification**: Break down complex subjects into digestible explanations
- **Smart Quiz Generation**: Test understanding with personalized quizzes
- **Learning Journal**: Track progress and revisit clarified topics
- **Resource Recommendations**: Discover curated books, courses, and articles

### Premium Features (Pro Plan)
- **Unlimited Clarifications**: No monthly limits on AI assistance
- **Advanced Analytics**: Detailed learning progress and insights
- **Journal Export**: Download learning history as PDF
- **Premium Resources**: Access to exclusive courses and materials
- **Priority Support**: Fast-track customer service

### Monetization
- **Freemium Model**: Free tier with basic features, Pro upgrade for advanced functionality
- **Subscription Billing**: Secure payments via IntaSend API
- **Affiliate Revenue**: Curated resource recommendations with affiliate links

## 🚀 Tech Stack

- **Frontend**: Next.js 15+ with App Router, React 18, Tailwind CSS
- **UI Components**: Shadcn/UI with Radix primitives
- **Authentication**: NextAuth.js with Google OAuth
- **Database**: Supabase (PostgreSQL) with Row Level Security
- **AI Integration**: OpenAI GPT or HuggingFace models
- **Payments**: IntaSend API for subscriptions and billing
- **Animations**: Framer Motion for smooth interactions
- **Deployment**: Vercel with automatic CI/CD

## 📱 User Roles & Access Control

### STUDENT (Free)
- 5 clarifications per month
- Basic quiz features
- Learning progress tracking
- Community resources access
- Mobile app usage

### PRO ($9/month)
- Unlimited clarifications
- Advanced quiz analytics
- Full journal export capabilities
- Premium resource access
- Priority customer support
- API access for integrations

## 🔧 Setup Instructions

### 1. Environment Variables
Copy `.env.local.example` to `.env.local` and configure:

```bash
# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Supabase Database
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# AI Services
OPENAI_API_KEY=your-openai-key
# OR
HUGGINGFACE_API_KEY=your-huggingface-key

# IntaSend Payments
INTASEND_PUBLIC_KEY=your-intasend-public-key
INTASEND_SECRET_KEY=your-intasend-secret-key
```

### 2. Database Setup
Click the "Connect to Supabase" button in the top right to set up your database, then run:

```bash
# The database schema will be automatically created
npm run dev
```

### 3. Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

### 4. IntaSend Payment Setup
1. Sign up at [IntaSend](https://intasend.com/)
2. Get your API keys from the dashboard
3. Configure webhook endpoint: `your-domain.com/api/billing/webhook`

### 5. AI Service Setup
Choose one of the following:

#### Option A: OpenAI
1. Get API key from [OpenAI Platform](https://platform.openai.com/)
2. Add to environment variables

#### Option B: HuggingFace
1. Get API token from [HuggingFace](https://huggingface.co/)
2. Add to environment variables

## 🎨 Design System

### Color Palette
- **Primary**: Deep Blue (#1E3A8A) - Trust and professionalism
- **Accent**: Soft Yellow (#FBBF24) - Energy and optimism
- **Background**: Light Gray (#F9FAFB) - Clean and minimal
- **Success**: Green (#10B981) - Achievement and progress
- **Warning**: Orange (#F97316) - Attention and caution
- **Error**: Red (#DC2626) - Critical alerts

### Typography
- **Headings**: Poppins (600, 700 weights)
- **Body Text**: Inter (400, 500 weights)
- **UI Elements**: System font stack for performance

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 📊 Database Schema

### Users Table
```sql
- id (uuid, primary key)
- email (text, unique)
- name (text)
- image_url (text)
- role (enum: STUDENT, PRO)
- subscription_status (enum: active, canceled, expired)
- created_at (timestamp)
- updated_at (timestamp)
```

### Journal Entries Table
```sql
- id (uuid, primary key)
- user_id (uuid, foreign key)
- topic (text)
- confusion (text)
- summary (text)
- key_points (jsonb)
- quiz_data (jsonb)
- difficulty (enum: beginner, intermediate, advanced)
- created_at (timestamp)
```

### User Progress Table
```sql
- id (uuid, primary key)
- user_id (uuid, foreign key)
- total_clarifications (integer)
- total_quizzes (integer)
- average_score (decimal)
- streak_days (integer)
- last_activity (timestamp)
```

## 🔒 Security Features

- **Row Level Security (RLS)** on all tables
- **JWT-based authentication** with secure sessions
- **API rate limiting** for free tier users
- **Input validation** and sanitization
- **CORS protection** for API endpoints
- **Webhook signature verification** for payment events

## 📈 Analytics & Monitoring

- User engagement tracking
- Feature usage analytics
- Payment conversion metrics
- Learning progress insights
- Performance monitoring

## 🌐 Deployment

The platform is configured for seamless deployment on Vercel:

```bash
# Deploy to Vercel
npm run build
# Automatic deployment via Vercel Git integration
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is proprietary software. All rights reserved.

## 🆘 Support

- **Student Plan**: Community support via GitHub issues
- **Pro Plan**: Priority email support within 24 hours
- **Documentation**: Comprehensive guides and tutorials
- **API Reference**: Complete endpoint documentation

---

**Built with ❤️ for learners who want to understand complex topics without the confusion.**