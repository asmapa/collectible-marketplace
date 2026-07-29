# Collectora - Collector Marketplace

## Overview

Collectora is a React-based marketplace for collectors to discover, manage, and showcase collectible items such as trading cards, comics, coins, vintage items, and action figures.

---

## Setup Instructions

### Prerequisites

- Node.js (v18 or later)
- npm

### Installation

```bash
git clone <repository-url>
cd collectora
npm install
npm run dev
```

The application will run at:

```
http://localhost:5173
```

---

## Assumptions Made

- Product data is loaded from a local `products.json` file using Axios.
- User authentication is not implemented.
- All data is mock data for demonstration purposes.
- Estimated values are mock values.
- Collections are stored using React Context and are not persisted after page refresh.
- No backend or database is used.

---

## Libraries Used

- React
- React Router DOM
- Axios
- Tailwind CSS
- Lucide React

---

## Features Implemented

### Marketplace

- Browse collectibles
- Search products
- Filter by category
- Filter by condition
- Sort products
- Product details page

### Collection Management

- Owned collection
- Wishlist
- Add items to collections
- Remove items from collections
- Duplicate prevention

### User Experience

- Empty states
- Missing image fallback
- Responsive UI
- Shared state using React Context
- Loading state while fetching products
- Error handling for failed product loading

---

## Folder Structure

```
src/
 ├── components/
 ├── context/
 ├── data/
 ├── pages/
 ├── services/
 ├── assets/
 └── App.jsx
```

---

## Future Improvements

- Backend integration
- User authentication
- Persistent collections
- Real-time marketplace updates
- Product selling workflow
- Community feed