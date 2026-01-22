# 🚀 How to Run Your Portfolio

## Simple Steps

### **Step 1: Open Terminal/PowerShell**

Open **PowerShell** or **Command Prompt** on Windows.

---

### **Step 2: Navigate to Backend Folder**

```powershell
cd "D:\new portfolio\backend"
```

*(Replace with your actual project path if different)*

---

### **Step 3: Activate Virtual Environment**

```powershell
.\.venv\Scripts\Activate.ps1
```

*If you don't have a virtual environment yet, create it first:*
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

---

### **Step 4: Start the Server**

```powershell
python app.py
```

---

### **Step 5: Open Your Browser**

Go to: **http://127.0.0.1:5000**

---

## ✅ That's It!

**One server runs everything:**
- ✅ Frontend (HTML/CSS/JS)
- ✅ Backend API
- ✅ Contact form

---

## 🛑 To Stop the Server

Press `Ctrl + C` in the terminal window.

---

## 📋 Complete Command Sequence (First Time)

If this is your first time running:

```powershell
# Navigate to backend
cd "D:\new portfolio\backend"

# Create virtual environment (first time only)
python -m venv .venv

# Activate it
.\.venv\Scripts\Activate.ps1

# Install dependencies (first time only)
pip install -r requirements.txt

# Start the server
python app.py
```

**After first time, you only need:**
```powershell
cd "D:\new portfolio\backend"
.\.venv\Scripts\Activate.ps1
python app.py
```

---

## ❓ Troubleshooting

### "Python is not installed"
- Download from: https://www.python.org/
- Make sure to check "Add Python to PATH" during installation

### "Module not found" or "No module named flask"
- Make sure you activated the virtual environment: `.\.venv\Scripts\Activate.ps1`
- Install dependencies: `pip install -r requirements.txt`

### "Port 5000 already in use"
- Close any other applications using port 5000
- Or change the port in `app.py` (line 89): `app.run(host="127.0.0.1", port=8000, debug=True)`

### "Activate.ps1 cannot be loaded"
- Run PowerShell as Administrator
- Or use Command Prompt instead: `.\.venv\Scripts\activate.bat`

---

## 🌐 URLs

- **Website:** http://127.0.0.1:5000
- **API Health Check:** http://127.0.0.1:5000/api/health
- **Contact API:** http://127.0.0.1:5000/api/contact

---

That's all you need! Just run `python app.py` and open your browser. 🎉
