# Resume Generator App - Copilot Instructions

This is a Resume Generator web application built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Project Overview
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **PDF Export**: @react-pdf/renderer
- **PDF Import**: pdf-parse (optional)
- **File Operations**: Browser File API

## Key Features
- Resume data entry via forms
- Live preview of resume
- JSON backup/restore functionality
- PDF export capability
- Optional PDF import with text extraction

## Resume Data Model
The resume includes:
- Personal info (name, email, phone, summary)
- Work experience (company, role, period, description)
- Education (institution, degree, year)
- Skills (list of strings)
- Projects (title, description, link - optional)

## Development Status
✅ Project successfully created and configured
✅ All dependencies installed
✅ All components implemented
✅ Build process working
✅ Development server running on http://localhost:3001
✅ Documentation complete

## How to Run
```bash
npm run dev    # Start development server
npm run build  # Build for production
```

## Project Structure
```
src/
├── app/              # Next.js App Router pages
├── components/       # React components
├── store/           # Zustand state management
└── types/           # TypeScript interfaces
```