# Employee Management Dashboard

A modern React-based Employee Management Dashboard built with Vite, featuring authentification, CRUD operations, search & filter functionality, and print capabilities.

## 📋 Project Overview

This application provides a complete employee management system with the following features:

- **Authentication**: Mock login system with protected routes
- **Dashboard**: Summery view with total, active, and inactive employee counts
- **Employee Management**: Full CRUD operations (Create, Read, Update, Delete)
- **Search & Filter**: Search by name, filter by gender and status
- **Print Functionality**: Print employee list with optimized print styles
- **Modern UI**: Clean, responsive design with pleasant color palette

## 🛠 Tech Stack

- **React 19.2.0**: UI library
- **TypeScript**: Type safety
- **Vite 7.2.4**: Build tool and dev server
- **React Router DOM**: Client-side routting
- **localStorage**: Data persistence (no backend required)

## 📁 Folder Structure

```
src/
├── components/
│   ├── EmployeeTable.tsx    # Employee list table with actions
│   ├── EmployeeForm.tsx      # Add/Edit employee form
│   ├── SearchFilter.tsx      # Search and filter controls
│   └── ProtectedRoute.tsx    # Route protection component
├── pages/
│   ├── Login.tsx             # Login page
│   └── Dashboard.tsx         # Main dashboard page
├── hooks/
│   └── useEmployees.ts       # Custom hook for employee state management
├── utils/
│   └── storage.ts            # localStorage utilities
├── styles/
│   └── main.css              # Global styles
├── App.tsx                   # Main app component with routing
└── main.tsx                  # Application entry point
```

## 🚀 Getting Started

### Prerequisits

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd employee-managment
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Login Credentials

- **Username**: `admin`
- **Password**: `admin`

## 📝 Features

### Authentication
- Mock authentication system
- Login state persisted in localStorage
- Protected routes that redirect to login if not authenticated
- Logout functionality

### Dashboard
- Summary cards showing:
  - Total Employees
  - Active Employees
  - Inactive Employees

### Employee Managment
- **Add Employee**: Form with validation for all required fields
- **Edit Employee**: Update existing employee information
- **Delete Employee**: Delete with confirmation dialog
- **Toggle Status**: Quick toggle between Active/Inactive status

### Employee Data Model
```typescript
{
  id: string;
  fullName: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string;
  state: string;
  isActive: boolean;
  profileImage: string; // base64 encoded
}
```

### Search & Filter
- **Search**: Real-time search by employee full name
- **Gender Filter**: Filter by Male, Female, or Other
- **Status Filter**: Filter by Active or Inactive
- Filters work together and combine with search

### Print Functionality
- Print employee list with optimized print styles
- Hides navigation and action buttons when printing
- Clean, readable print layout

## 🎨 Design Decisions

1. **TypeScript**: Used for type safety and better developer experience
2. **localStorage**: Chosen for data persistence without backend requirement
3. **Base64 Images**: Profile images stored as base64 strings in localStorage
4. **Custom Hooks**: `useEmployees` hook for centralized state management
5. **CSS Variables**: Used for consistent theming and easy customization
6. **No UI Libraries**: Pure CSS for styling to keep dependencies minimal
7. **Functional Components**: All components use React hooks (useState, useEffect, useMemo)

## 🔧 Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint

## 📦 Build

To create a production build:

```bash
npm run build
```

The build output will be in the `dist` directory.

## 🧪 Testing the Application

1. **Login**: Use `admin/admin` to log in
2. **Add Employee**: Click "Add Employee" and fill in the form
3. **Edit Employee**: Click the edit icon (✏️) on any employee row
4. **Delete Employee**: Click the delete icon (🗑️) and confirm
5. **Toggle Status**: Use the toggle switch in the Status column
6. **Search**: Type in the search box to filter by name
7. **Filter**: Use dropdown filters for gender and status
8. **Print**: Click the "Print" button to print the employee list

## ⚠️ Assumptions

1. **No Backend**: All data is stored in browser localStorage
2. **Single User**: No multi-user support or user management
3. **Image Size**: Profile images limited to 2MB
4. **States**: Indian states list used for state dropdown
5. **Date Format**: Date of Birth stored as ISO string (YYYY-MM-DD)
6. **Browser Support**: Modern browsers with localStorage support

## 🚫 Constraints Followed

- ✅ No backend implementation
- ✅ No extra features beyond assignment requirements
- ✅ No UI libraries (pure CSS)
- ✅ No unused dependencies
- ✅ Clean, readable, structured code
- ✅ Functional components with hooks only

## 📄 License

This project is created for assignment purposes.

## 👤 Author

Employee Management Dashboard - Assignment Project
