# Hallaqi (حلاقي)

> **"ثقة تبدأ بالعناية."** — Trust begins with care.

A barber booking app for Algeria, built as the foundation for a comprehensive personal care ecosystem.

![Version](https://img.shields.io/badge/version-0.1.0--foundation-blue)
![Expo](https://img.shields.io/badge/Expo-SDK%2052-000020?logo=expo)
![React Native](https://img.shields.io/badge/React%20Native-0.76-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/your-org/hallaqi.git
cd hallaqi

# Install dependencies
npm install

# Start the development server
npx expo start
```

Scan the QR code with **Expo Go** (iOS/Android) to preview the app.

## 📱 Features

### Foundation Phase (Current)
- ✅ Beautiful home feed with Algerian barbers
- ✅ Search with filters and recent searches
- ✅ AI Camera placeholder (signature feature)
- ✅ Community forum placeholder
- ✅ Profile with bookings and settings
- ✅ Phone authentication (UI)
- ✅ Arabic/English language switch
- ✅ RTL layout support
- ✅ Mock data with realistic Algerian context

### Coming Soon
- 🤖 AI Hair Analysis
- 💬 Real-time Community Forum
- 💳 Payment Integration
- 🗺️ Maps and Location
- 🔔 Push Notifications
- 📸 Image Upload

## 🏗️ Architecture

```
hallaqi/
├── src/
│   ├── app/              # Expo Router (file-based routing)
│   ├── components/       # Atomic design (atoms → molecules → organisms)
│   ├── core/             # Business logic interfaces + mock data
│   ├── theme/            # Design tokens (colors, typography, spacing)
│   ├── hooks/            # Custom React hooks
│   ├── stores/           # Zustand global state
│   ├── i18n/             # Translations (AR + EN)
│   ├── types/            # Global TypeScript types
│   ├── utils/            # Helpers and validators
│   └── config/           # App configuration
├── docs/                 # Vision, roadmap, and decisions
└── assets/               # Fonts, images, icons
```

## 🎨 Design System

- **Primary:** Deep Trust Blue (`#1A3A5C`)
- **Accent:** Warm Sand (`#E8925C`)
- **Mood:** Minimal, Clean, Modern, Calm
- **Icons:** Lucide React Native
- **Typography:** Inter (EN) + Noto Sans Arabic (AR)

## 🧭 Navigation

5-tab TikTok-style bottom navigation:

| Tab | Screen | Status |
|-----|--------|--------|
| 🏠 | Home (الرئيسية) | ✅ Implemented |
| 🔍 | Search (البحث) | ✅ Implemented |
| 📷 | Camera (AI) | ✅ Placeholder |
| 💬 | Forum (المنتدى) | ✅ Placeholder |
| 👤 | Profile (الملف) | ✅ Implemented |

## 🛠️ Tech Stack

- **Framework:** React Native with Expo SDK 52+
- **Language:** TypeScript (strict mode)
- **Navigation:** Expo Router
- **Styling:** NativeWind (Tailwind CSS)
- **State:** Zustand
- **i18n:** i18next + react-i18next
- **Icons:** Lucide React Native
- **Storage:** AsyncStorage (mock backend)

## 📝 Documentation

- [Vision](docs/vision.md) — Project vision and philosophy
- [Roadmap](docs/roadmap.md) — Development phases and timeline
- [Decisions](docs/decisions.md) — Technical decision records

## 🤝 Contributing

This is a foundation build. All complex features are marked with TODO comments for the development phase.

## 📄 License

MIT License — see [LICENSE](LICENSE)

---

**Built with ❤️ for Algeria.**
