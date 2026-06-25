# Personalize Portfolio with GitHub Projects

We will personalize your portfolio by integrating the high-quality repositories from your GitHub (`hellokitty09`) and building dedicated, beautifully animated project pages for them.

## User Review Required

> [!IMPORTANT]
> Since this is a single-page scrolling experience (using Lenis), adding traditional separate pages via a router can disrupt the smooth flow. 
> **My Proposal:** Instead of navigating away to a new URL, we build a **full-screen immersive overlay** for the project pages. When you click a project, the page expands smoothly over the screen, maintaining the high-end editorial feel without breaking the smooth scroll. 
> Please confirm if this approach is okay!

## Proposed Changes

### 1. Personalize Hero & About Sections
- **Hero.jsx / About.jsx:** We will update the copy to reflect your actual expertise found in your repositories: Full-Stack Development, AI/Machine Learning (Crop Detection, SynthCity), Blockchain/Web3 (Hyperledger Cacti/Fablo, SynthCity), and UI/UX (Boooks).

### 2. Update Projects List
- **Projects.jsx:** We will update the `FlowingMenu` to feature your top 5 high-quality repositories:
  - **Boooks:** Premium social reading companion.
  - **SynthCity Protocol:** Autonomous AI Prediction Protocol on Base Sepolia.
  - **Fablo:** Hyperledger Fabric network generator.
  - **Crop-Detection:** AI model for vegetation detection.
  - **Zulip:** Open-source team chat contributions.

### 3. Build Project Page Overlay
- **ProjectPage.jsx (NEW):** A sleek, dark-mode full-screen component that renders when a project is selected.
  - Features huge typography, clean layout, and a smooth `framer-motion` entrance.
  - Contains sections for "Overview", "Tech Stack", and "Links" (GitHub, Live Demo).
  - A prominent "Close" button to smoothly return to the main scrolling portfolio.

### 4. Wire it all up
- **App.jsx / Projects.jsx:** Add React state to track the `activeProject`. If `activeProject` is set, render the `ProjectPage` overlay on top of the main content with `AnimatePresence`.

## Verification Plan

### Automated Tests
- Run `npm run dev` to ensure no compile errors and framer-motion animations function correctly.

### Manual Verification
- Scroll to Projects section.
- Click a project from the FlowingMenu.
- Verify the immersive Project Page overlay opens smoothly.
- Verify closing the page returns seamlessly to the exact scroll position.
- Ensure all copy accurately reflects your GitHub profile.
