# Changelog

## v0.1.0 - Foundation Build (2026-07-07)

### Added
- Initial project scaffold with Expo SDK 52+
- Complete navigation structure with 5-tab bottom bar
- Home screen with barber feed, categories, and featured sections
- Search screen with filters and recent searches
- Camera/AI placeholder screen (signature feature)
- Forum placeholder screen (community)
- Profile screen with settings, bookings, and language toggle
- Auth screens: Login (phone) and OTP verification
- Design system: colors, typography, spacing tokens
- RTL-first layout support (Arabic default)
- i18n internationalization (AR + EN)
- Zustand state management stores
- Mock data for barbers, services, and bookings
- Core system interfaces (Account, Booking, Profile, etc.)
- Atomic component architecture

### Technical Decisions
- React Native with Expo for rapid cross-platform development
- Expo Router for file-based routing
- NativeWind (Tailwind CSS) for consistent styling
- Zustand for lightweight, scalable state management
- AsyncStorage for local persistence (no backend)
- TypeScript strict mode for type safety

### Placeholders (TODO for Development Phase)
- AI Hair Analysis (Camera tab)
- Real-time messaging and forum
- Payment integration
- Push notifications
- Map/location services
- Image upload functionality
- Analytics and tracking
