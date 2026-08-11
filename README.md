# Nature's Food

> A full-stack business management platform designed for managing products, inventory, orders, sales, customers, packing operations, returns, and business reporting.

**Nature's Food** is a modern web application built to support the day-to-day operations of a food and spices business. It combines a customer-facing shopping experience with a secure administrative management system.

---

## Overview

Nature's Food provides a centralized platform for managing the complete sales and inventory workflow.

The system includes:

* Customer-facing product browsing
* Product and variant management
* Inventory management
* Order processing
* Flexible discount management
* Sales tracking
* Customer sales history
* Packing management
* Returned sales
* Business reports
* Role-based administration

The application is built with a **React frontend** and a **Node.js/Express backend**, with **MongoDB** used for persistent data storage.

---

## Key Features

### Customer Experience

The public-facing website allows customers to:

* Browse available products
* View product information
* Explore product variants
* Add products to a shopping cart
* Review cart items
* Navigate through the website using a responsive interface
* Access informational pages such as About and Contact

---

### Product Management

The administration system provides tools for managing the product catalog.

Administrators can manage:

* Product names
* Categories
* Product images
* Stock quantities
* Product variants/slabs
* Selling prices
* Purchase costs
* Product-specific information

Products can have multiple variants based on packaging size or quantity.

For example:

```text
Turmeric Powder

20g
50g
100g
500g
```

This allows the business to maintain different prices and costs for different product sizes.

---

### Inventory Management

The application provides inventory tracking for products and their available stock.

Inventory functionality includes:

* Stock management
* Stock-in operations
* Inventory history
* Quantity tracking
* Stock adjustments
* Historical inventory records
* Inventory-related reporting

Inventory changes can be tracked to provide better visibility into stock movement.

---

### Order Management

The order management system handles the complete order lifecycle.

Administrators can:

* Create orders
* View orders
* View order details
* Edit orders
* Update order status
* Update payment status
* Delete orders
* Return orders
* Manage customer information
* Add and remove products
* Adjust product quantities
* Calculate order totals
* Track order profitability

The system also integrates order processing with inventory management.

---

## Discount Management

One of the key features of the system is its flexible discount functionality.

Orders can use either:

### Order-Level Discount

A single discount percentage can be applied to the entire order.

```text
Subtotal
   ↓
Order Discount
   ↓
Final Total
```

### Item-Level Discount

Individual products can have their own discount percentage.

Example:

```text
Product          Discount

Turmeric            10%
Black Pepper        15%
Cloves               5%
```

The system calculates the corresponding discount amounts and incorporates them into the final order and profitability calculations.

This functionality is supported across order creation, order editing, sales information, and receipts.

---

### Sales Management

The sales section provides a centralized view of completed transactions.

It supports:

* Sales history
* Customer information
* Order totals
* Discount information
* Payment information
* Sale details
* Receipt generation

Sales data is connected to the underlying order system so that business transactions remain consistent across the application.

---

### Customer Sales

The system provides customer-specific sales information.

Users can review:

* Customer transaction history
* Customer orders
* Customer sales totals
* Individual customer sale details

This makes it easier to review purchasing activity and maintain customer sales records.

---

### Packing Management

The packing section helps staff prepare products for pending orders.

It provides functionality for:

* Pending order preparation
* Customer selection
* Product grouping
* Quantity calculations
* Weight calculations
* Packing summaries
* Printable packing information

This helps simplify the transition from order processing to physical order preparation.

---

### Returned Sales

The system supports handling returned orders separately from regular sales.

Returned sales can be reviewed through the administration system, allowing the business to keep better track of completed and returned transactions.

---

### Business Reports

The reporting dashboard provides an overview of business performance.

Reports can include:

* Total sales
* Total profit
* Total orders
* Average order value
* Daily sales
* Daily profit
* Order volume
* Top-selling products
* Most profitable products
* Payment method analysis

Different reporting periods can be selected to analyze business performance over different time ranges.

Charts and visualizations make the information easier to understand.

---

## Role-Based Access

The administrative system supports different levels of access.

### Administrator

Administrators have access to management functionality such as:

* Products
* Inventory
* Orders
* Packing
* Sales
* Customers
* Returns
* Users
* Reports
* Settings

### Salesman

Salesmen have access to the operational sections required for day-to-day sales and order management, while restricted administrative functionality remains unavailable.

Role restrictions are implemented on both the user interface and protected backend functionality.

---

## Authentication & Authorization

The administration system uses secure authentication and role-based authorization.

The application supports:

* Protected admin pages
* Authenticated API requests
* Role-based access control
* Password hashing
* Session/token-based authentication
* Protected administrative operations

Administrative permissions are enforced at the backend level rather than relying solely on frontend visibility.

---

## Technology Stack

### Frontend

* **React**
* **React Router**
* **Recharts**
* **React-to-Print**
* **Context API**
* **CSS**
* **Font Awesome**

### Backend

* **Node.js**
* **Express.js**
* **MongoDB**
* **Mongoose**
* **JWT**
* **bcryptjs**
* **Multer**
* **CORS**
* **dotenv**

