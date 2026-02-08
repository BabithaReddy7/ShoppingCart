# E-Commerce Shopping Cart Application

A full-stack e-commerce application with user authentication, product catalog, shopping cart, and order management. Built with React, Node.js, Express, and MongoDB.

## Features

- **User Authentication**: Secure user registration and login with JWT tokens
- **Single-Device Session**: Restricts users to be logged in on only one device at a time
- **Product Catalog**: Browse and search through available products
- **Shopping Cart**: Add products to cart, update quantities, and remove items
- **Order Management**: Place orders and view order history
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful, gradient-based design with smooth animations

## Tech Stack

### Frontend
- **React**: Modern JavaScript library for building user interfaces
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Axios**: Promise-based HTTP client for API requests
- **React Router**: Declarative routing for React applications

### Backend
- **Node.js**: JavaScript runtime built on Chrome's V8 JavaScript engine
- **Express**: Fast, unopinionated, minimalist web framework for Node.js
- **MongoDB**: NoSQL, document-oriented database
- **Mongoose**: MongoDB object modeling tool designed to work in an asynchronous environment
- **JWT**: JSON Web Tokens for secure authentication
- **bcryptjs**: Library to help you hash passwords

## Project Structure
/shopping-cart-app
├── /backend
│ ├── /models
│ │ ├── User.js
│ │ ├── Item.js
│ │ ├── Cart.js
│ │ └── Order.js
│ ├── /middleware
│ │ └── auth.js
│ ├── /routes
│ │ ├── userRoutes.js
│ │ ├── itemRoutes.js
│ │ ├── cartRoutes.js
│ │ └── orderRoutes.js
│ ├── server.js
│ ├── .env
│ └── package.json
├── /frontend
│ ├── /src
│ │ ├── /components
│ │ │ ├── Login.jsx
│ │ │ ├── ItemList.jsx
│ │ │ ├── Cart.jsx
│ │ │ ├── OrderHistory.jsx
│ │ │ ├── Navbar.jsx
│ │ │ └── Modal.jsx
│ │ ├── /context
│ │ │ └── AuthContext.jsx
│ │ ├── /api
│ │ │ └── api.js
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── index.html
│ ├── package.json
│ ├── tailwind.config.js
│ ├── postcss.config.js
│ └── vite.config.js
├── .gitignore
└── README.md

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (installed and running)

### Backend Setup

1. Clone the repository:
   git clone https://github.com/yourusername/your-repo-name.git
   cd your-repo-name/backend
2. Install dependencies:
   npm install
3. Create a .env file in the backend directory with the following variables
   MONGODB_URI=mongodb://localhost:27017/shopping-cart
   JWT_SECRET=your_jwt_secret_key_here
   PORT=5000
4. Start the backend server
   npm run dev

###  Frontend Setup

1. Navigate to the frontend directory
   cd ../frontend
2. Install dependencies
   npm install
3. Start the frontend server
   npm run dev
