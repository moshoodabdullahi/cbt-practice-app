# 📚 ExamPro - Computer-Based Testing Platform

![ExamPro Banner](https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&h=400&fit=crop)

## 🎯 About The Project

**ExamPro** is a modern, professional Computer-Based Testing (CBT) exam interface inspired by JAMB CBT but redesigned with a clean, contemporary aesthetic. Built with TypeScript and React, this platform provides a comprehensive examination system for educational institutions and testing centers.

### What is ExamPro?

ExamPro is a fully-featured CBT application that simulates real-world computer-based examinations. The platform supports:

- **Multi-Subject Examinations** - Students can take up to 4 subjects in a single exam session
- **Customizable Exam Settings** - Configure question count and time duration according to institutional needs
- **Complete Authentication Flow** - Secure login and profile creation system
- **Advanced Exam Features** - Question palette, mark for review, progress tracking, and countdown timers
- **Comprehensive Results** - Detailed performance analysis with question-by-question corrections
- **29 Subject Options** - Including Mathematics, Physics, Chemistry, Biology, English, and specialized subjects

### Key Highlights

✅ **Use of English as Compulsory Subject** - Automatically pre-selected and pinned at the top of subject list  
✅ **Flexible Exam Configuration** - Adjust questions (10-100) and time (5-180 minutes) per subject  
✅ **Professional UI/UX** - Clean white background with deep blue (#1E3A8A) and green (#16A34A) accents  
✅ **Desktop-First Design** - Optimized for 1440px wide screens with responsive support  
✅ **TypeScript Implementation** - Fully typed for enhanced development experience and reliability  
✅ **Real-Time Timer** - Countdown timer for each subject with auto-submission on timeout  

---

## 🚀 Features

### Authentication System
- **Login Page** - Email and password validation with error handling
- **Registration/Profile Creation** - Comprehensive form with Nigerian states, phone validation, and password confirmation
- **Session Management** - Persistent user data throughout the exam session

### Subject Selection
- **29 Available Subjects** - Wide range from sciences to humanities
- **Smart Selection** - Use of English compulsory + choose 3 additional subjects
- **Visual Indicators** - Color-coded cards with subject icons and descriptions

### Exam Configuration
- **Customizable Questions** - 10 to 100 questions per subject
- **Flexible Duration** - 5 to 180 minutes per subject
- **Quick Presets** - Standard configurations (Quick Test, Standard, Full Exam, Extended)

### Examination Interface
- **Multi-Subject Support** - Sequential exam flow across 4 subjects
- **Question Navigation** - Previous/Next buttons with question palette
- **Mark for Review** - Flag questions for later review
- **Progress Tracking** - Visual indicators for answered, unanswered, and marked questions
- **Auto-Save Answers** - Instant answer storage on selection
- **Timer Warnings** - Real-time countdown with auto-submit on timeout

### Results & Analytics
- **Performance Summary** - Overall score and percentage for each subject
- **Detailed Corrections** - Expandable question-by-question review
- **Answer Comparison** - Visual indicators for correct/incorrect answers
- **Subject Breakdown** - Individual performance metrics per subject

---

## 🛠️ Technology Stack

### Core Technologies

| Technology | Version | Purpose |
|-----------|---------|---------|
| **[React](https://react.dev/)** | 18.x | UI Framework - Component-based architecture |
| **[TypeScript](https://www.typescriptlang.org/)** | 5.x | Type-safe JavaScript superset |
| **[Tailwind CSS](https://tailwindcss.com/)** | 4.0 | Utility-first CSS framework |
| **[Vite](https://vitejs.dev/)** | Latest | Fast build tool and dev server |

### UI & Icons

| Library | Purpose |
|---------|---------|
| **[Lucide React](https://lucide.dev/)** | Beautiful, customizable SVG icons |

### Development Tools

| Tool | Purpose |
|------|---------|
| **[Vercel](https://vercel.com/)** | Deployment and hosting platform |
| **[Node.js](https://nodejs.org/)** | JavaScript runtime environment |
| **[pnpm](https://pnpm.io/)** | Fast, disk space efficient package manager |

---

## 📂 Project Structure

```
exampro-cbt/
├── src/
│   ├── app/
│   │   ├── App.tsx                          # Main application router
│   │   └── components/
│   │       ├── LoginPage.tsx                # Authentication - Sign In
│   │       ├── CreateProfilePage.tsx        # Registration - Profile Creation
│   │       ├── SubjectSelectionPage.tsx     # Subject Selection (4 subjects)
│   │       ├── ExamSettingsPage.tsx         # Exam Configuration (Questions & Time)
│   │       ├── PreExamConfirmationPage.tsx  # Pre-Exam Countdown (60 seconds)
│   │       ├── MultiSubjectExamInterface.tsx # Main Exam Interface
│   │       ├── ResultPage.tsx               # Results & Corrections
│   │       ├── TopNavBar.tsx                # Exam Header Navigation
│   │       ├── SubjectsSidebar.tsx          # Subject Switcher Sidebar
│   │       ├── QuestionArea.tsx             # Question Display Area
│   │       ├── QuestionPalette.tsx          # Question Grid Navigator
│   │       └── BottomBar.tsx                # Exam Controls (Prev/Next/Submit)
│   ├── styles/
│   │   ├── theme.css                        # Global Tailwind theme
│   │   └── fonts.css                        # Font imports
│   └── index.tsx                            # Application entry point
├── public/                                  # Static assets
├── package.json                             # Dependencies
└── README.md                                # Project documentation
```

---

## 🎨 Design System

### Color Palette

```css
Primary Blue:      #1E3A8A  /* Navigation, buttons, accents */
Secondary Green:   #16A34A  /* Success, submit buttons */
Background White:  #FFFFFF  /* Main background */
Light Grey Panels: #F8FAFC  /* Card backgrounds */
Gradient Blue:     #E0E7FF  /* Decorative gradients */
Error Red:         #EF4444  /* Validation errors, compulsory tags */
```

### Typography
- **Font Family:** Inter (system-ui fallback)
- **Border Radius:** 10px (rounded-xl)
- **Shadows:** Soft, layered shadows for depth

---

## 🚦 Getting Started

### Prerequisites

- **Node.js** 16.x or higher
- **pnpm** (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/exampro-cbt.git
   cd exampro-cbt
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
pnpm build
# or
npm run build
```

---

## 📋 User Flow

```
1. Login / Register
   ↓
2. Subject Selection (Use of English + 3 more subjects)
   ↓
3. Exam Settings (Configure questions & time)
   ↓
4. Pre-Exam Confirmation (60-second countdown)
   ↓
5. Take Exam (4 subjects sequentially)
   ↓
6. View Results (Detailed corrections & performance)
```

---

## 📚 Subject Categories

### Sciences
Mathematics, Physics, Chemistry, Biology, Further Mathematics

### Languages
English Language, Use of English, Yoruba, Arabic

### Humanities
Literature, Government, History, Christian Religious Studies, Islamic Religious Studies

### Social Sciences
Economics, Commerce, Accounting, Marketing, Geography, Civic Education

### Vocational
Agriculture, Computer Science, Data Processing, Technical Drawing, Fine Arts, Music, Physical Education, Catering Craft Practices, Food and Nutrition

---

## 🤝 Acknowledgements

This project was built with amazing open-source technologies and platforms:

### Hosting & Deployment
- **[Vercel](https://vercel.com/)** - Zero-configuration deployment platform for modern web applications. Lightning-fast hosting with automatic HTTPS, global CDN, and seamless GitHub integration.

### Frontend Framework & Build Tools
- **[React](https://react.dev/)** - A JavaScript library for building user interfaces, maintained by Meta and the open-source community.
- **[TypeScript](https://www.typescriptlang.org/)** - Strongly typed programming language that builds on JavaScript, developed by Microsoft.
- **[Vite](https://vitejs.dev/)** - Next-generation frontend tooling with instant server start and lightning-fast HMR.

### Styling & UI
- **[Tailwind CSS](https://tailwindcss.com/)** - A utility-first CSS framework for rapidly building custom user interfaces.
- **[Lucide Icons](https://lucide.dev/)** - Beautiful & consistent icon pack with 1000+ open-source icons.

### Development Tools
- **[Node.js](https://nodejs.org/)** - JavaScript runtime built on Chrome's V8 JavaScript engine.
- **[pnpm](https://pnpm.io/)** - Fast, disk space efficient package manager.

### Design Inspiration
- **JAMB CBT** - Nigerian computer-based testing system that inspired the core UX/UI patterns
- **Modern Educational Platforms** - Contemporary exam interfaces that prioritize user experience

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Developer

Built with ❤️ by the ExamPro Team

---

## 📞 Support

For issues, questions, or contributions:
- 📧 Email: support@exampro.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/exampro-cbt/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/exampro-cbt/discussions)

---

## 🌟 Star this project

If you find this project useful, please consider giving it a ⭐ on GitHub!

---

<div align="center">
  <p>Built with TypeScript + React + Tailwind CSS</p>
  <p>Deployed on Vercel</p>
  <p>© 2026 ExamPro. All rights reserved.</p>
</div>
