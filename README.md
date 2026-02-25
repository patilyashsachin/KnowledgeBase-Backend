# Knowledge Sharing Platform - Backend

This repository contains the backend API for the Knowledge Sharing Platform, built with Node.js, Express, and MySQL, with integrated AI capabilities via Groq.

## 1. Approach

### Architecture Overview
The backend follows a modular **RESTful API** pattern:
- **Routes**: Define endpoints and map them to controllers.
- **Controllers**: Handle logic for authentication, article management, and AI services.
- **Middleware**: Manages security (Helmet, CORS), rate limiting, and JWT authentication.
- **Database**: Uses MySQL for structured data storage and relationship management.

### Folder Structure
```text
backend/
├── config/         # DB connection
├── controllers/    # Business logic
├── middleware/     # Auth & Security
├── routes/         # API Endpoints
├── utils/          # Helpers
├── schema.sql      # Database setup
└── server.js       # Entry point
```

### Key Design Decisions
- **AI Selection**: Optimized the AI layer to use **Groq (Llama-3)** for high-speed inference, ensuring a smooth user experience.
- **Stateless Auth**: Used **JWT** for scalable and secure user sessions.
- **Data Integrity**: Enforced foreign key constraints in MySQL to maintain the integrity of User-Article relationships.

## 2. AI Usage (Mandatory)

### Tools Used
- **Antigravity (AI Assistant)**: Used for architecture design, boilerplate generation, and complex refactoring.

### Where AI Helped:
- **Code Generation**: Initial scaffolding of Express routes and controllers.
- **Refactoring**: Pivotal in migrating the AI service layer from Gemini/OpenAI to Groq.
- **SQL Queries**: drafting the database schema and optimizing multi-table joins.
- **API Design**: defining clean request/response structures.

### Manual Review & Corrections:
- **Security Logic**: Manually reviewed JWT implementation and protected route middleware.
- **Error Feedback**: Refined AI error handling to provide descriptive status codes (e.g., handling 429 rate limits).

## 3. Setup Instructions

### Prerequisites
- Node.js (v16+)
- MySQL Server
- Groq API Key

### Environment Variables
Create a `.env` file:
```text
PORT=5000
DB_HOST=localhost
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=knowledge_platform
JWT_SECRET=your_secret
GROQ_API_KEY=your_key
```

### Setup
1. `npm install`
2. Run `schema.sql` in MySQL.
3. `npm run dev`
