# Joy Jig Juggler – Backend

Production-ready Node.js + Express backend for the Joy Jig Juggler cultural heritage explorer.

## Tech Stack

- **Runtime:** Node.js (≥ 18)
- **Framework:** Express.js
- **Database:** MongoDB (Mongoose ODM)
- **AI:** Google Gemini API (`@google/generative-ai`)
- **Security:** Helmet, CORS, express-rate-limit

## Project Structure

```
backend/
├── config/          # Database & Gemini configuration
├── controllers/     # Route handlers (cards, chat, AI)
├── middleware/       # Error handler, logger, rate limiter, validators
├── models/          # Mongoose schemas (Card, ChatHistory)
├── routes/          # Express route definitions
├── scripts/         # Database seed script
├── services/        # Gemini AI service layer
├── utils/           # Async handler, local knowledge base
├── server.js        # Application entry point
├── package.json
├── .env             # Environment variables (edit before running)
└── README.md
```

## Quick Start

### 1. Prerequisites

- **Node.js** ≥ 18 installed
- **MongoDB** running locally on port `27017` (or a remote URI)
- (Optional) **Google Gemini API key** for AI features

### 2. Install Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment

Edit `backend/.env`:

```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/joy-jig-juggler
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=http://localhost:8080
```

> Get a free Gemini API key at https://aistudio.google.com/apikey  
> If no key is set, AI features will gracefully fall back to built-in responses.

### 4. Seed Demo Data (optional)

```bash
npm run seed
```

### 5. Start the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

The server starts at **http://localhost:3001**.

## API Endpoints

| Method | Endpoint                        | Description                                 |
| ------ | ------------------------------- | ------------------------------------------- |
| GET    | `/api/health`                   | Health check                                |
| GET    | `/api/cards`                    | Fetch all cards                             |
| GET    | `/api/cards/:id`                | Fetch single card by ID                     |
| POST   | `/api/cards`                    | Create a new card                           |
| POST   | `/api/chat`                     | Chat (frontend's primary endpoint)          |
| GET    | `/api/map/data`                 | Map filters, markers, and map stats         |
| GET    | `/api/stories/chapters`         | Story chapter list for chapter selector      |
| POST   | `/api/stories/generate`         | Generate story for selected chapter/title    |
| POST   | `/api/ai/generate-story`        | Generate historical story via Gemini         |
| POST   | `/api/ai/generate-video-script` | Generate video script via Gemini             |

### POST /api/chat

This is the endpoint the frontend calls. Request body:

```json
{
  "message": "Tell me about Diwali",
  "history": [{ "role": "user", "content": "Hi" }, { "role": "assistant", "content": "Hello!" }],
  "mode": "local"
}
```

Response: `{ "reply": "..." }`

### POST /api/ai/generate-story

```json
{ "title": "Chola Empire" }
```

Response: `{ "success": true, "story": "..." }`

### GET /api/map/data

Response:

```json
{
  "success": true,
  "filters": ["All", "Heritage Sites", "Festivals", "Folk Arts"],
  "markers": [{ "id": "red-fort-india", "lat": 28.6139, "lng": 77.209, "label": "Red Fort, India", "type": "Heritage Sites" }],
  "stats": [{ "value": "500+", "label": "Heritage Sites" }]
}
```

### GET /api/stories/chapters

Response: `{ "success": true, "chapters": [{ "id": "legend-temple", "num": 1, "title": "The Legend of the Temple", "duration": "5 min" }] }`

### POST /api/stories/generate

Request body:

```json
{ "chapterId": "legend-temple" }
```

or

```json
{ "title": "The Sacred Temples of South India" }
```

Response: `{ "success": true, "title": "The Legend of the Temple", "story": "..." }`

### POST /api/ai/generate-video-script

```json
{ "title": "Ancient Rome" }
```

Response:

```json
{
  "success": true,
  "narration": "...",
  "scenes": ["..."],
  "visuals": ["..."],
  "musicSuggestion": "..."
}
```

## Frontend Connection

The frontend (running at `http://localhost:8080`) calls `http://localhost:3001/api/chat` in development mode. CORS is configured to allow this. No frontend changes are needed.

## License

MIT
