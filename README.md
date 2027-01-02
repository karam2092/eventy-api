# Eventy API

A RESTful API for managing events and user bookings. Users can register, log in, browse events, and book or cancel their reservations.

## Tech Stack

- **Node.js** – JavaScript runtime.
- **Express.js** – REST API and routing.
- **MongoDB** – Database.
- **Mongoose** – MongoDB object modeling.
- **bcrypt** – Password hashing.
- **JWT** – Authentication.
- **Postman** – API testing.

## Project Structure

```text
Eventy/
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── user.controller.js
│   ├── event.controller.js
│   └── booking.controller.js
│
├── models/
│   ├── user.schema.js
│   ├── event.schema.js
│   └── booking.schema.js
│
├── routes/
│   ├── user.routes.js
│   ├── event.routes.js
│   └── booking.routes.js
│
├── middleware/
│   └── auth.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
└── app.js
```

*Adjust filenames and folders to match your actual repository.*

## Database Models

### 1. User
- name
- email
- role (default: attendee)
- phone (unique)
- password (hashed using bcrypt)

### 2. Event
- name
- city
- description
- date
- location
- capacity

### 3. Booking
- userId (reference to User)
- eventId (reference to Event)

## Features

### Authentication
- User registration.
- User login.
- Password hashing with bcrypt.
- JWT-based authentication.
- Protected routes.

### Authorization
- Role-based authorization.
- Admin-only operations where required.
- Ownership checks to prevent users from modifying other users' bookings.

### Event Management
- Create events.
- Get all events.
- Get an event by ID.

### Booking Management
- Create an event booking.
- Prevent users from booking the same event more than once.
- Check event capacity before booking.
- Prevent booking events that have already passed.
- Cancel an existing booking.
- Allow cancelled seats to become available again.

### Error Handling
- Check whether requested events and bookings exist.
- Return appropriate HTTP status codes.
- Handle errors using try/catch.

## Main Booking Logic

Before creating a booking, the API checks:

1. Does the event exist?
2. Has the event already passed?
3. Is the event fully booked?
4. Has this user already booked the event?

If all checks pass, a new booking is created.

When a booking is cancelled, it is deleted from the database. The available capacity is then reflected by the updated booking count.

## Environment Variables

Create a `.env` file:

```env
PORT=7000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Never upload your actual `.env` file or database credentials to GitHub.

## Installation

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Navigate to the project:

```bash
cd Eventy
```

3. Install dependencies:

```bash
npm install
```

4. Configure your `.env` file.

5. Start the server:

```bash
npm start
```

## API Testing

The endpoints can be tested using Postman.

Test authentication, event CRUD operations, booking creation, duplicate booking prevention, capacity validation, and booking cancellation.


**Project:** Eventy API  
**Backend:** Node.js, Express.js, MongoDB
