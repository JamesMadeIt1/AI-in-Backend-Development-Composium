# Blog Post API with Authentication

A REST API built with Express, MongoDB, and Mongoose. It provides user registration and login, article CRUD endpoints, and Cloudinary-backed avatar and article image uploads.

## Requirements

- Node.js and npm
- MongoDB (local or hosted)

## Setup

Install dependencies:

```sh
npm install
```

Create a `.env` file in the project root:

```dotenv
PORT=3002
MONGODB_URL=mongodb://127.0.0.1:27017/authentication_basics
JWT_SECRET=replace-with-a-long-random-secret
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
CORS_ORIGIN=http://localhost:3002
```

`JWT_SECRET` is required to start the API. Set the three Cloudinary values to enable uploads; upload endpoints return `503` until configured. `PORT` defaults to `3002`. `MONGODB_URL` must point to a running MongoDB instance. Keep `.env` private; do not commit real credentials or secrets.

`CORS_ORIGIN` is optional. It accepts a comma-separated list of browser origins; requests from tools such as Postman are allowed.

## Run

Start the server:

```sh
npm start
```

Start in development mode with automatic restarts:

```sh
npm run dev
```

The server connects to MongoDB before listening on the configured port.

## API

The default base URL is `http://localhost:3002`.

## Deploy to Render

1. Push this repository to GitHub.
2. Create a MongoDB Atlas database and copy its connection string.
3. In Render, select **New > Blueprint** and connect this repository. Render reads `render.yaml`.
4. Enter the MongoDB Atlas connection string and Cloudinary credentials in the Render environment settings.
5. Deploy the service and wait for the `/health` check to return `200`.
6. Open the generated HTTPS URL in Postman and test `GET /health` or `GET /articles`.

The public service URL must be added to the final assignment submission.

For other Render setups, use:

```text
Build command: npm install
Start command: npm start
Health check: /health
```

### Users

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/signup` | Register a user |
| `POST` | `/login` | Log in and receive a JWT |
| `PUT` | `/users/avatar` | Upload or replace the authenticated user's avatar |

Signup body:

```json
{
  "Name": "Jane Doe",
  "Email": "jane@example.com",
  "Password": "a-secure-password"
}
```

Login body:

```json
{
  "Email": "jane@example.com",
  "Password": "a-secure-password"
}
```

### Articles

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/articles` | Create an article with up to five optional images |
| `GET` | `/articles` | List articles; accepts `page` and `limit` query parameters |
| `GET` | `/articles/:id` | Get an article by its MongoDB ID |
| `PUT` | `/articles/:id` | Update one or more article fields |
| `DELETE` | `/articles/:id` | Delete an article |

Creating an article and uploading an avatar require `Authorization: Bearer <token>` from `/login`. Article creation accepts either JSON (without images) or `multipart/form-data`. For multipart requests, use the `images` field for up to five images and include `Title`, `Content`, and optional `Author` as text fields. Each image must be 3 MB or smaller. Only JPEG, PNG, WebP, and GIF images are accepted; the server checks both the declared type and file signature. Images are stored in Cloudinary, and their secure URLs and Cloudinary public IDs are saved with the article. The authenticated user's name is used as the article author when available.

Example multipart form fields:

```json
{
  "Title": "An article title",
  "Content": "The article content must be at least twenty characters."
}
```

For `/users/avatar`, send a `multipart/form-data` request with a single `avatar` file field. The avatar image is saved on the user as `Avatar: { url, publicId }`; article image references are returned in the `Images` array. Article titles must be at least five characters and content at least twenty characters.

## Project layout

```text
index.js                 Server startup and database connection
src/
  Config/                Database and Cloudinary connections
  Controllers/           Request handlers
  Middlewares/           Authentication, upload, validation, logging, and error handling
  Models/                Mongoose models
  Routes/                Express routes
  Utils/                 Password hashing helpers
  Validators/             Request validation middleware
```

There is currently no automated test suite configured; `npm test` is a placeholder.
