# 📚 Bookify

## 📖 Description

A **Book Management System** that allows users to:

- ➕ Add new books  
- 📄 Get all books or a single book by ID  
- ✍️ Add reviews and ratings to books  
- ⭐ Calculate **average ratings per author**  
- 🏆 Fetch authors with the **highest average-rated books**  
- 📑 Support **pagination** for book listings  

This project is built as a **RESTful API** and documented using **Swagger (OpenAPI)**.

---

## 🚀 Features

- CRUD operations for books  
- Review & rating system  
- Author-based average rating calculation  
- Pagination support (page & limit)  
- Swagger API documentation  

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB & Mongoose**
- **Swagger / OpenAPI**

---

## 📂 Project Structure

```bash
project-root/
│
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── app.js
│
├── swagger/
│   └── swagger.json
│
├── package.json
├── .env
└── README.md

http://localhost:8080/api-doc-BookReviewManagement

| Method | Endpoint                  | Description                     |
| ------ | ------------------------- | ------------------------------- |
| POST   | /products                 | Add a new book                  |
| GET    | /products                 | Get all books (with pagination) |
| GET    | /products/:id             | Get a book by ID                |
| POST   | /products/:id/reviews     | Add review to a book            |
| GET    | /products/ratings/average | Top authors by average rating   |


👨‍💻 Author

Rohan Reddy

⭐ If you like this project

Give it a ⭐ on GitHub!
