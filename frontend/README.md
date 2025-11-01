# RAG Pipeline - Frontend

React + Vite frontend with Supabase authentication for the Enterprise RAG Pipeline.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Supabase account and project (see setup below)
- Backend server running (see `../backend/`)

### Installation

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env and add your Supabase credentials
# See SUPABASE_SETUP_GUIDE.md for detailed setup
```

### Development

```bash
# Start dev server
npm run dev

# In another terminal, start the backend
cd ../backend
uvicorn app.main:app --reload
```

Visit `http://localhost:5173` to see the app.

## 📚 Documentation

- **[CLAUDE.md](./CLAUDE.md)** - Quick reference for Claude Code (architecture, commands, patterns)
- **[FRONTEND_DOCS.md](./FRONTEND_DOCS.md)** - Comprehensive technical documentation
- **[SUPABASE_SETUP_GUIDE.md](./SUPABASE_SETUP_GUIDE.md)** - Step-by-step Supabase setup

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🏗️ Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Supabase** - Authentication and database
- **FastAPI Backend** - RAG pipeline API

## 🔐 Authentication

Uses Supabase authentication with email/password. The app has two main views:

- **Landing Page** - Public (Login/Signup)
- **Dashboard** - Protected (requires authentication)

See `FRONTEND_DOCS.md` for detailed authentication flow.

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
├── contexts/       # React Context providers (Auth)
├── pages/          # Page-level components
├── lib/            # External service clients (Supabase)
└── utils/          # Utility functions
```

## 🔧 Environment Variables

Required in `.env`:

```env
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

**Important:** Restart dev server after changing `.env`

## 🚨 Troubleshooting

### "Missing Supabase environment variables"
- Ensure `.env` exists and has correct values
- Check variable names have `VITE_` prefix
- Restart dev server

### CORS errors on file upload
- Backend must be running on port 8000
- Backend has CORS middleware enabled

### Authentication not working
- Verify Supabase credentials in `.env`
- Check Supabase dashboard for user creation
- Disable email confirmation in Supabase settings (dev mode)

See `FRONTEND_DOCS.md` for more troubleshooting.

## 🤝 Contributing

This frontend is maintained by Claude Code. When making changes:

1. Always update `FRONTEND_DOCS.md`
2. Update `CLAUDE.md` only for architectural changes
3. Follow existing code patterns and comment standards
4. Test authentication and file upload flows

## 📝 License

Part of Enterprise RAG Agent project.
