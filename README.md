# Certificate Generation Platform

A modern, scalable web application for generating, managing, and validating digital certificates. Built with Next.js, React, and serverless architecture.

[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://vercel.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Configuration](#configuration)
- [Development](#development)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Certificate Generation**: Create professional certificates with customizable templates using canvas rendering
- **Bulk Import**: Upload certificates via CSV for batch processing
- **Certificate Validation**: Verify certificate authenticity and details
- **Dynamic Display**: View and download generated certificates with unique IDs
- **Responsive Design**: Mobile-friendly interface built with Radix UI components
- **Database Management**: PostgreSQL-based storage via Neon for secure data persistence
- **Analytics**: Integrated Vercel Analytics for performance monitoring
- **Type-Safe**: Full TypeScript support throughout the stack

## 🛠 Tech Stack

### Frontend
- **Next.js 14**: React framework for production-grade applications
- **React**: UI library for building interactive components
- **TypeScript**: Type-safe JavaScript
- **Radix UI**: Accessible component library
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing tool

### Backend
- **Next.js API Routes**: Serverless functions for backend logic
- **Node Canvas**: Server-side canvas rendering for certificate generation
- **TypeScript**: Type-safe backend development

### Database & Infrastructure
- **Neon**: Serverless PostgreSQL database
- **Vercel**: Hosting and deployment platform
- **pnpm**: Fast, disk space-efficient package manager

### Additional Tools
- **react-hook-form**: Efficient form state management
- **Zod**: TypeScript-first schema validation
- **date-fns**: Modern date utility library
- **dom-to-image-more**: Convert DOM nodes to images
- **canvas-confetti**: Celebration animations

## 📦 Prerequisites

- Node.js 18.17 or later
- pnpm 8.0 or later
- PostgreSQL database (via Neon)
- Git

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ftlafrica/Certificate-Gen.git
   cd Certificate-Gen
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   DATABASE_URL=your_neon_database_url
   ```

4. **Initialize the database**
   ```bash
   pnpm run dev
   ```
   
   Visit `http://localhost:3000/api/init-db` to initialize the database schema.

5. **Start the development server**
   ```bash
   pnpm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
├── app/                          # Next.js app directory
│   ├── api/                      # API routes
│   │   ├── certificate/          # Certificate retrieval
│   │   ├── generate-certificate-canvas/  # Canvas-based generation
│   │   ├── upload-csv/           # Bulk certificate upload
│   │   ├── validate-certificate/ # Certificate validation
│   │   ├── db-test/              # Database connectivity test
│   │   └── init-db/              # Database initialization
│   ├── certificate/              # Certificate display page
│   ├── test-certificate/         # Testing page
│   └── layout.tsx                # Root layout
├── components/                   # React components
│   ├── certificate-form.tsx      # Certificate input form
│   ├── certificate-display.tsx   # Certificate viewer
│   ├── server-certificate.tsx    # Server-side rendering
│   ├── particle-background.tsx   # Visual effects
│   ├── theme-provider.tsx        # Theme configuration
│   └── ui/                       # Radix UI components
├── db/                           # Database
│   └── schema.sql               # Database schema
├── lib/                          # Utility functions
│   ├── neon.ts                  # Database client
│   └── utils.ts                 # Helper functions
├── types/                        # TypeScript type definitions
├── styles/                       # Global styles
└── public/                       # Static assets
```

## 🔌 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/certificate/[id]` | GET | Retrieve certificate by ID |
| `/api/generate-certificate-canvas` | POST | Generate certificate using canvas rendering |
| `/api/upload-csv` | POST | Upload and process certificates via CSV |
| `/api/validate-certificate` | POST | Validate certificate authenticity |
| `/api/init-db` | GET | Initialize database schema |
| `/api/db-test` | GET | Test database connectivity |

## ⚙️ Configuration

### Environment Variables

Required environment variables in `.env.local`:

```env
# Database
DATABASE_URL=postgresql://user:password@host/database

# Optional: Vercel Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=your_analytics_id
```

### Database Schema

The application uses PostgreSQL with a schema defined in db/schema.sql. Initialize the database by visiting `/api/init-db` in your application.

## 👨‍💻 Development

### Available Scripts

```bash
# Start development server
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm start

# Run linting
pnpm run lint
```

### Code Quality

The project uses ESLint for code quality. Some build errors are intentionally ignored during development—this can be configured in next.config.mjs.

## 📤 Deployment

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy with a single click

### Manual Deployment

```bash
# Build the application
pnpm run build

# Start the production server
pnpm start
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Support

For issues and questions, please open an issue on the [GitHub repository](https://github.com/ftlafrica/Certificate-Gen/issues).

---

**Built with ❤️ for the certificate management community**
