# Hacker Portfolio Template
[![Ask DeepWiki](https://devin.ai/assets/askdeepwiki.png)](https://deepwiki.com/Nikhileswar21/hacker-portfolio-template)

A modern, responsive, hacker-themed portfolio website template built with React, Vite, and Tailwind CSS. This single-page application features a terminal-style aesthetic with smooth scrolling, elegant animations, and a clean, component-based structure.

## Features

-   **Hacker Aesthetic:** Dark, terminal-like design with a monospace font and green accent colors.
-   **Modern Tech Stack:** Built with React, Vite, and TypeScript for a fast and type-safe development experience.
-   **Responsive Design:** Looks great on all devices, from desktops to mobile phones.
-   **Smooth Animations:** Engaging user experience with animations powered by Framer Motion (`motion/react`) that trigger on scroll.
-   **Component-Based:** Organized into reusable React components for easy customization.
-   **Pre-built UI Components:** Includes a comprehensive set of UI components based on shadcn/ui and Radix UI primitives.
-   **Pre-defined Sections:** Comes with Home, About, Skills, Projects, and Contact sections ready to be filled with your information.

## Sections Overview

-   **Home:** A captivating intro with a "Welcome" message that types itself out, simulating a terminal command.
-   **About:** A space to introduce yourself and highlight key stats like years of experience and number of projects.
-   **Skills:** A visually appealing section to display your technical skills and proficiency levels using animated progress bars.
-   **Projects:** A grid-based gallery to showcase your featured projects with descriptions, tech stacks, and links to GitHub or live demos.
-   **Contact:** An interactive contact form and direct links to your social profiles (Email, GitHub, LinkedIn, etc.).

## Tech Stack

-   **Framework:** [React](https://reactjs.org/)
-   **Build Tool:** [Vite](https://vitejs.dev/)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Animation:** [Framer Motion](https://www.framer.com/motion/)
-   **UI:** [Radix UI](https://www.radix-ui.com/)

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and customization.

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18.x or higher)
-   npm, pnpm, or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/nikhileswar21/hacker-portfolio-template.git
    cd hacker-portfolio-template
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    ```

3.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The application will be available at `http://localhost:3000`.

4.  **Build for production:**
    ```sh
    npm run build
    ```
    This command will generate a `build` directory with the optimized, static files for deployment.

## Customization

To make this portfolio your own, you'll need to edit the content within the `src/components/` directory.

-   **`Home.tsx`**: Change the welcome text, role, and passion constants.
-   **`About.tsx`**: Update the paragraphs to tell your story. Modify the stats (Experience, Projects, etc.).
-   **`Skills.tsx`**: Edit the `skillCategories` array to reflect your personal skills and proficiency levels.
-   **`Projects.tsx`**: Replace the placeholder project data in the `projects` array with your own work, including titles, descriptions, tech stacks, and links.
-   **`Contact.tsx`**: Update the `socialLinks` array with your personal social media and email links. You will also need to configure the form submission logic in the `handleSubmit` function.
-   **`Navigation.tsx`**: The navigation items are generated automatically. If you add, remove, or rename sections, remember to update the `navItems` array and the main `App.tsx` layout.
