# Node.js Project

A production-ready Node.js project with Express.js, proper folder structure, and best practices.

## Features

- ✅ Express.js framework
- ✅ RESTful API structure
- ✅ Environment variable configuration
- ✅ Error handling middleware
- ✅ CORS support
- ✅ Request logging with Morgan
- ✅ Organized folder structure (MVC pattern)
- ✅ Development server with Nodemon

## Getting Started

### Installation

```bash
npm install
```

### Environment Setup

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your configuration.

### Running the Project

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## API Endpoints

- `GET /` - Health check
- `GET /api` - API information
- `GET /api/examples` - Get all examples
- `GET /api/examples/:id` - Get example by ID
- `POST /api/examples` - Create new example
- `PUT /api/examples/:id` - Update example
- `DELETE /api/examples/:id` - Delete example

## Project Structure

```
.
├── src/
│   ├── config/          # Configuration files
│   │   └── database.js
│   ├── controllers/     # Route controllers
│   │   └── example.controller.js
│   ├── middleware/      # Custom middleware
│   │   ├── errorHandler.js
│   │   └── notFound.js
│   ├── routes/          # Route definitions
│   │   ├── index.js
│   │   └── example.routes.js
│   └── server.js        # Main server file
├── .env                 # Environment variables (not in git)
├── .env.example         # Example environment file
├── .gitignore
├── package.json
└── README.md
```

## Dependencies

### Production
- **express** - Web framework
- **dotenv** - Environment variable management
- **cors** - Cross-Origin Resource Sharing
- **morgan** - HTTP request logger

### Development
- **nodemon** - Auto-reload during development

## Next Steps

1. Set up your database connection in `src/config/database.js`
2. Replace example routes and controllers with your actual business logic
3. Add authentication/authorization middleware if needed
4. Add validation (consider using `express-validator` or `joi`)
5. Add testing framework (Jest, Mocha, etc.)
6. Set up CI/CD pipeline

## License

ISC

# test-nodejs
