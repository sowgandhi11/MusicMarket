# Project Name

A brief description of your project, such as "A RESTful API built with Express, TypeScript, and TypeORM for managing artists and albums."

---

## Table of Contents
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Service](#running-the-service)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

---

## Prerequisites

Make sure you have the following installed on your system:

- [Node.js](https://nodejs.org/) (v16 or later recommended)
- [PostgreSQL](https://www.postgresql.org/) (or another supported database if configured)
- [npm](https://www.npmjs.com/) (comes with Node.js) or [yarn](https://yarnpkg.com/)

---

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/your-repository.git
   cd your-repository
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

---

## Environment Variables

Create a `.env` file in the root directory of the project and configure the following variables:

```env
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your-username
DB_PASSWORD=your-password
DB_NAME=your-database
DB_SYNCHRONIZE=true
DB_LOGGING=false
PORT=3000
```

- Replace `your_db_username`, `your_db_password`, and `your_db_name` with your actual database credentials.

---

## Running the Service

### Development Mode

1. Run the docker postgres container:

```bash
docker pull postgres
docker run --name tbdatabase \
  -e POSTGRES_DB=tbdatabase \
  -e POSTGRES_USER=my_user \
  -e POSTGRES_PASSWORD=my_password \
  -p 5432:5432 \
  -d postgres
docker cp ./database/01_create_tables.sql tbdatabase:/01_create_tables.sql
docker cp ./database/insert_data.sql tbdatabase:/insert_data.sql
docker cp ./database/drop_tables.sql tbdatabase:/drop_tables.sql
docker exec -it tbdatabase psql -U my_user -d tbdatabase -f /insert_data.sql
```

2. Run the application directly using TypeScript:

```bash
npx ts-node src/app.ts
```

Or use **nodemon** for auto-restart on changes:

```bash
npx nodemon src/app.ts
```

### Production Mode

1. Compile TypeScript to JavaScript:

   ```bash
   npm run build
   ```

2. Run the compiled JavaScript:

   ```bash
   npm start
   ```

---

## API Endpoints

### Base URL

```
http://localhost:3000
```

### Endpoints

#### **Artists**

- **GET** `/artists`
  - Fetch all artists.

- **POST** `/artists`
  - Create a new artist.
  - **Request Body:**
    ```json
    {
      "name": "Taylor Swift",
      "walletAddress": "0x123456789abcdef",
      "profilePicture": "https://example.com/image.jpg"
    }
    ```

- **GET** `/artists/:id`
  - Fetch an artist by ID.

- **PUT** `/artists/:id`
  - Update an artist by ID.
  - **Request Body:**
    ```json
    {
      "name": "Updated Name"
    }
    ```

 #### **Albums**

- **GET** `/contract-details?signerAddress=0x123456789abcdef`
  - Fetch contract details.
  - Provides ABI and bytecode to the frontend.
  - **Response Body:**
    ```json
    {
     "abi": [...],
     "bytecode": "0x60806040..."
    }
    ```


- **POST** `/deploy-album`
  - Create a new album.
  - Handle album deployment and create a database entry
  - **Request Body:**
    ```json
    {
     "transactionHash": "0x123456...",
     "name": "My Album",
     "symbol": "ALB",
     "signerAddress": "0x123456..."
    }
    ```
  - **Response Body:**
    ```json
    {
     "id": 1,
     "name": "Album Name",
     "symbol": "ALB",
     "contractAddress": "0x123456789abcdef",
     "artist": {
       "id": 1,
       "name": "Artist Name",
       "walletAddress": "0xabcdef123456789"
     }
    }
    ```

---


