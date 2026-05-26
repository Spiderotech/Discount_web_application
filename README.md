# Discount App Web Client

React web application for the Discount App Project. It includes the public user experience, admin dashboard, and seller dashboard.

## Stack

- React 18
- TypeScript
- Vite
- React Router
- Redux Toolkit
- Redux Persist
- Axios
- Tailwind CSS
- React Hook Form
- Yup

## Setup

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Default development URL:

```text
http://localhost:5173
```

## Build

```bash
npm run build
```

Build output:

```text
dist
```

## Preview Build

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Main Routes

```text
/             User homepage
/*            User pages
/admin        Admin login
/admin/*      Admin dashboard
/sellers      Seller login
/sellers/*    Seller dashboard
```

## API Configuration

Current API constants:

```text
src/Modules/User/Utils/constant.ts
src/Modules/Admin/Utils/constant.ts
src/Modules/Seller/Utils/constant.ts
```

Current local API URLs:

```text
http://localhost:3000/api/v1/user
http://localhost:3000/api/v1/admin
http://localhost:3000/api/v1/seller
```

Before hosting, replace these with the hosted backend API URL.

## Folder Structure

```text
Clientapp
|-- index.html
|-- package.json
|-- README.md
|-- WEB_APP_DOCUMENTATION.md
|-- vite.config.ts
`-- src
    |-- Modules
    |   |-- Admin
    |   |-- Seller
    |   `-- User
    |-- Redux
    |-- Routes
    `-- assets
```

# Discount App Backend

Backend API for the Discount App Project. This service handles user, admin, seller, product, verification, notification, database, Firebase, and S3 upload URL workflows.

## Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- Firebase Admin SDK
- AWS S3 SDK
- JWT
- bcrypt
- dotenv

## Setup

```bash
npm install
```

Create a `.env` file in this folder:

```env
DISCOUNT_PORT=3000
DISCOUNT_MONGO_URI=your_mongodb_connection_string
DISCOUNT_ACCESS_TOKEN_SECRET=your_access_token_secret
DISCOUNT_REFRESH_TOKEN_SECRET=your_refresh_token_secret
DISCOUNT_S3_ACCESS_KEY=your_aws_access_key
DISCOUNT_S3_SECRET_KEY=your_aws_secret_key

FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY_ID=your_private_key_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
FIREBASE_CLIENT_ID=your_client_id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=your_cert_url
FIREBASE_UNIVERSE_DOMAIN=googleapis.com
```

## Run

```bash
npm start
```

Current start script:

```text
nodemon app.js
```

## Main Routes

```text
/api/v1/user
/api/v1/admin
/api/v1/seller
/api/v1/service
```

## Folder Structure

```text
Server
|-- app.js
|-- package.json
|-- README.md
|-- BACKEND_DOCUMENTATION.md
`-- src
    |-- adapters
    |-- application
    |-- config
    |-- entities
    |-- firebase
    `-- framework
```

