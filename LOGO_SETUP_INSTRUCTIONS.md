# LogiFlow Logo Setup Instructions

## ⚠️ Important: Add Your Logo Image

The application is now configured to use your LogiFlow logo image, but you need to add the actual image file.

---

## 📋 Steps to Add Your Logo

### 1. Save Your Logo Image

Save the LogiFlow logo image (the one with the 3D box and arrows) to:

```
LogiFlow_Frontend/public/logiflow-logo.png
```

**Path**: `d:\cc-drive\Projects\next-level-dev\level-2-assignment\LogiFlow\LogiFlow_Frontend\public\logiflow-logo.png`

### 2. Image Requirements

- **Format**: PNG (preferred) or JPG
- **Recommended Size**: 512x512 pixels or larger
- **Background**: Transparent background preferred
- **File Name**: Must be exactly `logiflow-logo.png`

### 3. Alternative File Names

If you want to use a different file name or format, update this file:

**File**: `src/components/shared/LogiFlowLogo.tsx`

**Line to change**:
```tsx
src="/logiflow-logo.png"
```

Change to your filename:
```tsx
src="/your-logo-name.png"
// or
src="/your-logo-name.jpg"
```

---

## 🎨 Where the Logo Appears

Once you add the image, it will automatically appear in:

✅ **Navigation Bar** (all pages)
- Home, Services, Pricing, Track, About, Contact
- Size: 40px

✅ **Dashboard Sidebar**
- All role dashboards (Customer, Courier, Hub Manager, Operations, Admin)
- Size: 40px

✅ **Authentication Pages**
- Login, Register, Forgot Password
- Size: 40px

✅ **Footer Sections**
- Home footer and Public layout footer
- Size: 120px (larger for branding)

---

## 🔧 Current Configuration

The `LogiFlowLogo` component is already set up at:
```
src/components/shared/LogiFlowLogo.tsx
```

It uses Next.js Image component for optimized loading:
```tsx
<Image
  src="/logiflow-logo.png"
  alt="LogiFlow"
  width={size}
  height={size}
  className="object-contain"
  priority
/>
```

---

## 📱 Favicon Setup (Optional)

If you also want to update the browser favicon:

1. Create a smaller version of your logo (64x64 or 32x32 pixels)
2. Save it as: `LogiFlow_Frontend/public/favicon.ico`
3. The browser will automatically use it

Or update these files:
- `src/app/icon.svg` - Browser tab icon
- `src/app/apple-icon.svg` - Apple device icon

---

## ✅ Verification Checklist

After adding the logo image:

1. [ ] Logo image saved to `/public/logiflow-logo.png`
2. [ ] Run `npm run dev` in LogiFlow_Frontend
3. [ ] Open http://localhost:3000
4. [ ] Check navigation bar - logo should appear
5. [ ] Check footer - logo should appear
6. [ ] Login and check dashboard sidebar - logo should appear
7. [ ] Check all pages for proper logo display

---

## 🚨 Troubleshooting

### Logo Not Showing?

**Problem**: Image not appearing
**Solution**: 
1. Check file path: `/public/logiflow-logo.png`
2. Check file name matches exactly (case-sensitive)
3. Restart dev server: `npm run dev`
4. Clear browser cache: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

**Problem**: Logo looks blurry
**Solution**: 
1. Use a higher resolution image (1024x1024 recommended)
2. Ensure image is PNG with transparent background

**Problem**: Logo is too large/small
**Solution**:
1. Adjust the `size` prop in each component
2. Navigation: 40px (good default)
3. Footer: 120px (good default)

---

## 📝 Example: Different Logo Sizes

```tsx
// Small (Navigation)
<LogiFlowLogo size={40} showText={false} />

// Medium
<LogiFlowLogo size={80} showText={false} />

// Large (Footer/Hero)
<LogiFlowLogo size={120} showText={false} />
```

---

## 🎯 Quick Setup Command

If you have the logo image ready, just copy it:

```bash
# Windows (PowerShell)
Copy-Item "C:\path\to\your\logo.png" "d:\cc-drive\Projects\next-level-dev\level-2-assignment\LogiFlow\LogiFlow_Frontend\public\logiflow-logo.png"

# Or manually:
# 1. Right-click your logo image
# 2. Copy
# 3. Navigate to: LogiFlow_Frontend/public/
# 4. Paste
# 5. Rename to: logiflow-logo.png
```

---

## ✨ Next Steps

After adding your logo:

1. Test on all pages
2. Check both light and dark modes
3. Verify on mobile/tablet/desktop
4. Update favicon if needed
5. Deploy to production

---

**Need Help?**
- Logo component: `src/components/shared/LogiFlowLogo.tsx`
- Public folder: `LogiFlow_Frontend/public/`
- Image should be named: `logiflow-logo.png`
