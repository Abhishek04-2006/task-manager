# Task Manager - Quick Reference Guide

## 🚀 Quick Start

### Installation & Setup
```bash
cd task-manager
npm install
npm start
```
Application runs at: http://localhost:3000

## 📋 Features Overview

### ✅ Task Management
- **Create**: Fill form and click "Add Task"
- **Edit**: Click "Edit" button on any task
- **Delete**: Click "Delete" button (with confirmation)
- **Complete**: Click checkbox to toggle completion status

### 🏷️ Task Properties
- **Title**: Required field
- **Description**: Optional details
- **Category**: Work, Personal, Shopping, Health, Other
- **Priority**: Low, Medium, High
- **Due Date**: Optional deadline

### 🔍 Filtering Options
- **All**: Show all tasks
- **Active**: Show incomplete tasks only
- **Completed**: Show completed tasks only
- **By Category**: Filter by Work, Personal, Shopping, Health, or Other

### 📊 Sorting Options
- **Date Created**: Newest first (default)
- **Priority**: High to Low
- **Due Date**: Soonest first
- **Title**: Alphabetical (A-Z)

## 💾 Data Persistence
- All tasks automatically saved to browser's Local Storage
- Data persists across browser sessions
- No backend server required

## 🎨 UI Features
- Dark theme with gradient accents
- Smooth animations and transitions
- Responsive design (mobile, tablet, desktop)
- Real-time statistics dashboard
- Overdue task highlighting

## 📁 File Structure
```
task-manager/
├── src/
│   ├── components/
│   │   ├── TaskInput.js    # Form for adding/editing tasks
│   │   ├── TaskItem.js     # Individual task display
│   │   └── TaskList.js     # Task list container
│   ├── App.js              # Main app logic
│   ├── App.css             # All styles
│   └── index.js            # Entry point
├── public/
│   └── index.html          # HTML template
└── package.json            # Dependencies
```

## 🛠️ Key Technologies
- React 18.2.0 with Hooks (useState, useEffect)
- Local Storage API for persistence
- CSS3 with custom design system
- Responsive grid layouts

## 🚢 Deployment

### Build Production Version
```bash
npm run build
```

### Deploy to Netlify
1. Push to GitHub
2. Connect repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `build`

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

## 🎯 Component Props

### TaskInput
- `onAddTask`: Function to add new task
- `editingTask`: Task object being edited (or null)
- `onUpdateTask`: Function to update existing task
- `onCancelEdit`: Function to cancel edit mode

### TaskList
- `tasks`: Array of task objects
- `onToggleComplete`: Function to toggle completion
- `onDeleteTask`: Function to delete task
- `onEditTask`: Function to start editing

### TaskItem
- `task`: Task object to display
- `onToggleComplete`: Toggle completion handler
- `onDeleteTask`: Delete handler
- `onEditTask`: Edit handler

## 📊 Task Object Structure
```javascript
{
  id: "timestamp",
  title: "Task title",
  description: "Optional description",
  category: "work|personal|shopping|health|other",
  priority: "low|medium|high",
  dueDate: "YYYY-MM-DD",
  completed: false,
  createdAt: "ISO timestamp"
}
```

## 🎨 CSS Variables
```css
--primary-gradient: Purple to Violet
--bg-primary: #0f0f1e (Dark navy)
--text-primary: #ffffff
--radius-md: 12px
--spacing-md: 1.5rem
```

## 🔧 Troubleshooting

### Tasks not saving?
- Check browser's Local Storage is enabled
- Clear cache and reload

### Styles not loading?
- Ensure App.css is imported in App.js
- Check browser console for errors

### Build fails?
- Delete node_modules and package-lock.json
- Run `npm install` again
- Try `npm run build` again

## 📝 Development Tips

### Adding New Features
1. Create component in `src/components/`
2. Import in App.js
3. Add styles to App.css
4. Update state management as needed

### Modifying Styles
- All styles in App.css
- Uses CSS variables for consistency
- Responsive breakpoints: 768px, 480px

### Testing
```bash
npm test
```

## 🎓 Learning Resources
- React Hooks: useState, useEffect
- Local Storage API
- Array methods: map, filter, sort
- Event handling in React
- CSS Grid and Flexbox
- Responsive design principles

---

**Need help?** Check README.md for detailed documentation.
