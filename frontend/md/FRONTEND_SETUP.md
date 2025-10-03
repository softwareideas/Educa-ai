# 🎨 Frontend Setup Guide

## Quick Setup (3 Steps)

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Start Backend Server
```bash
# In the project root directory
cd ..
python app.py
```

Backend will start at `http://localhost:5000`

### Step 3: Start Frontend
```bash
# In the frontend directory
cd frontend
npm start
```

Frontend will open at `http://localhost:3000`

---

## 🌟 What You'll See

### **Ask Mode** (Default)
A beautiful ChatGPT-like interface where you can:
- Ask any medical question
- Get instant AI-powered responses
- See which specialist agent answered
- View confidence scores
- Try quick question suggestions

### **Advanced Mode**
Switch to access three powerful tools:

1. **Clinical Case Generator**
   - Enter: Topic (e.g., "Myocardial Infarction")
   - Select: Difficulty level
   - Get: Complete patient scenario with diagnosis

2. **NEET Quiz**
   - Enter: Topic (e.g., "Cardiac Cycle")
   - Select: Difficulty and number of questions
   - Get: Interactive quiz with instant feedback

3. **Study Plan**
   - Enter: Topic and time available
   - Select: Your current level
   - Get: Personalized week-by-week study roadmap

---

## 📋 Prerequisites

### Required
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Python 3.8+** with Flask backend running

### Check Your Installation
```bash
node --version  # Should show v14.0.0 or higher
npm --version   # Should show 6.0.0 or higher
```

---

## 🔧 Detailed Setup

### Option 1: Fresh Install

1. **Navigate to frontend directory**
```bash
cd d:\Edu-tec\medical_agents_project\frontend
```

2. **Install all dependencies** (takes 2-3 minutes)
```bash
npm install
```

You'll see packages being installed:
- react & react-dom (UI framework)
- axios (API calls)
- framer-motion (animations)
- lucide-react (icons)
- tailwindcss (styling)
- react-markdown (content rendering)

3. **Start development server**
```bash
npm start
```

The browser will automatically open to `http://localhost:3000`

### Option 2: If npm install fails

**Clear npm cache and retry:**
```bash
npm cache clean --force
npm install
```

**Or use yarn instead:**
```bash
npm install -g yarn
yarn install
yarn start
```

---

## 🔌 Backend Connection

### Ensure Backend is Running

1. **Open a new terminal/command prompt**

2. **Navigate to project root**
```bash
cd d:\Edu-tec\medical_agents_project
```

3. **Activate virtual environment** (if using one)
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

4. **Start Flask server**
```bash
python app.py
```

You should see:
```
 * Running on http://0.0.0.0:5000
 * Running on http://127.0.0.1:5000
```

### Test Backend Connection

Open `http://localhost:5000` in browser. You should see:
```json
{
  "message": "Welcome to Medical Learning AI",
  "version": "3.0.0",
  "features": [...]
}
```

---

## 🎨 Using the Interface

### Ask Mode - Chat Interface

**Try these example questions:**

1. **Simple explanation:**
   ```
   What is the cardiac cycle?
   ```

2. **Complex mechanism:**
   ```
   Explain the mechanism of action of ACE inhibitors
   ```

3. **Clinical correlation:**
   ```
   What are the symptoms of myocardial infarction?
   ```

4. **NEET-focused:**
   ```
   High-yield facts about glycolysis
   ```

**Features:**
- Messages appear in real-time
- AI shows "Thinking..." while processing
- Responses include markdown formatting
- Agent name and confidence displayed
- Scroll automatically to latest message

### Advanced Mode - Clinical Case

**Example workflow:**

1. Click **"Advanced"** tab at top
2. Select **"Clinical Case"** card
3. Enter topic: `Acute Appendicitis`
4. Select difficulty: `Intermediate`
5. Click **"Generate Clinical Case"**

**You'll get:**
- Patient presentation (age, symptoms, history)
- Clinical reasoning guide
- Investigation results
- Diagnosis and management
- Teaching points

**Try popular topics:**
- Myocardial Infarction
- Diabetic Ketoacidosis
- Pneumonia
- Chronic Kidney Disease

### Advanced Mode - NEET Quiz

**Example workflow:**

1. Switch to **"NEET Quiz"** card
2. Enter topic: `Cardiac Cycle`
3. Select difficulty: `Intermediate`
4. Select questions: `5`
5. Click **"Generate Quiz"**

**Quiz features:**
- Navigate between questions
- Click answer to select
- Track answered questions
- Submit to see results
- Detailed explanations for each

**Results show:**
- Your score and percentage
- Each question with your answer
- Correct answer (if wrong)
- Detailed explanation
- Performance feedback

### Advanced Mode - Study Plan

**Example workflow:**

1. Switch to **"Study Plan"** card
2. Enter topic: `Cardiovascular System`
3. Enter time: `2 weeks` (or use quick buttons)
4. Select level: `Intermediate`
5. Click **"Generate Study Plan"**

