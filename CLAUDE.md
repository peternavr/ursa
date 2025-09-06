# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## IMPORTANT: Task Tracking
**ALWAYS check TASKS.md first** when working on this project. It contains:
- Current development status
- Priority tasks
- Completed features
- Blocked items
- Implementation notes

Update TASKS.md regularly as you complete tasks or encounter blockers.

## Project Overview
Ursa is an interactive reading companion app for children that uses NFC chips to map physical books to digital experiences. The app provides voice-guided reading sessions with comprehension questions and parent insights.

## Tech Stack

### Mobile App - React Native with TypeScript
- Cross-platform iOS/Android development with TypeScript
- React Native NFC Manager for tag reading
- React Native Voice for speech recognition
- Google Gemini Vertex 2.5 Native Audio for TTS (future integration)
- React Navigation for screen management with typed navigation
- AsyncStorage for local data persistence
- TypeScript for type safety and better developer experience

### Backend - Go
- net/http for REST API endpoints
- Standard library routing
- JWT for authentication
- WebSocket support for real-time features
- Context-based request handling

### Database - PostgreSQL
- User accounts and profiles
- Book library and metadata
- NFC tag mappings
- Session logs and analytics
- Question banks and responses
- Voice recording references

## Core Architecture

### Mobile App (React Native)
- Parent mode: Account setup, NFC tag mapping, voice cloning, child profile management
- Child mode: Locked reading interface with voice interaction
- NFC integration for book-to-tag mapping
- Speech recognition and text-to-speech capabilities
- Full-screen child lock using OS-native features (Guided Access/Screen Pinning)

### Backend Services (Go)
- User authentication and profiles (parent/child accounts)
- Book library management and metadata
- Session tracking and analytics
- Voice processing and storage
- Question bank and response handling
- RESTful API with proper error handling

## Key User Flows

### Parent Onboarding
1. Create account (with guest option + COPPA gate)
2. NFC readiness check → demo mode fallback
3. Voice cloning for URSA mirroring
4. Map first NFC tag to book (required)
5. Book entry: manual, search API, or favorites

### Child Reading Session
1. Parent activates Ursa Mode (locked interface)
2. Child scans NFC tag
3. Ursa greets and confirms book
4. Page-by-page narration with comprehension questions
5. Manual page advancement (parent tap initially)
6. Session rewards and praise

### Parent Insights
- Session recaps (pages read, questions answered)
- Child response highlights
- Engagement streaks and progress tracking

## Development Commands

### React Native App with TypeScript
```bash
# Install dependencies
npm install
cd ios && pod install  # iOS only

# Run on iOS simulator
npx react-native run-ios

# Run on Android emulator
npx react-native run-android

# Start Metro bundler
npx react-native start

# Run tests
npm test

# Lint code
npm run lint

# Type checking
npm run typecheck

# TypeScript compilation check
npm run tsc

# Run with type checking
npm run start:ts

# Generate TypeScript coverage report
npm run test:coverage
```

### Go Backend
```bash
# Initialize module
go mod init github.com/yourusername/ursa-backend

# Install dependencies
go mod download
go mod tidy

# Run server with hot reload
go run cmd/server/main.go

# Run all tests
go test ./...

# Run specific test
go test -run TestFunctionName ./...

# Build for production
go build -o ursa-backend cmd/server/main.go

# Run with environment variables
ENV=production go run cmd/server/main.go
```

### PostgreSQL
```bash
# Connect to database
psql -U postgres -d ursa_db

# Run migrations
migrate -database "postgres://user:pass@localhost/ursa_db?sslmode=disable" -path db/migrations up

# Create new migration
migrate create -ext sql -dir db/migrations -seq create_users_table
```

## Implementation Priorities

### MVP Features
1. Simple NFC tag mapping (tap, name, done)
2. On-device speech recognition for privacy/speed
3. OS-native child lock features
4. Pre-authored question sets (WH-questions, emotions, predictions)
5. Manual page progression

### Core Technical Requirements
- NFC chip reading capability
- Voice synthesis and recognition
- Full-screen lock mode
- Session state management
- Parent/child account separation

## Testing Focus Areas
- NFC tag detection and mapping reliability
- Speech recognition accuracy for child voices
- Child lock security and exit prevention
- Session data persistence
- Parent insight generation

## Security Considerations
- COPPA compliance for child accounts
- Secure parent authentication
- Voice data privacy
- Session isolation between users
- Child mode escape prevention

## TypeScript Development Guidelines

### Type Definition Standards
- Define interfaces for all data structures
- Use type aliases for complex types
- Avoid using `any` type - use `unknown` if type is truly unknown
- Export types from dedicated type files in `src/types/`
- Use generic types where appropriate for reusability

### Component Structure
```typescript
// Always use typed functional components
interface ComponentProps {
  title: string;
  onPress: () => void;
  children?: React.ReactNode;
}

const Component: React.FC<ComponentProps> = ({ title, onPress, children }) => {
  // Implementation
};
```

### Navigation Typing
- Use typed navigation with React Navigation
- Define RootStackParamList for all routes
- Type navigation and route props properly

### State Management
- Type all Context values and actions
- Use discriminated unions for action types
- Type AsyncStorage keys and values

### Best Practices
- Enable strict mode in tsconfig.json
- Use ESLint with TypeScript rules
- Prefer const assertions for literal types
- Use enums for fixed sets of values
- Document complex types with JSDoc comments