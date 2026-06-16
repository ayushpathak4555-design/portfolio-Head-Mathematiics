# Faculty Portfolio Platform: Dr. P. K. Srivastava

A highly interactive, accessible, and mathematically rich portfolio platform for **Dr. P. K. Srivastava** (Associate Professor & Head, Department of Mathematics, IIT Patna)[cite: 1]. This platform serves as a comprehensive digital hub for academic profiles, research publications, student mentorship tracking, and dynamic mathematical simulations[cite: 1].

---

## 🚀 Key Features

### 💻 UI Navigation & Layout
* **Sticky Top Navigation:** A responsive navigation bar containing the IIT Patna Emblem, faculty name (`Dr. P. K. Srivastava`), a global search bar, and dynamic navigation links (Home, About, Research, Portfolio, Contact)[cite: 1].
* **Smooth Scroll Progress Bar:** A top-aligned fixed layout progress bar (`ScrollProgressBar`) animated using Framer Motion (`useScroll` and `useSpring`) that fills horizontally as the user scrolls down[cite: 1].
* **Interactive Sidebar Section Dots (`SectionDots`):** Floating navigation indicators on the right side of the screen (hidden on mobile) showing the active section based on the current viewport position[cite: 1].
* **Campus Footer (`CampusFooter`):** A custom styled footer containing the IITP Emblem, custom architectural SVG motifs (`AdminBuilding`), an automated dynamic date object (`new Date().getFullYear()`), and a quick "Scroll to top" floating button[cite: 1].
* **Mobile Menu Overlay:** A mobile-toggleable overlay panel managed via state (`mobileMenuOpen`) to show structural links on smaller viewports[cite: 1].

### 🔍 Advanced Search & Accessibility
* **Fuzzy Search Engine (`fuzzyScore`):** A built-in filtering utility that calculates matching string distances, indexes textual information, and provides strict matching bonuses for text matching after delimiters like spaces or punctuation.
* **Command Palette (`CommandPalette`):** A global keyboard shortcut container triggered via `Ctrl + K` or `Cmd + K`. It supports keyboard arrow navigation (`ArrowUp`/`ArrowDown`), programmatic result scrolling, fuzzy query grouping (Research, Publication, Award, Student, Navigation), and text matches highlighters (`Highlighted`)[cite: 2].
* **Dynamic Theme Toggle (Dark Mode):** Integrated theme selector utilizing React Context (`DarkModeContext`) that alternates styling configurations programmatically across components through `useDark()`[cite: 2].

### 📊 Data Representation & Mathematical Diagrams
The interface contains direct vector-graphic mathematical simulations rendered without stock image assets:
* **SIR Epidemiology Diagram (`SIREpidemiologyDiagram`):** Simulates a differential equation-driven Susceptible-Infected-Recovered compartmental line graph path with custom $\beta$ and $\gamma$ inline arrow annotations.
* **Hopf Bifurcation Phase Diagram (`PhaseDiagram`):** Displays vector phase fields mapping dynamic spirals alongside stable limit cycles, continuous vector grids, and markers identifying unstable equilibrium points.
* **Predator-Prey Oscillations Diagram (`PredatorPreyDiagram`):** Maps cyclical population variations illustrating fear-driven dampening effects, complete with nested mini phase plane panels.
* **HIV Within-Host Dynamics Diagram (`HIVDiagram`):** Simulates viral load versus CD4+ T-cell trajectories specifying an optimized Antiretroviral Therapy (ART) window.
* **Optimal Control Frontier Diagram (`OptimalControlDiagram`):** Simulates Pareto cost-efficacy constraints comparing mathematical controls such as vaccination, quarantine, screening, and treatment.
* **Coding Theory Construction Lattice (`CodingTheoryDiagram`):** A structured visual flowchart depicting Boolean functions mapping down to Complete Complementary Codes (ZCCS).

### ⚡ Interactive Components & Visual Effects
* **Dynamic Count-Up Counter (`useCountUp`):** A custom hook triggered when a metric card enters the visible screen area (`useInView`), rendering metrics (e.g., journal papers, graduates) using smooth ease-out cubic animation.
* **Flipping Research Area Cards (`FlipResearchCard`):** Double-sided layout cards using CSS 3D perspectives (`perspective-1000`) and Framer Motion 3D axis rotates (`rotateY`). Clicking a card flips it to show deep project descriptions.
* **Deterministic SVG Student Avatar Generator (`StudentAvatar`):** A color-hash system that reads a student's name, generates a unique, reproducible background configuration from an internal palette (`AVATAR_PALETTES`), and calculates initials.
* **Dynamic Interactive Detail Modal Box (`DetailModal`):** Accessible via publication timeline components or search results. Listens for external keyboard cancellation parameters (`Escape`) and contains layout fields for publications, awards, or student profiles.
* **Dynamic Rotating Banner Carousel:** Rotates text slides showcasing major research topics at 5-second intervals via `setInterval` hooks.

### 🗄️ Core Data Structure Ecosystem
The architecture maps raw array metrics straight into presentation layers:
* **Core Bio Profiles:** Aggregates administrative data tracking leadership designations (e.g., Associate Professor & Head, Chair of MEPI Subgroup of the Society for Mathematical Biology).
* **Experience Progression Log:** Array mapping structural history from PhD/PostDoc milestones to institutional leadership chairs.
* **Systemized Scholarly Database:** Houses 65 structured publication nodes indexing authors, operational titles, release timelines, structural configurations (`journal` vs `conference`), and publisher entities.
* **Academic Mentorship Tree:** Segmented structural trees classifying operational progress levels (Ongoing, Thesis Submitted, Placed Alumni) across PhD, M.Tech, and M.Sc grad levels.

---

## 🛠️ Technology Stack

* **Frontend Framework:** React.js[cite: 1, 2]
* **Animation & Motion:** Framer Motion (`useScroll`, `useSpring`, `useInView`)[cite: 1]
* **Styling:** Tailwind CSS & CSS 3D Transforms[cite: 1]
* **State Management:** React Context (`DarkModeContext`)[cite: 2]
* **Graphics:** Native Inline Vector SVGs[cite: 1]

---

## 📥 Getting Started

### Prerequisites
Ensure you have **Node.js** (v18+ recommended) and **npm** or **yarn** installed.

