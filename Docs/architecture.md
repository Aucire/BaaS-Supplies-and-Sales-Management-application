```bash

------------------------------------------------------------------------------------------------
                                BaaS SUPPLY HUB MANAGEMENT SYSTEM
------------------------------------------------------------------------------------------------

    ----> Problem: Many businesses struggle with fragmented inventory management, poor supply coordination, 
          and limited visibility of daily operations.

    ----> Uniqueness: SupplyHub integrates inventory, procurement, supplier, and sales management into 
          one centralized platform with role-based access control.

    ----> Solution: We provide a streamlined system that enables businesses to monitor stock, manage suppliers, 
          approve purchases, and track customer orders efficiently.


                    ----> HOW IT WORKS <-----
                    -------------------------
        1. Main dashboard for business statistics
        2. Admin dashboard for creating and viewing employees
        3. operations manager for managing inventory (create a product, edit product in the db)
        4. procurement manager to manage supplies (create a supplier, create a supply order)
        5. sales manager to manage customer sales (create a customer, create an order)
        6. finance manager dasboard to handle invoices and payments
        7. audit logs and reports dashboard


            ----> TECHNOLOGIES <-----

        1. React, vite & npm for front-end
        2. Flask-sqlachemy for the backend 
        3. postgres for the database
        4. render for documentation
        5. CI/CD pipelines with ***** [docker & kubernetes]



    -----------------------------------------------------
                    ----> BACKEND <-----
    -----------------------------------------------------
        a. models/
            a. employees 
                ---> Employees Table

            b. operations_manager  
                ----> inventory table

            c. procurement_manager  
                ----> suppliers table
                ----> suppliers orders table

            d. sales_manager 
                ----> customers table
                ----> customer orders table

            e. finance_manager 
                ----> invoices table
                ----> payments table

            d. audit_logs 
                ----> logs table
                ----> reports table


        b. controllers/
            a. auth
                ---> post an employee
                ---> get employees
                ---> login employee

            b. warehouse_manager
                ---> get inventory
                ---> get total value/ low stock & total 
                ---> post a product
                ---> patch a product

            c. procurement_manager
                ---> get suppliers
                ---> post a supplier
                ---> post a supply order
                ---> get orders

            d. sales_manager
                ---> post a customer
                ---> get customers
                ---> post a customer order
                ---> get all orders

            e. finance_manager
                ---> get sales orders & return their total
                ---> get supply orders & return their total
                ---> create a payment (post)
                ---> get payments

            f. audit_logs
                ---> post a reports
                ---> get from reports table
                ---> get from logs table

        c. schemas/



    -----------------------------------------------------
                    ----> FRONTEND <------
    -----------------------------------------------------

        1. API/
            client.js
            auth.js
            inventory.js
            supply.js
            sales.js
            audit&reports.js
            finance.js

        2. ROUTES/
            ---> main dashboard
            ---> login page ---> 2-f auth
            ---> inventory
            ---> supplies
            ---> sales
            ---> finance
            ---> audit logs and reports
            ---> about


    -----> DEPLOYMENT <------
            * Vercel for front-end
            * Render for backend


        ALL THE STUFF TO IMPLEMENT.
        ----------------------------

            a. Implement email integration [SendGrid]: {recovery codes, low-stock alerts, invoices or supplier order}.
            b. Implement Cloudinary: Support product image uploads and display.
            c. Implement backend pagination: Replace unrestricted database queries with paginated endpoints.
            d. Integrate server-side pagination: Connect existing frontend pagination controls to backend metadata.
            e. Improve authentication redirects: Automatically clear expired JWTs and redirect users to login.
            f. Standardize date formatting: Use consistent human-readable dates across all modules.
            g. Implement backend CI/CD: Automate Pytest, code quality checks and Render deployment.
            h. Implement frontend CI/CD: Automate ESLint, tests, build verification and Vercel deployment.
            i. Implement frontend tests: Test authentication, inventory, orders and payment components.
            j. implement redis caching for frequently accessed requests
            
```