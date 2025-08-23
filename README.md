# Description

This project Tallinn Delivery API is a simple Node.js API built with TypeScript.
This API provides basic user management functionality using TypeScript, supporting operations to create users and passwords. User details are generated using Faker.js, and each user includes an ID, name and password.
It includes a Faker setup for easy development and deployment.

## Prerequisites
- Git
- Node.js
- npm

## How to run
```npm run dev```
and run with faker file:
```npm install @faker-js/faker```

## API Endpoints

Below are the available API endpoints with example `curl` commands:

### 1. Web-site is found
Retrieve web-site is found.

```curl -X GET http://fe-delivery.tallinn-learning.ee/```

### 2. Create User
Create a new user with a random name and password.

```curl -X POST http://fe-delivery.tallinn-learning.ee/```

If the user is successfully created:

sighIn button is appear

### 3. Pop-up message
Retrieve a user can not access.

```curl -X GET http://fe-delivery.tallinn-learning.ee/```

If the user is not found:
pop-up message will appear