Pagination: GET /api/users?page=1&limit=10
Search :  GET /api/users?page=1&limit=10
Filter :  GET /api/users?role=admin
Combined : GET /api/users?page=1&limit=5&search=rahul&role=admin


# Node.js RBAC Backend API

Backend API built using:

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication
- Role Based Access Control (RBAC)
- Multer Image Upload
- Express Validator

---

# Features

- User Registration
- User Login
- JWT Authentication
- Role Based Authorization
- Admin/User Roles
- User CRUD
- Post CRUD
- Image Upload
- Pagination
- Search Filter

---

# Project Structure

```txt
project/
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── validations/
├── uploads/
│
├── app.js
├── server.js
└── .env
```

---

# Installation

```bash
npm install
```

---

# Run Project

```bash
npm run dev
```

---

# Environment Variables

Create `.env`

```env
PORT=5000

DB_HOST=localhost
DB_NAME=test
DB_USER=root
DB_PASSWORD=

JWT_SECRET=mysecretkey
```

---

# Authentication

Pass JWT token in header:

```http
Authorization: Bearer YOUR_TOKEN
```

---

# BASE URL

```http
http://localhost:5000/api
```

---

# AUTH APIs

---

## 1. Register User

### Endpoint

```http
POST /auth/register
```

### Request (form-data)

| Key | Type |
|---|---|
| name | text |
| email | text |
| password | text |
| image | file |

### Example Response

```json
{
  "message": "User registered",
  "user": {
    "id": 1,
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "role": "user",
    "image": "17111111-profile.png"
  }
}
```

---

## 2. Login User

### Endpoint

```http
POST /auth/login
```

### Request

```json
{
  "email": "rahul@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "token": "JWT_TOKEN"
}
```

---

# USER APIs

---

## 1. Create User (Admin Only)

### Endpoint

```http
POST /users
```

### Headers

```http
Authorization: Bearer TOKEN
```

### Request

```json
{
  "name": "John",
  "email": "john@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

### Response

```json
{
  "id": 2,
  "name": "John",
  "email": "john@gmail.com",
  "role": "admin"
}
```

---

## 2. Get Users

### Endpoint

```http
GET /users?page=1&limit=5&search=rahul&role=admin
```

### Query Params

| Param | Description |
|---|---|
| page | current page |
| limit | records per page |
| search | search by name/email |
| role | filter by role |

### Response

```json
{
  "totalUsers": 10,
  "currentPage": 1,
  "totalPages": 2,
  "users": []
}
```

---

## 3. Get Single User

### Endpoint

```http
GET /users/1
```

### Response

```json
{
  "id": 1,
  "name": "Rahul",
  "email": "rahul@gmail.com"
}
```

---

## 4. Update User

### Endpoint

```http
PUT /users/1
```

### Request

```json
{
  "name": "Updated Name"
}
```

### Response

```json
{
  "message": "User updated"
}
```

---

## 5. Delete User

### Endpoint

```http
DELETE /users/1
```

### Response

```json
{
  "message": "User deleted"
}
```

---

# POST APIs

---

## 1. Create Post

### Endpoint

```http
POST /posts
```

### Request

```json
{
  "title": "Node.js Post",
  "content": "This is content"
}
```

### Response

```json
{
  "message": "Post created",
  "post": {}
}
```

---

## 2. Get Posts

### Endpoint

```http
GET /posts?page=1&limit=5&search=node
```

### Response

```json
{
  "totalPosts": 5,
  "currentPage": 1,
  "posts": []
}
```

---

## 3. Get Single Post

### Endpoint

```http
GET /posts/1
```

### Response

```json
{
  "id": 1,
  "title": "Node.js",
  "content": "Post content"
}
```

---

## 4. Update Post

### Endpoint

```http
PUT /posts/1
```

### Response

```json
{
  "message": "Post updated"
}
```

---

## 5. Delete Post

### Endpoint

```http
DELETE /posts/1
```

### Response

```json
{
  "message": "Post deleted"
}
```

---

# Role Based Access

| Role | Access |
|---|---|
| Admin | Full Access |
| User | Limited Access |

---

# Pagination Example

```http
GET /users?page=1&limit=10
```

---

# Search Example

```http
GET /users?search=rahul
```

---

# Filter Example

```http
GET /users?role=admin
```

---

# Technologies Used

- Node.js
- Express.js
- Sequelize
- MySQL
- JWT
- Multer
- Express Validator
- bcryptjs

---

# Author

Rahul Bhojak