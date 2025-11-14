# PUST Semester Portal - Project Structure

## 📁 Architecture Overview

This project follows a **Clean Architecture** pattern to ensure maintainability, scalability, and easy team collaboration.

### Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── Logo.tsx        # PUST logo component
│   ├── Navbar.tsx      # Top navigation bar
│   ├── Sidebar.tsx     # Left sidebar navigation
│   ├── StudentInfoRow.tsx  # Student info row component
│   └── index.ts        # Central export file
│
├── pages/              # Page-level components
│   ├── HomePage.tsx    # Home page with student info
│   ├── FormFillupPage.tsx  # Form fill-up welcome page
│   ├── PlaceholderPage.tsx # Placeholder for future pages
│   └── index.ts        # Central export file
│
├── types/              # TypeScript definitions
│   └── index.ts        # All type interfaces
│
├── constants/          # Static data and constants
│   └── index.ts        # All application constants
│
├── App.tsx             # Main application component
├── main.tsx            # Entry point
├── index.css           # Global styles with Tailwind
│
└── [config files]
    ├── package.json
    ├── tailwind.config.js
    ├── tsconfig.json
    └── vite.config.ts
```

## 🎯 Design Principles

### 1. **Separation of Concerns**
- **Components**: Reusable UI building blocks
- **Pages**: Full-page components combining components
- **Types**: Type safety with TypeScript
- **Constants**: Centralized data management

### 2. **Maintainability**
- Each file has a single responsibility
- Comments explain the purpose of each file
- Easy to locate and modify features

### 3. **Scalability**
- New pages: Add to `pages/` folder
- New components: Add to `components/` folder
- New types: Add to `types/index.ts`
- New data: Add to `constants/index.ts`

## 📝 Adding New Features

### Adding a New Page
1. Create a new file in `src/pages/` (e.g., `ResultPage.tsx`)
2. Export it in `src/pages/index.ts`
3. Import and use in `App.tsx` in the `renderContent()` switch statement

### Adding a New Component
1. Create a new file in `src/components/` (e.g., `Button.tsx`)
2. Export it in `src/components/index.ts`
3. Import and use in pages or other components

### Adding New Types
1. Add the type definition to `src/types/index.ts`
2. Import and use throughout the project

### Adding New Constants
1. Add to `src/constants/index.ts`
2. Import where needed (pages/components)

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app runs at `http://localhost:3000`

## 🎨 Styling

- **Tailwind CSS**: All styling uses Tailwind utility classes
- **Responsive Design**: Mobile-first approach with `md:` breakpoints
- **Colors**: Dark blue (`blue-900`) for primary, gray for secondary

## 📊 Current Pages

| Page | Component | Status |
|------|-----------|--------|
| Home | `HomePage` | ✅ Complete |
| Form Fill-up | `FormFillupPage` | ✅ Complete |
| Payments | `PlaceholderPage` | 🔄 Placeholder |
| Result | `PlaceholderPage` | 🔄 Placeholder |

## 💡 Team Collaboration Tips

1. **Always use the established structure** - Don't create components in random places
2. **Update types** when adding new features
3. **Use constants** for static data (makes updates easy)
4. **Keep components small** - Break down large components
5. **Write comments** at the top of each file explaining its purpose

## 🔧 Development Tips

- Check `src/constants/index.ts` to update student data or form information
- All menu items are defined in constants - easy to add new pages
- Use the same styling patterns for consistency
- Components are self-contained and can be reused

---

**Last Updated**: November 14, 2025
