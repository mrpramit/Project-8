# Tutorials Freak - E-Learning Landing Page

A modern, responsive, and interactive e-learning platform landing page completely built from a Figma design. 

![Screenshot of the website](images/app_mockup.jpg) <!-- Update this path if you add a real screenshot of the site -->

## 🚀 Live Demo
*(Add your hosted live link here, e.g., Vercel or GitHub Pages)*

## ✨ Features
- **Pixel-Perfect Design:** Faithfully translated from a professional Figma mockup.
- **Fully Responsive:** Built with a mobile-first approach using Bootstrap 5, ensuring it looks fantastic on mobile, tablet, and desktop screens.
- **Interactive Animations:** Features custom CSS hover animations, floating UI elements, and a dynamic hero section.
- **Functional Email Form:** Integrated with **EmailJS** to send real emails directly from the frontend without needing a backend server!
- **Modern UI Components:** Includes custom-styled accordions (FAQs), sticky navigation, and animated social media links.
- **Optimized Assets:** Uses local images and modern FontAwesome/Bootstrap icons for fast loading.

## 🛠️ Built With
- **HTML5**
- **CSS3** (Custom variables, animations, UI styling)
- **JavaScript** (Vanilla JS for form validation and EmailJS integration)
- **Bootstrap 5** (Grid layout and responsive components)
- **EmailJS** (Frontend email delivery API)

## 💻 Getting Started

To get a local copy up and running, follow these simple steps:

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge).
- A basic code editor (like VS Code).

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/mrpramit/Project-8.git
   ```
2. Navigate to the project directory:
   ```bash
   cd Project-8
   ```
3. Open `index.html` in your browser.

## 📧 EmailJS Setup (For Developers)
The "Get App Download Link" form is wired up with EmailJS to send a portfolio link. If you fork this repository and want to configure it for yourself:
1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Create an Email Service and an Email Template.
3. Update `js/script.js` with your own `serviceID` and `templateID`.
4. Update the `emailjs.init("YOUR_PUBLIC_KEY")` snippet in `index.html` with your personal Public Key.

## 👨‍💻 Author
**Pramit**
- Portfolio: [https://my-port-folio-tau-lilac.vercel.app/](https://my-port-folio-tau-lilac.vercel.app/)
- GitHub: [@mrpramit](https://github.com/mrpramit)

## 📄 License
This project is open-source and available under the MIT License.
