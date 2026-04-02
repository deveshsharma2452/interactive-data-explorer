# Interactive Data Explorer

A responsive single-page web application that allows users to browse and search products from a public API. This project demonstrates component-based architecture, API integration, and clean user interface design.

---

## 🚀 Features

- Fetches product data from a public API
- Displays items in a responsive grid layout
- Search functionality to filter products by title
- Loading state while fetching data
- Error handling with retry option
- Fully responsive design (mobile, tablet, desktop)
- Component-based architecture using React

---

## 🛠️ Technologies Used

- React.js (with Vite)
- JavaScript (ES6+)
- Tailwind CSS
- Public API: https://dummyjson.com/products

---

## 📁 Project Structure

src/
components/
SearchBar.jsx
ItemGrid.jsx
ItemCard.jsx
Loading.jsx
ErrorMessage.jsx
App.jsx
main.jsx
index.css



---

## ⚙️ Setup Instructions

1. Clone the repository

2. Navigate to the project folder

3. Install dependencies

4. Run the development server

5. Open in browser http://localhost:5173


---

## 🌐 API Used

This project uses the DummyJSON API:

https://dummyjson.com/products

It provides product data including title, image, description, price, and rating.

---

## 🧠 Key Architectural Decisions

### 1. Component-Based Architecture
The application is divided into reusable components:
- SearchBar: handles user input
- ItemGrid: displays list of items
- ItemCard: represents individual item
- Loading: shows loading state
- ErrorMessage: handles error state with retry option

### 2. State Management
React hooks are used:
- useState for managing UI and data state
- useEffect for API calls
- useMemo for efficient filtering

### 3. API Handling
- Fetch API is used for data retrieval
- Proper error handling is implemented
- Loading state ensures better user experience

### 4. Responsive Design
Tailwind CSS is used to create a responsive layout that adapts across devices.

---

## 📦 Deployment

The application is deployed using Vercel.

Live Link: <your-live-link>

---

## 🎥 Demo Video

A short demonstration video showcasing:
- UI and layout
- Search functionality
- Responsiveness
- Error handling

Video Link: <your-video-link>

---

## 📌 Conclusion

This project demonstrates the ability to build a clean, responsive, and maintainable frontend application using modern web technologies, with proper API integration and user experience considerations.

