# 🏆 Collectible Marketplace

A modern and responsive React web application built as part of a **React Web Developer Internship Assignment**. The platform enables collectors to discover collectibles, browse community posts, and organize their personal collections through an intuitive user interface.

---

## 📖 Overview

The application is divided into three core modules:

- 🛍️ Marketplace
- 🌐 Community Feed
- 📦 My Collection

It demonstrates reusable React components, client-side routing, state management, responsive layouts, loading/error handling, and thoughtful user experience.

---

## ✨ Features

### 🛍️ Marketplace

- Browse collectible listings
- Search products by title
- Filter by category
- Filter by condition
- Sort by price and newest
- Product details page
- Add items to Collection
- Add items to Wishlist
- Prevent duplicate additions
- Responsive product grid

---

### 🌐 Community Feed

- Browse community posts
- Search posts
- Filter by category
- Like posts
- Save posts
- View post details

---

### 📦 My Collection

Includes three default collections:

- ✅ Owned
- ❤️ Wishlist
- 💰 Selling

Features:

- View collection items
- Search items
- Filter items
- Sort items
- Remove items
- Move items between collections
- Display date added
- Mock estimated value

---

## 🧠 Logical Features Implemented

- Prevent duplicate items in collections
- Helpful empty states
- Search result messages
- Loading indicators while fetching data
- Error handling for failed API requests
- Missing image fallback handling
- Responsive navigation
- Maintains selected filters while navigating
- User-friendly interactions

---

## 🚀 Tech Stack

- React
- React Router DOM
- Axios
- Tailwind CSS
- Lucide React
- Vite

---

## 📂 Project Structure

```
src/
│
├── components/
├── context/
├── pages/
├── assets/
├── data/
├── App.jsx
└── main.jsx
```

---

## ⚙️ Setup Instructions

### Clone the repository

```bash
git clone https://github.com/asmapa/collectible-marketplace.git
```

### Navigate to the project

```bash
cd collectible-marketplace
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

## 📁 Mock Data

Product data is loaded from a local `products.json` file using **Axios**.

No backend or authentication is required.

---

## 📋 Assumptions

- Product data is mocked using JSON.
- Estimated values are mock values.
- User authentication is not included.
- Community interactions are simulated.
- Collection management is handled on the client side.
- Data persistence uses browser storage where applicable.

---

## 🌟 Additional Features Implemented

- Responsive design for mobile, tablet, and desktop
- Reusable UI components
- React Context API for state management
- Clean component-based architecture
- Loading states
- Error states
- Empty state illustrations/messages
- Duplicate prevention
- Missing image handling
- Smooth navigation with React Router

---

## 🎯 Design Goals

This project focuses on:

- Clean and modern UI
- Responsive layouts
- Reusable components
- Maintainable code structure
- Production-like user experience
- Accessibility and usability

---

## 🔮 Future Improvements

- Backend integration
- User authentication
- Persistent database
- Infinite scrolling
- Dark mode
- Skeleton loaders
- Lazy-loaded images
- Real-time community updates
- Notifications
- Advanced filtering

-----
**Video** : https://drive.google.com/file/d/1GnJXn-YF-4O0RgmifDhwvcmEELxIX035/view?usp=sharing

## 👩‍💻 Author

**Asma P A**

B.Tech Computer Science Engineering

GitHub: https://github.com/asmapa

---

## 📜 License

This project was developed solely for the React Web Developer Internship Assignment and is intended for educational and evaluation purposes.
