<div align="center">

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?style=for-the-badge&logo=.net&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

A modern, feature-rich note-taking application inspired by Google Keep, built as a full-stack solution with drag-and-drop functionality, categories, and archive management.

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [API Documentation](#-api-documentation)

</div>

---

## 🎯 Project Overview

This project was developed as part of a technical challenge from **Ensolvers**, completed in **less than 3 days** to demonstrate proficiency in full-stack development and the ability to deliver quality software under tight deadlines. The challenge focused on building a complete note-taking application with both frontend and backend implementations, emphasizing clean architecture, modern UI/UX, and proper API design.

### Challenge Requirements
- ✅ **Phase 1**: Note CRUD operations with archive functionality
- ✅ **Phase 2**: Category management and filtering system
- ✅ Single Page Application (SPA) architecture
- ✅ RESTful API with proper layer separation
- ✅ Persistent storage using relational/document database with ORM
- ✅ Git best practices and proper documentation

---

## ✨ Features

### Core Functionality
- 📄 **Note Management**: Create, edit, delete, and archive notes with ease
- 🏷️ **Category System**: Organize notes with multiple categories per note
- 🔍 **Smart Filtering**: Filter notes by category and search by title/content
- 📦 **Archive System**: Separate view for archived notes to keep your workspace clean
- 🎨 **Visual Interface**: Google Keep-inspired design with vibrant colors

### Advanced Features
- 🎯 **Drag & Drop**: Reorder notes intuitively with smooth animations
- ⚡ **Real-time Updates**: Instant UI updates with optimistic rendering
- 📱 **Responsive Design**: Fully functional across desktop, tablet, and mobile devices
- 🌈 **Color-coded Categories**: Visual distinction for better organization
- 💾 **Auto-save**: Changes are persisted immediately to the database

---

## 🛠️ Tech Stack

### Frontend
```
├── React 18.3.1          → UI framework
├── TypeScript            → Type safety and better DX
├── Vite                  → Lightning-fast build tool
├── Tailwind CSS          → Utility-first styling
├── @dnd-kit              → Drag and drop functionality
├── @tanstack/react-query → Server state management
├── Axios                 → HTTP client
└── Lucide React          → Beautiful icons
```

### Backend
```
├── .NET 8.0              → High-performance web framework
├── ASP.NET Core          → RESTful API implementation
├── MongoDB               → NoSQL document database
├── MongoDB.Driver        → Official MongoDB .NET driver
└── Swagger/OpenAPI       → API documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js**: v18.17 or higher
- **npm**: v9.0 or higher
- **.NET SDK**: v8.0 or higher
- **MongoDB**: v7.0 or higher (running on `mongodb://localhost:27017`)

### Installation & Setup

#### 1️⃣ Clone the Repository
```bash
git clone <repository-url>
cd ManosVignolo-704a2d
```

#### 2️⃣ Backend Setup
```bash
cd backend

# Restore dependencies
dotnet restore

# Update database connection (if needed)
# Edit appsettings.json to configure MongoDB connection

# Run the API
dotnet run
```

The backend API will start on:
- HTTP: `http://localhost:5265`
- HTTPS: `https://localhost:7086`

#### 3️⃣ Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at: `http://localhost:8080`

### 🎬 One-Command Setup (Linux/macOS)

Create a `start.sh` script in the root directory:

```bash
#!/bin/bash

# Start MongoDB (if not running)
mongod --dbpath ./data/db &

# Start Backend
cd backend
dotnet run &

# Start Frontend
cd ../frontend
npm install
npm run dev
```

Make it executable and run:
```bash
chmod +x start.sh
./start.sh
```

---

## 📁 Project Structure

```
ManosVignolo-704a2d/
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── NoteCard.tsx
│   │   │   ├── NoteModal.tsx
│   │   │   └── CategoryManager.tsx
│   │   ├── pages/            # Page components
│   │   │   └── Index.tsx
│   │   ├── services/         # API integration layer
│   │   │   └── api.ts
│   │   ├── types/            # TypeScript definitions
│   │   │   └── note.ts
│   │   └── index.css         # Global styles & design system
│   ├── package.json
│   └── vite.config.ts
│
└── backend/
    ├── Controllers/          # API endpoints
    ├── Services/             # Business logic layer
    ├── Repositories/         # Data access layer
    ├── Models/               # Domain models
    ├── Configuration/        # App configuration
    ├── Program.cs            # Application entry point
    └── appsettings.json      # Configuration file
```

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5265/api
```

### Notes Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/Notes` | Retrieve all notes |
| `GET` | `/Notes/{id}` | Get a specific note |
| `POST` | `/Notes` | Create a new note |
| `PUT` | `/Notes/{id}` | Update an existing note |
| `DELETE` | `/Notes/{id}` | Delete a note |
| `PATCH` | `/Notes/{id}/archive` | Toggle archive status |
| `POST` | `/Notes/{id}/categories/{categoryId}` | Add category to note |
| `DELETE` | `/Notes/{id}/categories/{categoryId}` | Remove category from note |

### Categories Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/Categories` | Retrieve all categories |
| `POST` | `/Categories` | Create a new category |
| `DELETE` | `/Categories/{id}` | Delete a category |

### Example Note Object
```json
{
  "id": "6916a8ddd02b063a1d63b11b",
  "title": "Project Meeting",
  "content": "Discuss timeline and deliverables for the new project.",
  "archived": false,
  "categories": [
    {
      "id": "6916a8ddd02b063a1d63b116",
      "name": "Work",
      "description": null,
      "isActive": true
    }
  ],
  "userId": null,
  "createdAt": "2025-11-14T03:58:21.808Z",
  "updatedAt": "2025-11-14T03:58:21.808Z"
}
```

### Swagger Documentation
When running in development mode, visit: `http://localhost:5265` to access interactive API documentation.

---

## 🎨 Design System

The application follows a cohesive design system inspired by Google Keep:

- **Color Palette**: Warm pastels with vibrant accents
- **Typography**: System font stack for optimal readability
- **Spacing**: Consistent 8px grid system
- **Animations**: Smooth transitions for all interactions
- **Components**: Fully customized Shadcn UI components

All colors use HSL format and are defined as CSS custom properties in `index.css` for easy theming.

---

## 🏗️ Architecture Highlights

### Frontend Architecture
- **Component-based**: Modular, reusable React components
- **State Management**: React Query for server state, React hooks for local state
- **Type Safety**: Full TypeScript coverage with strict mode
- **Error Handling**: Comprehensive error boundaries and user feedback
- **Performance**: Lazy loading, memoization, and optimized renders

### Backend Architecture
- **Layered Design**: Controllers → Services → Repositories
- **Dependency Injection**: Built-in ASP.NET Core DI container
- **Repository Pattern**: Abstraction over data access
- **DTOs**: Separate data transfer objects for API contracts
- **CORS**: Configured for frontend development

---

## 🧪 Development

### Running Tests
```bash
# Frontend
cd frontend
npm run test

# Backend
cd backend
dotnet test
```

### Building for Production
```bash
# Frontend
cd frontend
npm run build

# Backend
cd backend
dotnet publish -c Release
```

---

## 🙏 Acknowledgments

I would like to express my sincere gratitude to **Ensolvers** for providing this challenging opportunity. Completing this full-stack implementation in less than 3 days has been an incredibly rewarding experience that pushed me to demonstrate my technical skills, problem-solving abilities, and capacity to deliver quality software under pressure.

This challenge has reinforced my passion for building elegant solutions to complex problems and my commitment to continuous learning and improvement as a full-stack developer.

---

## 📝 License

This project was developed as part of a technical assessment. All rights reserved.

---

## 👤 Author

**Ianis A. Manos Vignolo**

- Completed as part of the Ensolvers technical challenge
- Built with ❤️ and 🧉 in 72 hours

---

<div align="center">

**⭐ If you found this project interesting, consider leaving a star!**

Made with passion and dedication to demonstrate full-stack proficiency

</div>
