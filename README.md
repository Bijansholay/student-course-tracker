# Student Course Tracker

A minimal web application for students to manage their academic workload.

## Features

- **Authentication**: Secure login/register with password hashing
- **Course Management**: Add courses with code, title, credits, and priority
- **Progress Tracking**: Update completion percentage with visual progress bars
- **Dashboard**: Filterable course list with statistics
- **Priority System**: High/Medium/Low priority levels with color coding

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Run the application:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

3. Open http://localhost:3000 in your browser

## Usage

1. Register a new account or login
2. Add courses using the form (code, title, credits, priority)
3. Track progress using the sliders (0-100%)
4. Filter courses by priority or search by name
5. View overall statistics in the dashboard

## Security Features

- Password hashing with bcrypt
- Session-based authentication
- SQL injection protection with parameterized queries
- User isolation (users only see their own courses)