# Shopping Cart Application

## Prerequisites
- Go 1.20+
- Node.js & npm

## Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Initialize and Tidy Modules:
   ```bash
   go mod tidy
   ```

3. Run the server:
   ```bash
   go run main.go
   ```
   The server will start on `http://localhost:8080`.

   **Note:** The application uses SQLite. A `test.db` file will be created in the `backend` directory.

## Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000` (or whatever port Vite selects).

## Usage

1. **Signup**: Create a new account on the login screen.
2. **Login**: Use your credentials to log in.
3. **Seed Items**: Since there is no UI to create items, you can use cURL or Postman to add items:
   ```bash
   curl -X POST http://localhost:8080/items -H "Content-Type: application/json" -d '{"name": "Apple", "status": "Available"}'
   curl -X POST http://localhost:8080/items -H "Content-Type: application/json" -d '{"name": "Banana", "status": "Available"}'
   ```
4. **Shop**: Add items to cart, view cart, and checkout.

## API Endpoints

- `POST /users`: Signup
- `POST /users/login`: Login
- `GET /users`: List users
- `POST /items`: Create item
- `GET /items`: List items
- `POST /carts`: Add item to cart (Auth required)
- `GET /carts`: List carts
- `POST /orders`: Convert cart to order (Auth required)
- `GET /orders`: List orders

## Testing

To run backend tests (Ginkgo):
```bash
cd backend/controllers
go test -v
```

