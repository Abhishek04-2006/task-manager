# 📝 Task Manager Application

A modern, feature-rich task management application built with React. Organize your tasks with categories, priorities, and due dates, all with beautiful animations and a premium dark theme design.

![Task Manager](https://img.shields.io/badge/React-18.2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

### Core Functionality
- ✅ **CRUD Operations**: Create, Read, Update, and Delete tasks
- 💾 **Data Persistence**: All tasks are saved to Local Storage
- 🔄 **Real-time Updates**: Instant UI updates with React hooks
- ✏️ **Edit Mode**: Click edit to modify existing tasks
- ✓ **Task Completion**: Toggle tasks between active and completed states

### Advanced Features
- 🏷️ **Categories**: Organize tasks by Work, Personal, Shopping, Health, or Other
- 🎯 **Priority Levels**: Set tasks as High, Medium, or Low priority
- 📅 **Due Dates**: Add deadlines and see overdue tasks highlighted
- 🔍 **Smart Filtering**: Filter by status (All, Active, Completed) or category
- 📊 **Multiple Sort Options**: Sort by date, priority, due date, or title
- 📈 **Statistics Dashboard**: View total, active, completed, and high-priority task counts

### UI/UX Excellence
- 🎨 **Premium Dark Theme**: Modern gradient design with glassmorphism
- ✨ **Smooth Animations**: Micro-interactions and transitions throughout
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- ♿ **Accessible**: Semantic HTML and ARIA labels for screen readers
- 🎭 **Visual Feedback**: Hover effects, active states, and loading animations

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download this repository**
   ```bash
   cd task-manager
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
task-manager/
├── public/
│   └── index.html          # HTML template with SEO meta tags
├── src/
│   ├── components/
│   │   ├── TaskInput.js    # Task creation and editing form
│   │   ├── TaskItem.js     # Individual task display component
│   │   └── TaskList.js     # Task list container with empty state
│   ├── App.js              # Main application component
│   ├── App.css             # Complete styling with design system
│   └── index.js            # React entry point
├── package.json            # Project dependencies and scripts
└── README.md              # This file
```

## 🎯 How to Use

### Adding a Task
1. Fill in the task title (required)
2. Optionally add a description, category, priority, and due date
3. Click "Add Task" button

### Editing a Task
1. Click the "Edit" button on any task
2. The form will populate with the task's current data
3. Make your changes and click "Update Task"

### Completing a Task
- Click the checkbox next to any task to mark it as complete
- Click again to mark it as active

### Filtering Tasks
- Use the filter buttons to view:
  - All tasks
  - Only active tasks
  - Only completed tasks
  - Tasks by specific category

### Sorting Tasks
- Use the sort dropdown to organize by:
  - Date Created (newest first)
  - Priority (high to low)
  - Due Date (soonest first)
  - Title (alphabetically)

### Deleting a Task
- Click the "Delete" button on any task
- Confirm the deletion in the popup dialog

## 🛠️ Technologies Used

- **React 18.2.0**: Modern React with hooks (useState, useEffect)
- **CSS3**: Custom design system with CSS variables
- **Local Storage API**: Client-side data persistence
- **HTML5**: Semantic markup for accessibility

## 🎨 Design Features

### Color Palette
- Primary Gradient: Purple to Violet (#667eea → #764ba2)
- Secondary Gradient: Pink to Red (#f093fb → #f5576c)
- Success Gradient: Blue to Cyan (#4facfe → #00f2fe)
- Dark Background: Deep navy theme (#0f0f1e)

### Typography
- Font Family: Inter (Google Fonts)
- Responsive font sizes
- Proper heading hierarchy

### Animations
- Fade-in effects on mount
- Slide-in animations for tasks
- Hover transitions on interactive elements
- Glow effects on buttons and cards
- Smooth state transitions

## 📱 Responsive Design

The application is fully responsive with breakpoints at:
- **Desktop**: 1200px+ (full layout)
- **Tablet**: 768px - 1199px (adjusted grid)
- **Mobile**: < 768px (stacked layout)

## 🔒 Data Persistence

All tasks are automatically saved to the browser's Local Storage:
- Data persists across browser sessions
- No backend server required
- Instant save on every change
- Automatic load on application start

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

### Deploy to Netlify

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy!

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts
4. Your app is live!

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 📝 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ React component architecture
- ✅ State management with hooks
- ✅ Side effects with useEffect
- ✅ Local Storage integration
- ✅ Form handling and validation
- ✅ Conditional rendering
- ✅ Array manipulation methods
- ✅ Event handling
- ✅ CSS design systems
- ✅ Responsive web design
- ✅ Accessibility best practices

## 🙏 Acknowledgments

- Design inspiration from modern task management apps
- Icons: Unicode emoji characters
- Fonts: Google Fonts (Inter)

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Built with ❤️ using React**
