# 🍔 FoodHub - Online Food Order System

A modern, high-performance, and scalable Spring Boot + React web application designed for seamless food ordering and real-time status tracking.

---

## 📐 Project Architecture

FoodHub is designed with a microservices-inspired architecture, separating concerns between client representation, order orchestration, kitchen ticket management, and billing.

```mermaid
sequenceDiagram
    autonumber
    actor Customer as 👤 Customer
    participant UI as ⚛️ React UI (Vite)
    participant OrderSvc as 🍃 Order Service (Port 8087)
    participant DB as 🗄️ MySQL Database

    Customer->>UI: Fills name, item, amount & clicks "Place Order"
    UI->>OrderSvc: POST /api/orders (JSON payload)
    Note over OrderSvc: Validates payload & sets status to "PLACED"
    OrderSvc->>DB: Saves Order Record
    DB-->>OrderSvc: Returns persisted Order
    OrderSvc-->>UI: Returns 201 Created (Order Data)
    UI-->>Customer: Displays Success Alert
    Note over UI: Visual Tracking Animation Starts (PLACED -> DELIVERED)
```

### Component Details
*   **React Frontend**: Handles customer interactions, form validation, and real-time visual tracking status updates.
*   **Order Service**: Exposes RESTful APIs to ingest and retrieve order states, persisting them to the database.
*   **Kitchen & Payment Services (Logical Submodules)**: Standalone logical APIs constructed to process kitchen tickets and transaction validations.
*   **MySQL Database**: Holds tables for `orders`, `payments`, and `kitchen_orders`.

---

## 💻 Technologies Used

### Backend Frameworks
*   **Java 26** & **Spring Boot 4.1.0**
*   **Spring Data JPA** (Java Persistence API)
*   **Spring Security** (Authentication, CORS config, security contexts)
*   **MySQL Connector J**
*   **Lombok** (Boilerplate reduction)

### Frontend Frameworks
*   **React 19.2.7** & **Vite 8.1.1**
*   **Axios 1.18.1** (HTTP Client)
*   **Bootstrap 5.3.8** (Responsive styling and layouts)
*   **Bootstrap Icons**

---

## 📂 Project Directory Structure

```
OnlineFoodOrderSystem/
└── order-service/                         # Parent Backend Directory
    ├── src/
    │   ├── main/
    │   │   ├── java/com/food/
    │   │   │   ├── order_service/         # Order Orchestration Microservice
    │   │   │   │   ├── config/            # CORS & Security filter chains
    │   │   │   │   ├── controller/        # REST controllers
    │   │   │   │   ├── entity/            # JPA Data Entities (orders)
    │   │   │   │   ├── repository/        # Data Access Interfaces
    │   │   │   │   └── service/           # Order business logic
    │   │   │   ├── kitchen_service/       # Kitchen Ticketing System
    │   │   │   └── payment_service/       # Billing and Transaction service
    │   │   └── resources/
    │   │       └── application.properties # Main properties file
    │   └── test/                          # Unit & integration test packages
    ├── food-frontend/                     # React Single Page App
    │   ├── src/
    │   │   ├── components/                # Modular React Components
    │   │   ├── services/                  # Axios HTTP client configuration
    │   │   ├── App.jsx                    # Primary UI Layout
    │   │   ├── main.jsx                   # React mounting and entry
    │   │   └── app.css                    # Custom CSS styling rules
    │   ├── package.json                   # NPM dependencies & scripts
    │   └── index.html                     # HTML root template
    └── pom.xml                            # Maven dependencies & build configuration
```

---

## 📸 Screenshots

Below is a preview of the **FoodHub Application Dashboard**, showcasing the modern user interface, the active order list, and the visual status timeline:

![FoodHub Application Dashboard](foodhub_preview.jpg)

---

## ⚡ Installation & Running Guide

Ensure you have **Java 26**, **Node.js (v18+)**, and **MySQL Server** installed before proceeding.

### 1. Database Setup
1. Open your MySQL client and run:
   ```sql
   CREATE DATABASE food_order_db;
   ```
2. Open the configuration file [application.properties](src/main/resources/application.properties) and update the database username/password to match your local setup:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/food_order_db
   spring.datasource.username=your_mysql_username
   spring.datasource.password=your_mysql_password
   ```

### 2. Run the Spring Boot Backend
From the root directory (`order-service/`), start the Spring Boot server:
*   **Using Maven wrapper**:
    ```bash
    ./mvnw spring-boot:run
    ```
*   **Using Maven directly**:
    ```bash
    mvn spring-boot:run
    ```
The backend server will start and listen on port **`8087`**.

### 3. Run the React Frontend
1. Navigate to the frontend directory:
   ```bash
   cd food-frontend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Launch the Vite development server:
   ```bash
   npm run dev
   ```
The frontend application will boot up at **`http://localhost:5173`**.

---

## 🔌 API Documentation

### Order Endpoints (Order Service)
*   **Place Order**
    *   **Method / URL**: `POST /api/orders`
    *   **Payload**:
        ```json
        {
          "customerName": "Jane Doe",
          "item": "Double Cheese Burger",
          "amount": 299.00
        }
        ```
    *   **Response**: `200 OK` (with auto-assigned ID and status set to `PLACED`).

*   **Retrieve All Orders**
    *   **Method / URL**: `GET /api/orders`
    *   **Response**: Returns list of all orders.

*   **Get Order By ID**
    *   **Method / URL**: `GET /api/orders/{id}`

---

## 👤 Author
Developed with ❤️ by **Mahaadharshni M**.
