# 🔐 LoginForm - Modern Authentication System

A production-ready login application showcasing enterprise-level React development with TypeScript, internationalization, and modern UX patterns.

## ✨ Key Features

- **🔐 Secure Authentication**: JWT-based login, route protection, session persistence
- **🌍 Multi-language Support**: English, Persian (Farsi), Arabic with RTL/LTR switching
- **🎨 Modern UX**: Responsive design, real-time validation, error modals
- **⚡ Optimized Performance**: Lazy loading, TypeScript strict mode, code splitting
- **🛡️ Production Ready**: ESLint, error handling, clean architecture

## 🚀 Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS** + **React Router** + **React Hook Form**
- **Zod validation** + **i18next** + **Context API**

## 🛠️ Quick Start

```bash
npm install
npm run dev


## 📁 Project Structure

src/
├── auth/          # Auth logic, components, validation
├── pages/         # Protected Dashboard page
├── shared/        # Reusable components like loading spinners, modals
└── locales/       # Translation files (en.json, fa.json, ar.json)

## 💼 Why This Project Stands Out

This demonstrates **enterprise-level frontend development**:

- **Clean, maintainable codebase**
- **Production-ready authentication**
- **Internationalized user experience**
- **Optimized performance with modern React patterns**
- **Full TypeScript coverage**

## 🎨 UX & Features

- **Responsive Design**: Tailwind CSS mobile-first design
- **Language Switching**: Language preferences saved in localStorage
- **Error Handling**: Helpful error modals with translations
- **Real-time Validation**: Zod validation schema for form inputs

## 🎯 Usage

- **Unauthenticated users** are redirected to `/login`.
- **Authenticated users** can access `/dashboard`.
- **Logout** clears session and redirects to the login page.
```
