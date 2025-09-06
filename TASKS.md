# Ursa App Development Tasks

## Project Setup ✅ In Progress
- [ ] Create TASKS.md for tracking
- [ ] Update CLAUDE.md with TypeScript and project conventions
- [ ] Initialize React Native TypeScript project
- [ ] Configure TypeScript, ESLint, and Prettier
- [ ] Install core dependencies
- [ ] Set up project folder structure
- [ ] Configure iOS and Android projects for NFC

## Core Architecture
- [ ] Create TypeScript type definitions
  - [ ] User types (Parent, Child)
  - [ ] Book types and interfaces
  - [ ] Session types
  - [ ] NFC tag types
  - [ ] Question bank types
- [ ] Set up navigation structure
  - [ ] Stack Navigator setup
  - [ ] Tab Navigator for parent dashboard
  - [ ] Separate parent/child navigation flows
- [ ] Implement state management
  - [ ] Context providers
  - [ ] AsyncStorage integration
  - [ ] Mock data services

## Phase 1: Parent Onboarding
### Welcome Flow
- [ ] Splash screen component
- [ ] App intro carousel
- [ ] Parent account creation screen
- [ ] Guest mode with COPPA gate
- [ ] Terms and conditions screen

### NFC Setup
- [ ] NFC capability detection
- [ ] NFC permission request flow
- [ ] Demo mode for non-NFC devices
- [ ] NFC tutorial screens

### Voice Setup (UI Only)
- [ ] Voice cloning placeholder screen
- [ ] Recording interface mockup
- [ ] Voice selection UI

### Tag Mapping
- [ ] NFC tag scanner component
- [ ] Book selection screen
  - [ ] Manual entry form
  - [ ] Search interface (mock)
  - [ ] Favorites section
- [ ] Tag-to-book association logic
- [ ] Multi-tag mapping flow

## Phase 2: Child Mode
### Profile Management
- [ ] Child profile creation form
- [ ] Profile list screen
- [ ] Profile editing
- [ ] Age-based settings

### Ursa Mode (Lock Screen)
- [ ] Full-screen child interface
- [ ] PIN lock implementation
- [ ] Parent exit mechanism
- [ ] Child-friendly UI components

### Safety Features
- [ ] Navigation restrictions
- [ ] Content filtering
- [ ] Session time limits
- [ ] Emergency parent access

## Phase 3: Reading Session
### Session Start
- [ ] NFC detection handler
- [ ] Book launch animation
- [ ] Personalized greeting component
- [ ] Book confirmation dialog

### Reading Experience
- [ ] Page display component
- [ ] Narration UI mockup
- [ ] Page turn animations
- [ ] Manual page controls
- [ ] Progress indicator

### Comprehension Questions
- [ ] Question display component
- [ ] Response recording UI
- [ ] Pre-authored question sets
  - [ ] WH-questions
  - [ ] Emotion questions
  - [ ] Prediction questions
- [ ] Age-appropriate filtering
- [ ] Encouraging feedback system

### Session End
- [ ] Completion celebration
- [ ] Reward animation
- [ ] Session summary
- [ ] "Read another book" prompt

## Phase 4: Parent Insights
### Analytics Dashboard
- [ ] Session history list
- [ ] Reading statistics
- [ ] Engagement streaks
- [ ] Progress charts

### Session Details
- [ ] Pages read tracker
- [ ] Questions answered log
- [ ] Response highlights
- [ ] Time spent reading

### Book Management
- [ ] Book library screen
- [ ] Add/edit book forms
- [ ] Delete confirmation
- [ ] Cover image support
- [ ] Search and filter

## Mock Data Implementation
- [ ] Create mock book database (20+ books)
- [ ] Sample NFC tag IDs
- [ ] Pre-written questions per book
- [ ] Mock user profiles
- [ ] Sample session data
- [ ] Demo voice recordings

## Testing & Polish
- [ ] Unit tests for core logic
- [ ] Component testing
- [ ] Navigation flow testing
- [ ] NFC simulation testing
- [ ] Error handling
- [ ] Loading states
- [ ] Empty states
- [ ] Offline mode support

## Performance Optimization
- [ ] Image optimization
- [ ] Lazy loading
- [ ] Memory management
- [ ] Animation performance
- [ ] Bundle size optimization

## Documentation
- [ ] Component documentation
- [ ] API mock documentation
- [ ] Setup instructions
- [ ] Troubleshooting guide
- [ ] Feature walkthrough

## Future Enhancements (Post-MVP)
- [ ] Real backend integration
- [ ] Google Gemini Vertex 2.5 audio integration
- [ ] Advanced voice cloning
- [ ] Camera-based page tracking
- [ ] Social features
- [ ] Multi-language support
- [ ] Accessibility features

---

## Priority Levels
🔴 **Critical** - Core functionality
🟡 **Important** - Key features
🟢 **Nice to have** - Enhancements

## Status Key
- [ ] Not started
- [🔄] In progress
- [✅] Completed
- [❌] Blocked
- [🔧] Needs fixing

---

## Current Focus
Working on: Project Setup
Next up: Core Architecture
Blocked: None

## Notes
- Using TypeScript throughout the project
- Mock data for all backend operations
- Focus on parent onboarding experience first
- Child safety is top priority
- Keep UI simple and intuitive

Last Updated: [Auto-update on save]