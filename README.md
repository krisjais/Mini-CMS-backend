# Mini CMS Backend

## Description
A backend application for a manageable Content Management System (CMS). Built with Node.js, Express, and MongoDB, this backend gives you the capability to handle all typical CRUD (Create, Read, Update, Delete) operations for managing articles.

## Requirements
- **Node.js**: v14 or higher recommended
- **MongoDB**: Running locally or via a cloud provider like MongoDB Atlas
- **npm** or **yarn**

## Dependencies
- **Express.js**: Fast, unopinionated, minimalist web framework for Node.js
- **Mongoose**: Elegant MongoDB object modeling for Node.js
- **Cors**: Middleware to enable Cross-Origin Resource Sharing
- **Dotenv**: Module that loads environment variables from a `.env` file

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Environment Variables:**
   Create a `.env` file in the root directory and add your MongoDB connection string and optional port:
   ```env
   MONGO_URL=your_mongodb_connection_string_here
   ```

3. **Start the server:**
   ```bash
   # Start with nodemon (development mode)
   npx nodemon server.js
   
   # Or start conventionally
   node server.js
   ```

## APIs

The server will typically run on `http://localhost:3001` (or whatever port is provided in the development environment).

### Health Check
- **`GET /`**
  - **Description**: Verifies that the server and API are up and running.
  - **Response**: `Mini CMS API is running 🚀`

### Articles API

- **`GET /articles`**
  - **Description**: Retreives a list of all existing articles.
  - **Response**: Details of all article documents in the database.

- **`GET /articles/:id`**
  - **Description**: Gets a specific article utilizing its uniquely assigned ID.
  - **Response**: Returns the requested article object, or a 404 error if it doesn't exist.

- **`POST /articles`**
  - **Description**: Creates a new article in the database.
  - **Body Format**: Expects a JSON payload containing the relevant fields defined in your Article model (such as `title` and `content`).
  - **Response**: Returns the newly created article.

- **`PUT /articles/:id`**
  - **Description**: Modifies and updates an existing article found by its ID.
  - **Body Format**: A JSON payload comprised of the updated article details.
  - **Response**: Returns the updated version of the article object.

- **`DELETE /articles/:id`**
  - **Description**: Entirely removes a specific article by its ID.
  - **Response**: Returns a success message detailing the removal (`{ message: "Article deleted" }`).
