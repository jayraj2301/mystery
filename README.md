# 🔮 Mystery - Anonymous Social Messaging Platform

> **Send anonymous messages, share secrets, and connect without revealing your identity**

[![Next.js](https://img.shields.io/badge/Next.js-15.1.7-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![AI Powered](https://img.shields.io/badge/AI_Powered-OpenRouter-10B981?style=for-the-badge&logo=openai)](https://openrouter.ai/)

## ✨ Features

### 🌟 Core Functionality
- **Anonymous Messaging**: Send messages without revealing your identity
- **Public Profile Links**: Share your unique profile URL with friends
- **Message Management**: Accept, reject, and organize incoming messages
- **Real-time Updates**: Instant message delivery and status updates

### 🤖 AI-Powered Features
- **Smart Message Suggestions**: AI-generated conversation starters using OpenRouter
- **Contextual Prompts**: Engaging questions tailored for social interaction
- **Multiple AI Models**: Support for Mistral, Llama, and other open-source models
- **Fallback System**: Graceful degradation when AI services are unavailable

### 🔐 Security & Authentication
- **NextAuth.js Integration**: Secure authentication with multiple providers
- **Email Verification**: Two-factor verification for account security
- **Username Uniqueness**: Ensured unique usernames across the platform
- **Message Privacy**: Anonymous message delivery system

### 🎨 Modern UI/UX
- **Responsive Design**: Works perfectly on all devices
- **Smooth Animations**: Beautiful transitions and micro-interactions
- **Accessibility**: WCAG compliant design patterns

## 🚀 Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **React Hook Form** - Form handling with validation
- **Zod** - Schema validation

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Prisma** - Database ORM
- **PostgreSQL** - Primary database
- **NextAuth.js** - Authentication framework
- **Nodemailer** - Email services

### AI & External Services
- **OpenRouter** - AI model aggregation (100 free requests/day)
- **Mistral AI** - Primary AI model for message suggestions
- **Multiple AI Models** - Llama, Phi-2, and more available

### Development Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Turbopack** - Fast development builds

## 📱 Screenshots

> *Beautiful, modern interface designed for the best user experience*

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- OpenRouter API key

### 1. Clone the Repository
```bash
git clone https://github.com/jayraj2301/mystery.git
cd mystery
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/mystery"

# Authentication
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"

# Email (for verification)
EMAIL_SERVER_HOST="smtp.gmail.com"
EMAIL_SERVER_PORT=587
EMAIL="your-email@gmail.com"
NODEMAILER_PASSWORD="your-app-password"

# AI Services
OPENROUTER_API_KEY="your-openrouter-api-key"
```

### 4. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma db push

# (Optional) Seed database
npx prisma db seed
```

### 5. Start Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your app!

## 🔧 Configuration

### AI Model Selection
You can easily switch between different AI models by modifying the `model` parameter in the API:

```typescript
// Available models:
'mistralai/mistral-7b-instruct'    // Default - Fast & reliable
'meta-llama/llama-2-7b-chat'      // Meta's open-source model
'microsoft/phi-2'                  // Microsoft's lightweight model
```

### Customizing Message Suggestions
Modify the prompt in `/api/suggest-message/route.ts` to generate different types of suggestions:

```typescript
const prompt = "Create a list of three [your-custom-prompt]...";
```

## 📚 API Endpoints

### Core APIs
- `POST /api/sign-up` - User registration
- `POST /api/send-message` - Send anonymous message
- `GET /api/get-messages` - Retrieve user messages
- `POST /api/accept-messages` - Accept/reject messages
- `DELETE /api/delete-message` - Remove messages

### AI Integration
- `GET /api/suggest-message` - AI-generated message suggestions
- `POST /api/suggest-message` - Alternative suggestion endpoint

### Utility APIs
- `GET /api/check-username-unique` - Username validation
- `POST /api/verify-code` - Email verification

## 🎯 Usage Examples

### Sending Anonymous Messages
```typescript
const response = await fetch('/api/send-message', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    content: "Your anonymous message here",
    username: "target_username"
  })
});
```

### Getting AI Suggestions
```typescript
const suggestions = await fetch('/api/suggest-message');
const messages = await suggestions.json();
// Returns: "Question 1||Question 2||Question 3"
```

## 🌟 Key Features Explained

### Anonymous Messaging System
Users can send messages to any registered user without revealing their identity. The system ensures complete privacy while maintaining message integrity.

### AI-Powered Suggestions
The platform uses advanced AI models to generate engaging conversation starters, helping users overcome writer's block and create meaningful interactions.

### Profile Management
Each user gets a unique profile URL (`/u/[username]`) that they can share with friends to receive anonymous messages.

## 🙏 Acknowledgments

- **OpenRouter** for providing access to multiple AI models
- **Next.js team** for the amazing framework
- **Tailwind CSS** for the beautiful styling system
- **Prisma** for the excellent database tooling

<div align="center">
  <p>Made with ❤️ and AI magic</p>
  <p><strong>Mystery</strong> - Where secrets find their voice</p>
</div>
