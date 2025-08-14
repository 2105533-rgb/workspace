# eCommerce Frontend

This is an eCommerce website frontend built using Angular v10. The application provides a responsive and user-friendly interface for customers and administrators, allowing users to browse products, manage their shopping cart, and complete the checkout process.

## Features

- **User Authentication**: Users can register and log in to their accounts.
- **Product Catalog**: Browse products with filtering and sorting options.
- **Shopping Cart**: Add, remove, and update items in the cart.
- **Checkout Process**: Complete purchases and view order confirmations.
- **Inventory Tracking**: Admins can manage product inventory levels.
- **User Reviews**: Registered users can submit and view product reviews.
- **Admin Dashboard**: Admins can manage products and view user feedback.

## Project Structure

```
ecommerce-frontend
├── src
│   ├── app
│   │   ├── admin
│   │   ├── auth
│   │   ├── cart
│   │   ├── checkout
│   │   ├── product
│   │   ├── shared
│   │   ├── app-routing.module.ts
│   │   └── app.component.ts
│   ├── assets
│   ├── environments
│   ├── index.html
│   ├── main.ts
│   ├── polyfills.ts
│   └── styles.scss
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd ecommerce-frontend
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Running the Application

To run the application in development mode, use the following command:
```
ng serve --open
```
This will start the development server and open the application in your default web browser.

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for details.