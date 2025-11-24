# 🔒 Password Strength Checker

A beautiful and interactive password strength analyzer built with Node.js and React. Check your password security in real-time and see how long it would take to crack!

## ✨ Features

- **Real-time Analysis**: Get instant feedback as you type
- **Strength Scoring**: 6-point strength rating system
- **Crack Time Estimation**: See how long it would take to crack your password under different attack scenarios
- **Detailed Feedback**: Get specific recommendations to improve your password
- **Beautiful UI**: Modern, gradient-based design with smooth animations
- **Security Metrics**: View entropy, character variety, and length statistics

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install all dependencies:
```bash
npm run install-all
```

2. Start the development servers:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend app on `http://localhost:3000`

### Manual Setup

If you prefer to set up separately:

**Backend:**
```bash
npm install
npm run server
```

**Frontend:**
```bash
cd client
npm install
npm run dev
```

## 🛠️ Tech Stack

- **Backend**: Node.js, Express
- **Frontend**: React, Vite
- **Styling**: CSS3 with modern gradients and animations

## 📊 How It Works

The password analyzer evaluates:

1. **Length**: Longer passwords are generally stronger
2. **Character Variety**: Mix of uppercase, lowercase, numbers, and symbols
3. **Entropy**: Measures randomness and unpredictability
4. **Common Patterns**: Detects sequential characters, repeated patterns, and common passwords

Crack time is estimated based on:
- Online attacks (rate-limited)
- Offline attacks (slow and fast hashing)
- Botnet attacks
- Supercomputer attacks

## 🎨 Features

- Real-time password analysis
- Visual strength indicator
- Multiple attack scenario estimates
- Detailed security recommendations
- Responsive design
- Smooth animations and transitions

## 📝 License

MIT

