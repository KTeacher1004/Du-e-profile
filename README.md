# Dulon E-Portfolio

A dynamic e-portfolio built with Next.js and Tailwind CSS, featuring CRUD operations for projects and experiences.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- 📱 Mobile-friendly interface
- ➕ Add, edit, and delete projects
- 💼 Add, edit, and delete work experiences
- 🔄 Real-time data updates
- 🚀 Ready for Vercel deployment

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This project is configured for easy deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## Usage

- Click the "+" buttons to add new projects or experiences
- Click the edit icon to modify existing entries
- Click the trash icon to delete entries
- All changes are saved in real-time

## API Endpoints

- `GET /api/projects` - Fetch all projects
- `POST /api/projects` - Create a new project
- `PUT /api/projects/[id]` - Update a project
- `DELETE /api/projects/[id]` - Delete a project
- `GET /api/experiences` - Fetch all experiences
- `POST /api/experiences` - Create a new experience
- `PUT /api/experiences/[id]` - Update an experience
- `DELETE /api/experiences/[id]` - Delete an experience

