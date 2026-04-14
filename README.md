# Products API

A Node.js REST API built with Express.js, featuring Axios integration for external data fetching and Swagger UI for comprehensive API documentation.

## Features

- **RESTful API** with CRUD operations for product management
- **Axios Integration** for fetching external data from third-party APIs
- **Swagger UI Documentation** with interactive testing interface
- **Clean Architecture** with separation of concerns (routes, controllers, config)

## Technologies Used

- Node.js
- Express.js
- Axios
- Swagger UI Express
- Swagger JSDoc

## Project Structure

```
├── config/
│   └── swagger.js          # Swagger configuration
├── controllers/
│   └── productController.js # Business logic and Axios usage
├── routes/
│   └── productRoutes.js     # API route definitions with Swagger docs
├── server.js                # Main application entry point
├── package.json             # Dependencies and scripts
└── README.md                # Project documentation
```

## API Endpoints

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products (includes Axios external data fetch) |
| GET | `/api/products/:id` | Get a single product by ID |
| POST | `/api/products` | Create a new product |
| PUT | `/api/products/:id` | Update a product by ID |
| DELETE | `/api/products/:id` | Delete a product by ID |

### External Data (Axios Demo)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/external-data` | Fetch data from external API using Axios |

### Documentation

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api-docs` | Swagger UI interactive documentation |

## Getting Started

### Prerequisites

- Node.js installed on your machine
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

3. Access the application:
   - API Base URL: `http://localhost:3000`
   - Swagger Documentation: `http://localhost:3000/api-docs`

## API Testing with Swagger UI

Once the server is running, navigate to `http://localhost:3000/api-docs` to access the Swagger UI interface where you can:

- View all available endpoints
- See request/response schemas
- Test endpoints directly in the browser
- View sample responses

## Sample Product Data Structure

```json
{
  "id": 1,
  "name": "Laptop",
  "price": 999.99,
  "quantity": 10
}
```

## Axios Usage

The application demonstrates Axios usage in two ways:

1. **Within GET /api/products**: Fetches sample data from jsonplaceholder API alongside local product data
2. **GET /api/external-data**: Dedicated endpoint to showcase Axios fetching users from jsonplaceholder API

## License

ISC
