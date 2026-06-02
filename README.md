# Smart Bus Booking System

A production-style MERN full-stack bus booking application with JWT authentication, role-based access, admin bus management, seat selection, mock payments, booking history, analytics, email notification support, and seat swap requests.

## Tech Stack

- Frontend: React.js, React Router, Axios, Context API, Tailwind CSS
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Auth: JWT, bcrypt password hashing
- Architecture: REST APIs, MVC-style controllers/routes/models, reusable React components

## Folder Structure

```text
smart-bus-booking-system/
  backend/
    src/
      config/          MongoDB connection
      controllers/     Request handlers
      middleware/      Auth, validation, error handling
      models/          User, Bus, Booking, Payment, SeatSwapRequest
      routes/          REST route modules
      seed/            Sample data script
      services/        Shared business services
      utils/           Token and email helpers
  frontend/
    src/
      api/             Axios client
      components/      Layout, protected routes, seat map, cards
      context/         Auth Context API
      pages/           Search, booking, payment, dashboards
```

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create environment files:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. Start MongoDB locally, then seed demo data:

```bash
npm run seed
```

4. Run both apps:

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`. Backend runs at `http://localhost:5000`.

## Demo Accounts

- Admin: `admin@smartbus.dev` / `admin123`
- User: `user@smartbus.dev` / `user123`

## API Documentation

### Auth

- `POST /api/auth/register` - register user
- `POST /api/auth/login` - login and receive JWT
- `GET /api/auth/me` - current user profile

### Buses

- `GET /api/buses` - search buses by source, destination, date, busType, price, departure time
- `GET /api/buses/:id` - bus details
- `GET /api/buses/:id/seats?date=YYYY-MM-DD` - real-time seat availability
- `POST /api/buses` - admin create bus
- `PUT /api/buses/:id` - admin update bus
- `DELETE /api/buses/:id` - admin soft delete bus

### Bookings

- `POST /api/bookings` - reserve seats
- `GET /api/bookings/me` - user booking history
- `GET /api/bookings/:id` - ticket details
- `PATCH /api/bookings/:id/cancel` - cancel booking

### Payments

- `POST /api/payments/mock` - simulate payment success/failure and confirm booking

### Admin

- `GET /api/admin/users` - view users
- `GET /api/admin/bookings` - view bookings
- `GET /api/admin/analytics` - revenue and booking analytics

### Seat Swaps

- `POST /api/swaps` - user requests a bus/seat swap
- `GET /api/swaps` - admin views swap requests
- `PATCH /api/swaps/:id/decision` - admin approves/rejects request

## Production Notes

- Use a strong `JWT_SECRET` in production.
- Configure SMTP credentials to enable booking confirmation email.
- The mock payment route can be replaced with Stripe Checkout or Payment Intents.
- Seat double-booking is prevented through transaction checks and a booking uniqueness index.
- Bus search uses indexed fields for source, destination, price, and bus type.
