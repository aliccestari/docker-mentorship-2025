# Frontend Service - Next.js Application

Beautiful, modern frontend for managing items with a card-based interface.

## 🎨 Features

- ✨ Modern card-based UI
- 🎯 CRUD operations (Create, Read, Update, Delete)
- 📱 Responsive design with Tailwind CSS
- ⚡ Built with Next.js 14 and TypeScript
- 🔄 Real-time updates
- 🎨 Beautiful gradient backgrounds and animations

## 🏗️ Structure

```
Frontend/
├── app/
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── ItemsManager.tsx   # Main component with state management
│   ├── ItemCard.tsx       # Individual item card
│   └── ItemForm.tsx       # Form for create/edit
├── lib/
│   └── api.ts             # API client for backend
├── types/
│   └── item.ts            # TypeScript types
├── Dockerfile             # Frontend container definition
├── .dockerignore          # Files to exclude from Docker build
├── next.config.js         # Next.js configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── package.json           # Dependencies
```

## 🐳 Docker Build

### Build the frontend image

```bash
cd Frontend
docker build -t mentoring-frontend:latest .
```

### Run the frontend container

```bash
docker run -d \
  --name mentoring-frontend \
  --network mentoring-network \
  --env-file .env \
  -p 3000:3000 \
  mentoring-frontend:latest
```

**Note**: Frontend connects to backend using the container name `mentoring-backend` on the internal network (configured in `.env`).

## 🚀 Local Development

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

## 🔧 Environment Variables

Create a `.env` file in the `Frontend` directory with:

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:8000` | Yes |

**Note**: The `NEXT_PUBLIC_` prefix makes this variable available in the browser.

## 📱 UI Components

### ItemsManager
Main component that:
- Fetches items from the API
- Manages state for create/edit/delete operations
- Handles errors and loading states
- Controls form visibility

### ItemCard
Displays individual items with:
- Item name and price
- Description
- Edit button
- Delete button with confirmation
- Hover animations

### ItemForm
Reusable form for:
- Creating new items
- Editing existing items
- Validation
- Cancel action

## 🎨 Styling

Built with Tailwind CSS for:
- Responsive design (mobile, tablet, desktop)
- Modern gradient backgrounds
- Smooth animations and transitions
- Card-based layout
- Beautiful color schemes

## 🔗 API Integration

The frontend communicates with the backend through REST API:

- `GET /api/v1/items` - List all items
- `POST /api/v1/items` - Create new item
- `PUT /api/v1/items/{id}` - Update item
- `DELETE /api/v1/items/{id}` - Delete item

## 🌐 Network Communication

The frontend container communicates with the backend through the `mentoring-network`:

```
Frontend (Port 3000)
     ↓ HTTP requests
Backend (Port 8000)
     ↓ PostgreSQL queries
Database (Port 5432)
```

## 🔒 Security

- No sensitive data stored in frontend
- All API calls authenticated through backend
- Environment variables for configuration
- Non-root user in Docker container
- Minimal production build

## 📦 Production Build

The Dockerfile uses multi-stage builds:
1. **deps** - Install dependencies
2. **builder** - Build the application
3. **runner** - Production runtime (minimal)

This results in a small, efficient production image.

