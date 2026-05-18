-- CREATE TABLE

CREATE TABLE employees (

    id SERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(100) UNIQUE NOT NULL,

    department VARCHAR(100) NOT NULL,

    salary INTEGER NOT NULL
);



-- INSERT FAKE DATA

INSERT INTO employees
(name, email, department, salary)

VALUES

('Rahul Sharma', 'rahul@gmail.com', 'HR', 35000),

('Priya Verma', 'priya@gmail.com', 'Finance', 42000),

('Amit Kumar', 'amit@gmail.com', 'IT', 50000),

('Sneha Reddy', 'sneha@gmail.com', 'Marketing', 39000),

('Arjun Mehta', 'arjun@gmail.com', 'Sales', 45000),

('Neha Singh', 'neha@gmail.com', 'IT', 55000),

('Karan Patel', 'karan@gmail.com', 'Support', 30000),

('Anjali Gupta', 'anjali@gmail.com', 'HR', 37000);