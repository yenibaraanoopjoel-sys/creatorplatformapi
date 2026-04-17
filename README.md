# Creator Platform

A full-stack social media platform for creators to share their work.

## Project Structure

- **server/** - Express.js backend API
- **client/** - React frontend

## Features

- User authentication (register/login)
- Create and share posts
- Like posts
- Leave comments
- Follow/unfollow users
- User profiles

## Environment Variables

Create a `.env` file in the `server/` directory:

```
DATABASE_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
PORT=5000
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Installation

### Backend
```bash
cd server
npm install
npm run dev
```

### Frontend
```bash
cd client
npm install
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post
- `GET /api/posts/:id` - Get single post
- `POST /api/posts/:id/like` - Like post
- `POST /api/posts/:id/comment` - Add comment

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user
- `POST /api/users/:id/follow` - Follow user

## Deployment

Deployed on Render - Visit the live application at the Render URL.
# creatorplatformapi
