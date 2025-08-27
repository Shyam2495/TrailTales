# VS Code Setup for Tailwind CSS

## 🚀 Quick Fix for "Unknown at rule @tailwindcss" Warning

### **1. Install Tailwind CSS IntelliSense Extension**
- Open VS Code
- Go to Extensions (Ctrl+Shift+X)
- Search for "Tailwind CSS IntelliSense"
- Install the official extension by Tailwind Labs

### **2. VS Code Settings Already Configured**
The `.vscode/settings.json` file has been created with:
- CSS validation disabled for Tailwind
- Tailwind CSS language support
- Custom CSS data for directives

### **3. Restart VS Code**
After installing the extension, restart VS Code for changes to take effect.

### **4. Alternative Solutions**

#### **Option A: Disable CSS Validation (Recommended)**
The settings.json already has this configured:
```json
{
  "css.validate": false,
  "less.validate": false,
  "scss.validate": false
}
```

#### **Option B: Use CSS Comments**
CSS comments have been added to suppress warnings:
```css
/* Tailwind CSS Directives */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### **5. Verify Installation**
- Open any CSS file with Tailwind directives
- You should see proper syntax highlighting
- No more "Unknown at rule" warnings
- Tailwind classes should have autocomplete

### **6. If Issues Persist**
1. Check if PostCSS extension is installed
2. Ensure Tailwind CSS IntelliSense is enabled
3. Reload VS Code window (Ctrl+Shift+P → "Developer: Reload Window")

## 🎯 Result
After following these steps, you should have:
- ✅ No more CSS warnings
- ✅ Proper Tailwind syntax highlighting
- ✅ Autocomplete for Tailwind classes
- ✅ Smooth development experience

## 📚 Additional Resources
- [Tailwind CSS IntelliSense Extension](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [VS Code CSS Support](https://code.visualstudio.com/docs/languages/css)
