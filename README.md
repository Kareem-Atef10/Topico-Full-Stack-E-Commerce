# Topico – Full-Stack E-Commerce Web Application

A full-stack e-commerce web application that provides an online shopping experience, allowing users to browse products, search for items, manage shopping carts, place orders, and track their purchases.

The application integrates a frontend built with HTML, CSS, and JavaScript with a RESTful backend developed using ASP.NET Core Web API, Entity Framework Core, and SQL Server.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Bootstrap
- Fetch API for backend integration

### Backend
- C#
- ASP.NET Core Web API
- Entity Framework Core
- SQL Server
- Code First Approach
- Data Annotations and DTOs
- Swagger / OpenAPI

## Features

### Product Management
- Dynamic product listings retrieved from the backend API.
- Product details pages.
- Product search functionality.
- Product categories.
- Sale products with discount pricing.

### Shopping Cart
- Database-backed shopping cart.
- Add and remove products.
- Increase and decrease product quantities.
- Stock availability and quantity validation.
- Automatic cart total calculation.

### Checkout and Orders
- Checkout with customer delivery information.
- Server-side order total calculation.
- Order placement and order item creation.
- Product stock updates after successful purchases.
- Shopping cart clearing after order placement.
- Order history and order status tracking.

## Database

The application uses Microsoft SQL Server with Entity Framework Core Code First.

Main database entities include:
- Users
- Products
- Categories
- Carts
- Cart Items
- Orders
- Order Items

Entity relationships are configured to maintain data consistency and support the application's e-commerce operations.

## Project Structure

```text
Topico-Full-Stack-E-Commerce/
│
├── Backend/
│   └── Mini_Amazon_API_Core/
│       ├── Controllers/
│       ├── Models/
│       ├── DTOs/
│       ├── Data/
│       ├── Migrations/
│       ├── Program.cs
│       └── Mini_Amazon_API_Core.csproj
│
├── Frontend/
│   └── Ecommerce Project/
│       ├── css/
│       ├── js/
│       ├── images/
│       ├── Home.html
│       ├── all_products.html
│       ├── item.html
│       ├── checkout.html
│       └── my_orders.html
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Kareem-Atef10/Topico-Full-Stack-E-Commerce.git
```

### 2. Configure the Backend

- Open the backend project using Visual Studio.
- Configure the SQL Server connection string in `appsettings.json`.
- Make sure SQL Server is installed and running.
- Apply the existing Entity Framework Core migrations:

```powershell
Update-Database
```

### 3. Run the Backend

Run the ASP.NET Core Web API project.

The API will be available locally at the configured HTTPS address.

Swagger UI can be used to explore and test the API endpoints.

### 4. Run the Frontend

- Open the frontend folder using Visual Studio Code.
- Install the Live Server extension if it is not already installed.
- Open `Home.html` using Live Server.
- Open the site with 80% Zoom for better experience.
- Make sure the frontend API configuration points to the running backend URL.

## Website Screenshots

[View Website Screenshots (PDF)](Topico%20Website%20Screenshots.pdf)

## Future Improvements

- User authentication and authorization.
- Online payment integration.
- Admin dashboard for product and order management.
- Enhanced security and deployment.

## Author

Developed as a Full-Stack E-Commerce project using ASP.NET Core and modern frontend technologies.
