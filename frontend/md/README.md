# Medical Learning AI - Frontend

Modern React frontend with ChatGPT-like UI for the World-Class Medical Learning AI platform.

## ✨ Features

### 🎯 Two Modes

#### **Ask Mode**
- ChatGPT-like conversational interface
- Real-time responses from AI medical tutor
- Smart agent routing (Anatomy, Physiology, Biochemistry, Pathology, Pharmacology)
- Beautiful message bubbles with markdown support
- Quick question suggestions
- Confidence scores and agent identification

#### **Advanced Mode**
Three powerful learning tools:

1. **Clinical Case Generator**
   - Generate realistic patient scenarios
   - Complete with presentation, reasoning, investigations, and management
   - Adjustable difficulty levels
   - Teaching points included

2. **NEET Quiz**
   - NEET-style MCQ generation
   - Customizable topic, difficulty, and number of questions
   - Interactive quiz interface with navigation
   - Instant feedback and explanations
   - Detailed score analysis

3. **Study Plan Generator**
   - Personalized learning roadmaps
   - Customizable timeline and difficulty
   - Phase-by-phase breakdown
   - Study tips and resource recommendations

## 🎨 Design Features

- **Modern UI**: Clean, professional design inspired by ChatGPT
- **Responsive**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion for delightful interactions
- **Beautiful Gradients**: Eye-catching color schemes
- **Dark Mode Ready**: Color palette supports easy dark mode addition
- **Accessibility**: Semantic HTML and ARIA labels

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Backend server running on `http://localhost:5000`

### Installation

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm start
```

The app will open at `http://localhost:3000`

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## 📁 Project Structure

```
frontend/
├── public/
│   ├── index.html          # HTML template
│   └── manifest.json       # PWA manifest
│
├── src/
│   ├── components/
│   │   ├── AskMode.js           # Chat interface
│   │   ├── AdvancedMode.js      # Advanced features hub
│   │   └── advanced/
│   │       ├── ClinicalCase.js  # Clinical case generator
│   │       ├── NEETQuiz.js      # Quiz interface
│   │       └── StudyPlan.js     # Study plan generator
│   │
│   ├── services/
│   │   └── api.js          # API service layer
│   │
│   ├── App.js              # Main app component
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
│
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind CSS config
└── README.md              # This file
```

## 🔧 Configuration

### Backend URL
By default, the frontend connects to `http://localhost:5000`. To change this:

1. Create a `.env` file in the `frontend/` directory:
```env
REACT_APP_API_URL=http://your-backend-url:port
```

2. Restart the development server

### Proxy Configuration
The `package.json` includes a proxy setting for development:
```json
"proxy": "http://localhost:5000"
```

This allows API calls to `/api/endpoint` instead of `http://localhost:5000/api/endpoint`.

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: {
    // Blue colors for Ask Mode
    500: '#0ea5e9',
    // ... other shades
  },
  medical: {
    // Purple colors for Advanced Mode
    500: '#a855f7',
    // ... other shades
  }
}
```

### UI Components
All components are in `src/components/`. Each is self-contained and can be easily modified.

### API Integration
All API calls are centralized in `src/services/api.js` for easy maintenance.

## 🌐 API Endpoints Used

### Ask Mode
- `POST /ask` - Send questions to AI tutor

### Advanced Mode
- `POST /clinical-case` - Generate clinical cases
- `POST /quiz` - Generate NEET quizzes
- `POST /study-plan` - Generate study plans

### Additional
- `GET /health` - Check backend health
- `POST /teach` - Advanced teaching modes
- `POST /mnemonic` - Generate mnemonics
- `POST /differential` - Differential diagnosis

## 📱 Features Breakdown

### Ask Mode
```javascript
// Message format
{
  id: timestamp,
  type: 'user' | 'bot',
  content: 'message text',
  agent: 'anatomy',
  confidence: 0.95,
  timestamp: Date
}
```

**Features:**
- Real-time typing indicator
- Message history
- Quick question buttons
- Markdown rendering
- Agent identification
- Confidence scores

### Clinical Case
**Input:**
- Topic (e.g., "Myocardial Infarction")
- Difficulty (beginner/intermediate/advanced)

**Output:**
- Patient presentation
- Clinical reasoning guide
- Investigations
- Diagnosis & management
- Teaching points

### NEET Quiz
**Input:**
- Topic
- Difficulty
- Number of questions (5/10/15)

**Output:**
- Interactive MCQs
- Question navigation
- Answer tracking
- Detailed explanations
- Score analysis

### Study Plan
**Input:**
- Topic
- Time available
- Current level

**Output:**
- Phase-by-phase breakdown
- Topic coverage
- Activities
- Study tips
- Resource recommendations

## 🎯 Development Tips

### Adding New Features

1. **Create component** in `src/components/`
2. **Add API function** in `src/services/api.js`
3. **Import and use** in relevant parent component
4. **Style with Tailwind** utility classes

### Debugging

```bash
# Check console for errors
# Verify backend is running
# Check network tab for API calls
# Ensure CORS is configured on backend
```

### Performance Optimization

- Use React.memo() for expensive components
- Implement virtual scrolling for long lists
- Lazy load images and heavy components
- Code splitting with React.lazy()

## 🐛 Troubleshooting

### Backend Connection Issues
```
Error: Network Error
```
**Solution:** Ensure backend is running on `http://localhost:5000`

### CORS Errors
```
Access-Control-Allow-Origin error
```
**Solution:** Add CORS configuration to Flask backend:
```python
from flask_cors import CORS
CORS(app)
```

### Build Errors
```
Module not found
```
**Solution:** Delete `node_modules` and reinstall:
```bash
rm -rf node_modules
npm install
```

### Slow Performance
**Solution:** 
- Use production build (`npm run build`)
- Optimize images
- Enable gzip compression
- Use CDN for static assets

## 📦 Dependencies

### Core
- `react` - UI library
- `react-dom` - DOM rendering
- `axios` - HTTP client

### UI & Animations
- `framer-motion` - Animation library
- `lucide-react` - Modern icons
- `tailwindcss` - Utility-first CSS

### Content Rendering
- `react-markdown` - Markdown support
- `react-syntax-highlighter` - Code highlighting

## 🚢 Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
RUN npm install -g serve
CMD ["serve", "-s", "build", "-p", "3000"]
```

### Environment Variables
Set these in your deployment platform:
- `REACT_APP_API_URL` - Backend API URL

## 📄 License

Part of the Medical Learning AI project.

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📞 Support

For issues or questions:
1. Check this README
2. Review API documentation
3. Check backend logs
4. Verify network connectivity

## 🎉 Enjoy!

You now have a world-class medical learning platform with a beautiful, modern interface!
