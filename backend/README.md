# NestJS TypeScript Boilerplate

A basic NestJS application with TypeScript setup, ready for development.

## Features

- ✅ NestJS framework
- ✅ TypeScript configuration
- ✅ Basic controller and service
- ✅ Health check endpoint
- ✅ Unit tests
- ✅ E2E tests
- ✅ ESLint and Prettier configuration
- ✅ Jest testing setup

## Project Structure

```
src/
├── app.controller.ts      # Main controller with routes
├── app.controller.spec.ts # Unit tests for controller
├── app.module.ts          # Root application module
├── app.service.ts         # Main service with business logic
├── app.service.spec.ts    # Unit tests for service
└── main.ts               # Application entry point

test/
└── app.e2e-spec.ts       # End-to-end tests
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run start:dev
```

The application will be available at `http://localhost:3000`

### Google GenAI Setup

This project includes a `GoogleGenAIService` for calling Google's Generative AI APIs (Gemini models).

1. Install the SDK dependency:
```bash
npm install @google/generative-ai
```

2. Set your API key in the environment:
```bash
export GOOGLE_API_KEY="your_api_key_here"
```

3. Usage in code:

Inject the service anywhere via NestJS DI.

```ts
import { Controller, Get } from '@nestjs/common';
import { GoogleGenAIService } from './genai/google-genai.service';

@Controller('demo')
export class DemoController {
  constructor(private readonly genai: GoogleGenAIService) {}

  @Get('generate')
  async generate(): Promise<string> {
    return this.genai.generateText('Write a haiku about the ocean');
  }
}
```

Available helpers:
- `generateText(prompt, model?)` defaults to `gemini-1.5-flash`
- `chat(messages, model?)` basic chat interface
- `embedText(text, model?)` defaults to `text-embedding-004`

### Available Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start the application in development mode with hot reload
- `npm run start:debug` - Start the application in debug mode
- `npm run start:prod` - Start the application in production mode
- `npm run build` - Build the application
- `npm run test` - Run unit tests
- `npm run test:watch` - Run unit tests in watch mode
- `npm run test:cov` - Run unit tests with coverage
- `npm run test:e2e` - Run end-to-end tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### API Endpoints

- `GET /` - Returns "Hello World!"
- `GET /health` - Returns health status with timestamp

### Testing

Run unit tests:
```bash
npm run test
```

Run e2e tests:
```bash
npm run test:e2e
```

Run tests with coverage:
```bash
npm run test:cov
```

## Development

This boilerplate provides a solid foundation for building NestJS applications. You can extend it by:

1. Adding more modules, controllers, and services
2. Integrating databases (TypeORM, Prisma, etc.)
3. Adding authentication and authorization
4. Implementing validation pipes
5. Adding Swagger documentation
6. Setting up environment configuration

## License

MIT
