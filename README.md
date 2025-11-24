# AI-Powered Knowledge Hub 🧠

A production-ready full-stack application for managing articles with AI-powered summarization. Built with modern technologies and containerized for seamless deployment.

[![Docker](https://img.shields.io/badge/Docker-Ready-blue)](https://www.docker.com/)
[![Node.js](https://img.shields.io/badge/Node.js-18-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7-green)](https://www.mongodb.com/)

> **🚀 New here? Start with [START_HERE.md](START_HERE.md) for a guided introduction!**

## ✨ Features

### Core Functionality
- 🔐 **JWT Authentication** - Secure user registration and login
- 👥 **Role-Based Access Control** - Admin and user roles with different permissions
- 📝 **Article Management** - Full CRUD operations with ownership validation
- 🤖 **AI Summarization** - Auto-generate summaries using OpenAI or Gemini
- 🔍 **Search & Filter** - Full-text search and tag-based filtering
- 📄 **Pagination** - Efficient article browsing
- 🎨 **Modern UI** - Responsive React interface with role-aware components

### Technical Features
- 🐳 **Dockerized** - Complete multi-container setup
- 🔄 **Swappable LLM Providers** - Easy switching between OpenAI, Gemini, or mock
- 🛡️ **Rate Limiting** - Prevent API abuse
- 🔒 **Security** - Password hashing, JWT tokens, CORS, input validation
- 📊 **Admin Dashboard** - User management and system overview

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Docker Desktop installed and running
- OpenAI or Gemini API key (or use mock mode)

### Setup
```bash
# 1. Clone the repository
git clone <your-repo-url>
cd knowledge-hub

# 2. Configure environment
cp .env.example .env
# Edit .env and add your API key

# 3. Start the application
docker-compose up --build

# 4. Open in browser
# Frontend: http://localhost:5173
# Backend: http://localhost:5000
```

That's it! 🎉 See [QUICK_START.md](QUICK_START.md) for detailed instructions.

## 📦 Tech Stack

### Backend
- **Runtime**: Node.js 18
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **AI Integration**: OpenAI GPT-3.5 / Google Gemini Pro
- **Security**: bcryptjs, CORS, express-rate-limit

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **State Management**: Context API

### DevOps
- **Containerization**: Docker & Docker Compose
- **Services**: Backend, Frontend, MongoDB
- **Networking**: Bridge network
- **Persistence**: Docker volumes

## 📖 Documentation

| Document | Description |
|----------|-------------|
| [QUICK_START.md](QUICK_START.md) | Get running in 5 minutes |
| [SETUP.md](SETUP.md) | Detailed setup instructions |
| [API_DOCUMENTATION.md](API_DOCUMENTATION.md) | Complete API reference |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System architecture and design |
| [FEATURES.md](FEATURES.md) | Feature documentation |
| [TESTING.md](TESTING.md) | Testing guide and checklist |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Production deployment guide |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Common issues and solutions |

## 🏗️ Architecture

```
┌─────────────────┐
│   Frontend      │
│   React + Vite  │
│   Port: 5173    │
└────────┬────────┘
         │ REST API
         │
┌────────▼────────┐
│   Backend       │
│   Express.js    │
│   Port: 5000    │
└────┬───────┬────┘
     │       │
     │       └──────────┐
     │                  │
┌────▼────────┐   ┌────▼──────────┐
│  MongoDB    │   │  LLM Service  │
│  Port:27017 │   │  OpenAI/      │
└─────────────┘   │  Gemini       │
                  └───────────────┘
```

### Project Structure
```
knowledge-hub/
├── backend/              # Express API server
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── middleware/  # Auth & validation
│   │   ├── models/      # Mongoose schemas
│   │   ├── routes/      # API endpoints
│   │   ├── services/    # Business logic (LLM)
│   │   └── server.js    # Entry point
│   └── Dockerfile
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # Global state
│   │   ├── pages/       # Route pages
│   │   ├── services/    # API client
│   │   └── App.jsx
│   └── Dockerfile
└── docker-compose.yml   # Multi-container orchestration
```

## 🔑 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://mongodb:27017/knowledge-hub

# Authentication
JWT_SECRET=your-super-secret-jwt-key

# LLM Provider (choose one: openai, gemini, or mock)
LLM_PROVIDER=openai

# API Keys (based on provider)
OPENAI_API_KEY=sk-your-openai-key-here
# OR
GEMINI_API_KEY=your-gemini-key-here

# Server
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### LLM Provider Setup

**OpenAI:**
1. Get API key from https://platform.openai.com/api-keys
2. Set `LLM_PROVIDER=openai`
3. Add `OPENAI_API_KEY=sk-...`

**Google Gemini:**
1. Get API key from https://makersuite.google.com/app/apikey
2. Set `LLM_PROVIDER=gemini`
3. Add `GEMINI_API_KEY=...`

**Mock (Testing):**
1. Set `LLM_PROVIDER=mock`
2. No API key needed

## 📚 API Endpoints

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete API reference.

### Quick Reference

**Authentication**
```
POST /auth/register    - Register new user
POST /auth/login       - Login and receive JWT
```

**Articles**
```
POST   /articles              - Create article
GET    /articles              - List articles (paginated, searchable)
GET    /articles/:id          - Get single article
PUT    /articles/:id          - Update article (owner/admin)
DELETE /articles/:id          - Delete article (admin only)
POST   /articles/:id/summarize - Generate AI summary
```

**Admin**
```
GET /admin/users       - List all users (admin only)
```

## 🧪 Testing

### Manual Testing
```bash
# Register a user
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123"}'

# Create an article
curl -X POST http://localhost:5000/articles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Test Article","content":"Content here","tags":["test"]}'
```

See [TESTING.md](TESTING.md) for comprehensive testing guide.

## 🚀 Deployment

### Docker Compose (Recommended)
```bash
docker-compose up -d
```

### Cloud Platforms
- AWS EC2 with Docker
- DigitalOcean Droplet
- Heroku + Vercel
- Railway.app

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## 🛠️ Development

### Local Development (Without Docker)

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Useful Commands

```bash
# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Stop services
docker-compose down

# Clean restart
docker-compose down -v
docker-compose up --build
```

## 🐛 Troubleshooting

Having issues? Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for solutions to common problems.

**Quick fixes:**
- Port in use: Change ports in `docker-compose.yml`
- MongoDB connection: Ensure MongoDB container is running
- LLM errors: Check API key and provider configuration
- Frontend can't connect: Verify `VITE_API_URL` setting

## 📊 Project Statistics

- **Lines of Code**: 2,500+
- **API Endpoints**: 9
- **React Components**: 8
- **Docker Services**: 3
- **Documentation Pages**: 10
- **Setup Time**: ~5 minutes

## 🤝 Contributing

This is a coding challenge submission. For production use:
1. Add comprehensive tests (Jest, Cypress)
2. Implement CI/CD pipeline
3. Add monitoring and logging
4. Enhance security measures
5. Optimize performance

## 📄 License

MIT License - feel free to use this project for learning and development.

## 🙏 Acknowledgments

Built with:
- [Express.js](https://expressjs.com/)
- [React](https://reactjs.org/)
- [MongoDB](https://www.mongodb.com/)
- [OpenAI](https://openai.com/)
- [Google Gemini](https://ai.google.dev/)
- [Docker](https://www.docker.com/)

---

**Made with ❤️ for the AI-Powered Knowledge Hub Coding Challenge**
