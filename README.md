# 🔐 Vault Manager - Chrome Extension Password Manager

A secure, feature-rich password manager Chrome extension with auto-save functionality built with React, TypeScript, and Tailwind CSS.

## ✨ Features

- 🔒 **Master Password Protection** - Secure your vault with SHA-256 encrypted master password
- 🎯 **Auto-Save Passwords** - Automatically detect and save passwords from any website
- 🔔 **Smart Detection** - Intelligent username/email field detection
- 📊 **Statistics Dashboard** - View password statistics and top sites
- 🎨 **Modern UI** - Beautiful, responsive interface with Tailwind CSS
- 🔍 **Password Visibility Toggle** - Show/hide passwords with one click
- 📋 **Copy to Clipboard** - Quickly copy usernames and passwords
- 🗑️ **Easy Management** - Add, view, and delete passwords
- 🔢 **Badge Counter** - Shows number of saved passwords for current site
- 💾 **Local Storage** - All data stored securely in Chrome's local storage

## 📦 Project Structure

```
vault-manager/
├── public/
│   ├── manifest.json          # Extension manifest
│   └── icon.png              # Extension icon (you need to add this)
├── src/
│   ├── pages/
│   │   ├── Login.tsx         # Login/create vault page
│   │   ├── Dashboard.tsx     # Main dashboard
│   │   └── PasswordManger/
│   │       ├── type.ts       # TypeScript interfaces
│   │       └── AddPasswordManager.tsx
│   ├── components/
│   │   ├── PasswordTable.tsx # Password list table
│   │   └── StatsChart.tsx    # Statistics component
│   ├── background.ts         # Service worker
│   ├── contentScript.ts      # Content script for auto-save
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── dist/                     # Build output (generated)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🚀 Installation

### Prerequisites

- Node.js 18+ and npm
- Google Chrome browser

### Setup Steps

1. **Clone or download this project**

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Create an icon** (or use a placeholder)
   - Create a 128x128 PNG image
   - Save it as `public/icon.png`
   - Quick placeholder:
     ```bash
     # Using ImageMagick:
     convert -size 128x128 xc:#6366f1 -pointsize 60 -fill white \
       -gravity center -annotate +0+0 "V" public/icon.png
     ```

4. **Build the extension**

   ```bash
   npm run build
   ```

   This creates the `dist/` folder with all compiled files.

5. **Load in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top-right)
   - Click "Load unpacked"
   - Select the `dist/` folder from this project
   - ✅ Extension loaded!

## 🎯 Usage

### First Time Setup

1. Click the extension icon in Chrome toolbar
2. Create a master password (minimum 8 characters)
3. **Remember this password!** You cannot recover it if forgotten

### Auto-Save Password Feature

1. Navigate to any login page (e.g., Gmail, Facebook)
2. Fill in your username/email
3. Fill in your password
4. Click outside the password field (blur event)
5. A popup appears in the top-right corner
6. Edit the site name if needed
7. Click "Save"
8. ✅ Password saved!

### Manual Add Password

1. Click extension icon
2. Click "+ Add" button
3. Fill in:
   - Site name (e.g., "Google")
   - Website URL (e.g., "https://google.com")
   - Username
   - Password
4. Click "Save Password"

### View/Manage Passwords

- Click extension icon to open dashboard
- View all saved passwords in the table
- Click eye icon to show/hide passwords
- Click copy icon to copy username/password
- Click trash icon to delete a password

### Badge Counter

- The extension icon shows a badge with the number of saved passwords for the current website
- Updates automatically when you save new passwords

## 🔧 Development

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### TypeScript Type Checking

```bash
npx tsc --noEmit
```

## 📁 File Descriptions

### Core Files

- **`manifest.json`** - Chrome extension configuration
- **`background.ts`** - Service worker handling badge updates and storage
- **`contentScript.ts`** - Injected into web pages to detect password fields
- **`vite.config.ts`** - Build configuration

### React Components

- **`App.tsx`** - Main app with routing
- **`Login.tsx`** - Authentication page
- **`Dashboard.tsx`** - Main password management interface
- **`PasswordTable.tsx`** - Displays saved passwords
- **`StatsChart.tsx`** - Shows statistics
- **`AddPasswordManager.tsx`** - Modal for adding passwords

### Types

- **`type.ts`** - TypeScript interfaces for password data

## 🔒 Security Features

- **SHA-256 Hashing** - Master password is hashed before storage
- **Local Storage Only** - No data sent to external servers
- **Chrome Encrypted Storage** - Uses Chrome's built-in encryption
- **No Password Recovery** - If you forget your master password, you'll need to reset the extension (data will be lost)

## 🎨 Customization

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#6366f1', // Change this to your color
  },
}
```

### Change Extension Name

Edit `public/manifest.json`:

```json
{
  "name": "Your Extension Name",
  "description": "Your description"
}
```

## 🐛 Troubleshooting

### Popup Not Appearing

1. Check browser console (F12) for errors
2. Reload the extension
3. Refresh the webpage
4. Verify content script is loaded in DevTools

### Badge Shows 0

1. Check data structure in storage:
   ```javascript
   chrome.storage.local.get(['vault'], console.log);
   ```
2. Verify URLs match (must be same origin)

### Build Errors

```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Extension Context Invalidated

- This happens when you reload the extension
- Simply refresh the webpage

See `TROUBLESHOOTING.md` for detailed debugging steps.

## 📚 Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **React Router** - Navigation
- **Lucide React** - Icons
- **Chrome Extension API** - Browser integration

## 🔄 How It Works

### Auto-Save Flow

1. **Content Script** monitors all password fields on web pages
2. When user fills password and clicks away (blur event):
   - Script detects username field (multiple fallback strategies)
   - Shows inline popup with captured credentials
3. User clicks "Save":
   - Message sent to background script
   - Background saves to `chrome.storage.local`
   - Badge counter updates
   - Success notification shown

### Data Structure

```typescript
interface PasswordItem {
  id: string; // Unique identifier
  url: string; // Origin URL (https://example.com)
  site: string; // Display name (example.com)
  username: string; // Username/email
  password: string; // Password
  createdAt?: string; // ISO timestamp
}
```

## 🎯 Future Enhancements

- [ ] Password strength indicator
- [ ] Search/filter passwords
- [ ] Import/export functionality
- [ ] Password generator
- [ ] Duplicate password detection across sites
- [ ] Auto-fill passwords (browser action)
- [ ] Encrypted backup to cloud
- [ ] Two-factor authentication
- [ ] Browser fingerprint protection

## 📄 License

MIT License - feel free to use this project for learning or personal use.

## 🙏 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter issues:

1. Check `TROUBLESHOOTING.md`
2. Check browser console for errors
3. Verify all files are correctly placed
4. Ensure you're using Chrome (not Edge or other browsers)

## ⚠️ Important Notes

- **This is a learning project** - Not recommended for production use without additional security auditing
- **No password recovery** - If you forget your master password, you'll lose all data
- **Local only** - All data stays on your machine
- **No sync** - Passwords are not synced across devices

---

Made with ❤️ using React + TypeScript + Chrome Extensions API

**Remember:** Always use strong, unique passwords! 🔐
