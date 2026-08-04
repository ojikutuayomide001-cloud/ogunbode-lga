# Ogunbode LGA — Local Government Services Directory

## Project Overview

This is a multi-page website for **Ogunbode Local Government Area**, a fictional LGA in Lagos State, Nigeria. The website was developed as an NDII (National Diploma II) project demonstrating proficiency in HTML5, XML, JavaScript, and modern web development practices.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic page layout and structure |
| **CSS3** | Styling, responsive design, animations |
| **XML** | Structured data storage for news and departments |
| **JavaScript (ES6+)** | Dynamic data loading, DOM manipulation, interactivity |
| **DOMParser API** | Parsing XML data in the browser |
| **Fetch API** | Asynchronous data loading from XML files |
| **Google Maps Embed** | Location display on the Contact page |
| **HTML5 Audio** | Multimedia welcome speech feature |
| **Chrome DevTools** | Development, debugging, and testing |
| **GitHub** | Version control and hosting (GitHub Pages) |
| **Custom Domain** | Custom domain setup (ogunbodelga.gov.ng) |

---

## Project Structure

```
lga-website/
│
├── index.html                  # Homepage (main entry point)
├── css/
│   └── style.css               # Main stylesheet (all pages)
├── js/
│   └── main.js                 # Main JavaScript file
├── xml/
│   ├── news.xml                # News data feed (XML)
│   └── departments.xml         # Department data (XML)
├── images/
│   └── (placeholder images)    # Image assets
├── audio/
│   └── welcome-speech.mp3      # Chairman's welcome speech
├── pages/
│   ├── departments.html        # All departments listing
│   ├── news.html               # News feed with filtering
│   ├── services.html           # Government services
│   ├── about.html              # About the LGA
│   └── contact.html            # Contact information & form
├── README.md                   # This file
└── .gitignore                  # Git ignore file
```

---

## Features

### 1. Multi-Page Navigation
Six interconnected pages with consistent header, navigation, and footer.

### 2. XML-Powered Dynamic Content
- **News Feed**: Loaded dynamically from `xml/news.xml` using JavaScript Fetch API and DOMParser
- **Departments**: Loaded dynamically from `xml/departments.xml` using the same approach

### 3. JavaScript Interactivity
- Dynamic content loading from XML
- Category-based news filtering
- Contact form validation
- Scroll-based animations
- Mobile responsive menu
- Back-to-top button
- Real-time date display

### 4. Multimedia
- HTML5 Audio player for the Chairman's welcome speech
- Embedded Google Map on the contact page

### 5. Responsive Design
- Mobile-first approach with media queries
- Works on desktop, tablet, and mobile devices
- Hamburger menu for mobile navigation

### 6. Contact Form
- Client-side validation
- Email format checking
- Subject categorization
- Success/error notifications

---

## How to Run Locally

Since the project uses the Fetch API to load XML files, you need to run it on a local server:

```bash
# Using Python (recommended)
cd lga-website
python3 -m http.server 8000

# Then open: http://localhost:8000
```

Or use any other local server:
- VS Code Live Server extension
- `npx serve`
- XAMPP/WAMP

---

## Deployment (GitHub Pages)

1. Create a new repository on GitHub
2. Push the project files
3. Go to Settings → Pages
4. Select `main` branch as source
5. Your site will be live at `https://yourusername.github.io/lga-website/`

### Custom Domain Setup

1. Purchase domain: `ogunbodelga.gov.ng`
2. Go to GitHub repository → Settings → Pages → Custom Domain
3. Enter your custom domain
4. Update DNS records at your domain registrar:
   - Create a CNAME record pointing to `yourusername.github.io`
5. Enable "Enforce HTTPS" in GitHub Pages settings

---

## Pages Description

| Page | Description |
|---|---|
| **Home** | Hero section, welcome speech with audio, department preview, latest news, statistics |
| **Departments** | Full listing of all 12 government departments (loaded from XML) |
| **News** | Complete news feed with category filtering (loaded from XML) |
| **Services** | 9 government services with details, fees, and processing times |
| **About** | History, mission, vision, values, governing council |
| **Contact** | Contact form, office hours, emergency numbers, Google Map |

---

## Student Information

- **Project**: Local Government Services Directory
- **Course**: National Diploma II (NDII)
- **Institution**: [Your Institution Name]
- **Year**: 2026

---

## Credits

This project was developed as an academic exercise demonstrating web development skills.
All content is fictional and created for educational purposes.

---

&copy; 2026 Ogunbode Local Government Area — ICT Department
