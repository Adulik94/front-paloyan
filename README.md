# 📌 Frontend Test Task (React)

This project is an implementation of the **frontend test assignment** using **React**.  
The goal: build a responsive page based on Figma designs, implement a post list with search, and display post details in a modal popup.

---

## 🎯 Requirements (from task description)

- **Layout**

  - Sticky horizontal menu that hides after scrolling 200px and reappears when scrolling up.
  - Mobile menu with hamburger toggle (only on tablets/mobiles).
  - CSS-only submenu on hover.
  - Use `rem` for paddings/margins (except gaps between post columns — use `px`).
  - Retina image support with `srcset`.

- **Posts**

  - Responsive grid: 3 columns (desktop), 2 (tablet), 1 (mobile).
  - Distance between menu and posts: `3rem`.
  - Each post shows title, meta info, image, short description, and tags.

- **React functionality**

  1. Fetch posts from API:  
     👉 [https://cloud.codesupply.co/endpoint/react/data.json](https://cloud.codesupply.co/endpoint/react/data.json)
  2. Render posts as cards.
  3. Implement **search** (filter by title/description).
  4. On card click, show popup with **full post details** (title + description).
  5. Close popup by clicking outside or on close button.

- **Tech stack**
  - Functional components + React Hooks (`useState`, `useEffect`).
  - Plain CSS / Flexbox for layout (Tailwind optional).
  - Git for version control.

---

## 🛠️ Installation & Run

1. Clone repository:
   ```bash
   git clone https://github.com/yourusername/front-test-task.git
   cd front-test-task
   ```