### Infrastructure & Storage

The project is designed to work with cloud-based infrastructure and object storage where required.

---

## Application Architecture

The project follows a client-server architecture.

```text
                    Nature's Food
                         │
             ┌───────────┴───────────┐
             │                       │
      Customer Website         Admin Dashboard
             │                       │
             └───────────┬───────────┘
                         │
                      REST API
                         │
                  Node.js / Express
                         │
             ┌───────────┴───────────┐
             │                       │
        Authentication          Business Logic
             │                       │
             └───────────┬───────────┘
                         │
                      Mongoose
                         │
                      MongoDB
```

---

## Project Structure

The application is organized into separate frontend and backend areas.

```text
natures-food/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   │   └── admin/
│   └── styles/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
│
├── public/
├── package.json
└── README.md
```

### Frontend

The React application contains:

* Public website pages
* Shopping cart functionality
* Reusable UI components
* Admin dashboard pages
* Order management
* Inventory management
* Sales management
* Reports
* User management
* Shared application state

### Backend

The Express backend is organized into:

* Routes
* Controllers
* Models
* Authentication middleware
* Authorization middleware
* Database configuration
* File upload functionality
* Business logic

This separation keeps the application maintainable and makes individual features easier to extend.

---

## Core Modules

| Module         | Purpose                               |
| -------------- | ------------------------------------- |
| Products       | Product and variant management        |
| Inventory      | Stock tracking and adjustments        |
| Orders         | Order creation and management         |
| Discounts      | Order and item-level discounts        |
| Packing        | Preparing products for pending orders |
| Sales          | Completed transaction management      |
| Customers      | Customer sales history                |
| Returns        | Returned order management             |
| Reports        | Business performance analysis         |
| Users          | Administrative user management        |
| Authentication | Secure access to administration       |

---

## Data Management

The application uses MongoDB with Mongoose for data persistence.

The system maintains information related to:

* Administrators
* Products
* Orders
* Inventory history
* Product variants
* Customers
* Sales transactions

Business calculations such as order totals, discounts, and profit are handled as part of the application's order processing workflow.

---

## Business Workflow

The main operational workflow can be represented as:

```text
Product Management
        │
        ▼
Inventory Management
        │
        ▼
Order Creation
        │
        ├── Product Selection
        ├── Quantity
        ├── Discount
        └── Customer Information
        │
        ▼
Order Processing
        │
        ▼
Packing
        │
        ▼
Sale Completion
        │
        ├── Sales History
        ├── Customer History
        └── Profit / Reports
```

Returned orders are handled separately through the returns workflow.

---

## Reporting & Analytics

The reporting module helps provide visibility into business performance.

It brings together information from completed orders to provide insights into:

* Revenue
* Profitability
* Order volume
* Average order value
* Product performance
* Payment methods
* Sales trends

This gives administrators a consolidated view of the business rather than requiring information to be reviewed manually across multiple sections.

---

## Responsive Administration

The administrative interface is designed as a centralized workspace for business operations.

The dashboard provides navigation between the major modules while maintaining role-based access to restricted functionality.

Reusable components and shared styling are used throughout the administration interface to maintain consistency.

---

## Development

This project uses a separate frontend and backend architecture.

### Frontend

The frontend is developed using React and is responsible for:

* User interface
* Client-side routing
* Cart management
* Admin dashboard
* Data visualization
* API communication

### Backend

The backend uses Express.js and is responsible for:

* API endpoints
* Authentication
* Authorization
* Business logic
* Order processing
* Inventory operations
* Database operations
* File handling

---

## Configuration

Environment-specific configuration is intentionally kept outside the public source code.

Sensitive configuration such as:

* Database credentials
* Authentication secrets
* Cloud credentials
* Private deployment configuration

should be stored using environment variables and **must not be committed to the repository**.

For local development, create the required environment configuration according to the application's deployment environment.

> **Never commit `.env` files or production credentials to GitHub.**

---

## Security

Security considerations implemented in the application include:

* Authenticated administrative access
* Role-based authorization
* Password hashing
* Protected administrative functionality
* Environment-based secret configuration
* Backend authorization checks

For production deployments, additional infrastructure-level security should also be configured according to the hosting environment.

---

## Future Improvements

Potential future enhancements include:

* More granular permission management
* Advanced inventory alerts
* Expanded analytics
* Automated testing
* Improved search and filtering
* API documentation
* Enhanced audit logs
* More detailed customer analytics
* Automated reporting
* Additional business intelligence features

---

## License

This project is proprietary software developed for **Nature's Food**.

The source code is provided for portfolio and demonstration purposes. Unauthorized copying, redistribution, commercial use, or deployment of the application is not permitted without appropriate permission.

---

## Project Status

**Status:** Active / Production Application

Nature's Food is an actively developed business management platform covering product management, inventory, orders, sales, packing, returns, customer history, and reporting.

---

## Built With

```text
React
Node.js
Express.js
MongoDB
Mongoose
JWT
bcryptjs
Recharts
```

**Nature's Food — simplifying product, inventory, order, and sales management in one platform.**
