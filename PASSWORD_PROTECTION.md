# Password Protection for GitHub Pages

## Current Setup (Option 1: JavaScript Protection)

This is a basic client-side protection that's currently implemented. It's simple but not highly secure.

### How it Works:
1. `index.html` - Login page (users see this first)
2. `dashboard.html` - Your actual dashboard (protected)
3. Password check happens in browser
4. Session expires after 1 hour

### To Change Password:
Edit `index.html` and find this line:
```javascript
const PASSWORD_HASH = 'resource2025'; // Change this to your desired password
```

### ⚠️ Security Note:
This method is **NOT secure** for sensitive data because:
- Password is visible in source code
- Anyone can view the dashboard.html directly if they know the URL
- It's client-side only protection

---

## Better Options for GitHub Pages:

### Option 2: Netlify (Free with Auth)
1. Push your site to GitHub
2. Connect GitHub repo to Netlify (free account)
3. Enable Netlify Identity (free for up to 1,000 users)
4. Add password protection with their built-in auth

**Pros:** Actually secure, free, easy setup
**Cons:** Not GitHub Pages anymore

### Option 3: Cloudflare Pages with Zero Trust
1. Use Cloudflare Pages (free)
2. Set up Cloudflare Zero Trust (free for up to 50 users)
3. Add email/password authentication

**Pros:** Very secure, free for small teams
**Cons:** More complex setup

### Option 4: Static Site Generators with Auth
Use a service like:
- **Staticrypt** - Encrypts your HTML with AES-256
- **PageCrypt** - Similar encryption method

To use Staticrypt:
```bash
npm install -g staticrypt
staticrypt dashboard.html -p YourPassword -o dashboard.html
```

### Option 5: GitHub Private Repo + Netlify
1. Keep repo private on GitHub
2. Deploy via Netlify with password protection
3. Only invited collaborators can see source

---

## For Your Current Setup:

### To Deploy on GitHub Pages:

1. **Create a new repository** on GitHub
2. **Push your files:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/resource-planner.git
git push -u origin main
```

3. **Enable GitHub Pages:**
   - Go to Settings → Pages
   - Source: Deploy from branch
   - Branch: main
   - Folder: / (root)
   - Save

4. **Access your site:**
   - `https://YOUR-USERNAME.github.io/resource-planner/`

### Current Password Protection Flow:
1. User visits site → Sees login page
2. Enters password: `resource2025`
3. Gets 1-hour session
4. Can access dashboard

### To Make It More Secure:

1. **Use environment variables** (not possible with GitHub Pages)
2. **Hash the password** (still visible but harder to read):
```javascript
// Use SHA-256 hash instead of plain text
const PASSWORD_HASH = 'a5c7d9f2b8e1...'; // SHA-256 of your password
```

3. **Obfuscate the code:**
   - Use JavaScript obfuscator
   - Minify all files
   - Makes it harder (not impossible) to find password

---

## Recommended Approach:

For a resource planning tool with potentially sensitive business data, I recommend:

1. **Quick Solution:** Use the current setup but change the password to something unique
2. **Better Solution:** Move to Netlify with proper authentication
3. **Best Solution:** Use Cloudflare Pages with Zero Trust or a proper auth service

The current JavaScript protection is fine for:
- Keeping casual visitors out
- Internal tools where security isn't critical
- Proof of concepts and demos

It's NOT suitable for:
- Sensitive financial data
- Personal information
- Anything requiring real security

---

## Files Structure:
```
ResourcePlanner/
├── index.html          # Login page
├── dashboard.html      # Main dashboard (protected)
├── styles.css          # Styling
├── app.js             # Dashboard functionality
├── data.js            # Data processing
└── README.md          # Documentation
```