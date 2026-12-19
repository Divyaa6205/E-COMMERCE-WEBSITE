# E-Commerce Website (MERN Stack)

A full-stack e-commerce web application built with React, Node.js, Express, and MongoDB.
The project is divided into three separate modules: a customer storefront (`frontend`),
an admin dashboard (`admin`), and a REST API server (`backend`).

## Project Structure


E-COMMERCE-WEBSITE/
├── admin/       # Admin panel to manage products
├── backend/     # Node.js, Express & MongoDB REST API
└── frontend/    # React customer storefront

Features
Browse products by category (Men, Women, Kids)
Product detail pages with related items
Shopping cart management
User signup and login authentication
Admin panel for adding and managing products


Tech Stack
Frontend & Admin: React, CSS, JavaScript

Backend: Node.js, Express.js

Database: MongoDB

How to Run Locally
1 Clone the repository

Bash
git clone [https://github.com/Divyaa6205/E-COMMERCE-WEBSITE.git](https://github.com/Divyaa6205/E-COMMERCE-WEBSITE.git)
cd E-COMMERCE-WEBSITE

2  start baceknd
cd backend
npm install
# Create a .env file with your MongoDB URI and port
npm start
3 start the frontend
cd frontend
npm install
npm start

4 Start the Admin Panel
cd admin
npm install
npm run dev
