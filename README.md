# 🔐 CipherStudio

A professional, browser-based **React IDE** with full project management capabilities — designed to give developers a seamless, VSCode-like experience directly in the browser.

---

## ✨ Features

### 📁 Project Management
- **Create Projects:** Unlimited local React projects  
- **Rename Projects:** Edit project names with MongoDB sync  
- **Delete Projects:** Remove projects locally and from the database  
- **Multi-Project Support:** Work on multiple projects simultaneously  

### 📄 File Operations
- **Create Files:** Add `.jsx`, `.js`, and other React files  
- **Rename Files:** Edit file names with real-time updates  
- **Delete Files:** Remove files with confirmation dialogs  
- **File Explorer:** VSCode-like sidebar with project tree  

### 💻 Code Editor
- **Monaco Editor:** Professional-grade editor with syntax highlighting  
- **Multi-Component Support:** Create and use custom React components  
- **Real-Time Editing:** Instant updates across the IDE  

### 🔄 Live Preview
- **Instant Preview:** Real-time React code execution  
- **Component Integration:** Automatically includes all `.jsx` files  
- **Error Handling:** Visual error indicators and live feedback  

### 💾 Data Persistence
- **Manual Save:** Full control over when projects are saved to MongoDB  
- **Load Projects:** Retrieve saved projects by unique ID  
- **Export Projects:** Download projects as JSON files  
- **Local State:** Projects persist locally until manually saved  

---

## 🚀 Quick Start

### 1️⃣ Setup MongoDB Atlas (Free)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)  
2. Create a free account and cluster  
3. Copy your MongoDB connection string  
4. Update the `backend/.env` file with your MongoDB URI  

### 2️⃣ Run CipherStudio Locally
Follow these steps to start both the backend and frontend together:

```bash
# Step 1: Start the Backend
cd backend
npm install
npm run dev

# Step 2: Start the Frontend (in a new terminal)
cd ../frontend
npm install
npm run dev

# Step 3: Open in Browser
# Visit this URL to start using CipherStudio:
http://localhost:5173
