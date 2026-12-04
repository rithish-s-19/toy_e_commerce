# ToyJoy backend

The Express API stores toys, users, and tasks in MongoDB through Mongoose.

## Run locally

1. Copy `.env.example` to `.env` and set `MONGO_URI` to your MongoDB connection string. `MONGODB_URI` is also supported.
2. From the repository root, run `npm install --prefix backend`.
3. Start the API with `npm --prefix backend run dev`.
4. Start the React app with `npm --prefix frontend run dev`. Vite proxies `/api` requests to `http://localhost:5000`.

The server does not start if MongoDB is not configured or cannot be reached.

## API

| Resource | Routes |
| --- | --- |
| Toys | `GET /api/toys`, `POST /api/toys`, `GET /api/toys/:id`, `PUT/PATCH /api/toys/:id`, `DELETE /api/toys/:id` |
| Users | `GET /api/users`, `POST /api/users`, `GET /api/users/:id`, `PUT/PATCH /api/users/:id`, `DELETE /api/users/:id` |
| Tasks | `GET /api/tasks`, `POST /api/tasks`, `GET /api/tasks/:id`, `PUT/PATCH /api/tasks/:id`, `DELETE /api/tasks/:id`, `POST /api/tasks/:id/attachment` |

Request bodies are restricted to each resource's supported fields and validated by the Mongoose schemas. The `ToyJoy API.postman_collection.json` collection exercises toy CRUD against `http://localhost:5000`.

### Authentication

Set `JWT_SECRET` in `backend/.env`. Configure `NODE_ENV=production` when deployed over HTTPS.

| Authentication route | Purpose |
| --- | --- |
| `POST /api/users/register` | Register a user and set an HTTP-only JWT cookie |
| `POST /api/users/login` | Verify email/password and set an HTTP-only JWT cookie |
| `GET /api/users/profile` | Retrieve the authenticated user's profile |
| `POST /api/users/logout` | Clear the JWT cookie |

### Task image attachments

Configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `backend/.env`. Send a `multipart/form-data` request to `POST /api/tasks/:id/attachment` with one image in the `attachment` field. JPEG, PNG, GIF, and WebP files up to 5 MB are accepted. The response includes the task's `attachmentUrl`, saved as Cloudinary's HTTPS `secure_url` in MongoDB.