**You'll get:**
- Week-by-week breakdown
- Topics to cover each week
- Activities and practice exercises
- Study tips
- Recommended resources

---

## 🎯 Tips for Best Experience

### Performance
- Use **Chrome** or **Edge** for best performance
- Close unnecessary tabs
- Backend responses may take 5-15 seconds (AI processing)

### Ask Mode
- Start with simple questions to understand the AI
- Be specific in your questions
- Try different agents by asking subject-specific questions
- Use quick question buttons for inspiration

### Clinical Cases
- Start with **intermediate** difficulty
- Read the entire case before jumping to diagnosis
- Use cases to practice clinical reasoning
- Generate multiple cases on same topic for variety

### NEET Quiz
- Start with 5 questions to get familiar
- Try different difficulty levels
- Read all explanations, even for correct answers
- Retake quizzes to track improvement

### Study Plans
- Be realistic with time available
- Follow the plan sequentially
- Combine with other modes (quiz, cases)
- Adjust based on your progress

---

## 🐛 Troubleshooting

### Frontend won't start

**Error:** `Port 3000 is already in use`
```bash
# Windows: Kill the process
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
set PORT=3001 && npm start
```

**Error:** `Module not found`
```bash
rm -rf node_modules package-lock.json
npm install
```

### Backend connection fails

**Symptom:** Frontend loads but API calls fail

**Check:**
1. Is backend running? Visit `http://localhost:5000`
2. Is it on port 5000? Check `app.py`
3. CORS enabled? Should have `flask-cors` installed

**Fix CORS issues:**
```bash
# Install CORS
pip install flask-cors

# Backend should have:
from flask_cors import CORS
CORS(app)
```

### Blank page after loading

**Check browser console** (F12):
- Look for red error messages
- Check network tab for failed requests

**Common fixes:**
```bash
# Clear browser cache
Ctrl + Shift + Delete

# Hard reload
Ctrl + Shift + R

# Rebuild
npm run build
```

### Slow responses

**Normal:** Clinical cases and quizzes take 10-20 seconds (AI generation)

**If too slow:**
- Check backend logs for errors
- Verify API key is valid (`.env` file)
- Check internet connection
- Try simpler questions first

### Styles not loading

**Symptom:** Page looks broken, no colors

**Fix:**
```bash
npm install tailwindcss postcss autoprefixer
npm start
```

---

## 🎨 Customization

### Change Colors

Edit `frontend/tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR',  // Ask mode color
  },
  medical: {
    500: '#YOUR_COLOR',  // Advanced mode color
  }
}
```

### Change Backend URL

Create `frontend/.env`:
```env
REACT_APP_API_URL=http://your-server:5000
```

### Add Your Logo

Replace `frontend/public/favicon.ico` with your logo

### Modify Layout

- **Header:** Edit `frontend/src/App.js`
- **Chat:** Edit `frontend/src/components/AskMode.js`
- **Advanced:** Edit `frontend/src/components/AdvancedMode.js`

---

## 📦 Building for Production

### Create Production Build

```bash
cd frontend
npm run build
```

Output in `frontend/build/` folder.

### Test Production Build

```bash
# Install serve
npm install -g serve

# Serve production build
serve -s build -p 3000
```

### Deploy to Vercel (Free)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel
```

Follow prompts to complete deployment.

### Deploy to Netlify (Free)

1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag and drop `build/` folder
4. Done!

---

## 🚀 Production Checklist

Before deploying:

- [ ] Backend is accessible from internet
- [ ] CORS configured correctly
- [ ] Environment variables set
- [ ] API key secured (not in code)
- [ ] Production build tested
- [ ] Error handling works
- [ ] Loading states are clear
- [ ] Mobile responsive
- [ ] Favicon updated
- [ ] Analytics added (optional)

---

## 📱 Mobile Testing

### Test on Mobile Device

**Option 1: Same network**
1. Get your computer's IP address
2. On mobile, visit `http://YOUR_IP:3000`

**Option 2: ngrok**
```bash
npm install -g ngrok
ngrok http 3000
```
Use the ngrok URL on mobile.

---

## 🎉 You're Ready!

Your frontend is now set up and ready to use!

### Quick Start Commands
```bash
# Terminal 1: Backend
cd d:\Edu-tec\medical_agents_project
python app.py

# Terminal 2: Frontend
cd d:\Edu-tec\medical_agents_project\frontend
npm start
```

### Next Steps
1. ✅ Try Ask Mode with sample questions
2. ✅ Generate a clinical case
3. ✅ Take a NEET quiz
4. ✅ Create a study plan
5. ✅ Customize colors and branding
6. ✅ Deploy to production

### Need Help?
- Check `frontend/README.md` for technical details
- Review `API_EXAMPLES.md` for backend endpoints
- See `WORLD_CLASS_FEATURES.md` for feature documentation

**Happy Learning!** 🚀🎓
