# Technical Decisions

## Why Expo?
**Decision:** Use Expo SDK 52+ instead of bare React Native.

**Rationale:**
- Rapid development with managed workflow
- Built-in OTA updates
- Excellent tooling (Expo Go for testing)
- Simplified native module management
- File-based routing with Expo Router
- Strong community and documentation

**Trade-offs:**
- Slightly larger app size
- Limited native module flexibility (mitigated by Expo Modules API)

---

## Why Expo Router?
**Decision:** File-based routing instead of React Navigation.

**Rationale:**
- Simpler mental model (file = route)
- Native deep linking support
- Built-in stack/tab/drawer navigators
- Type-safe routing
- Convention over configuration

---

## Why NativeWind?
**Decision:** Tailwind CSS for React Native instead of StyleSheet.

**Rationale:**
- Rapid UI development with utility classes
- Consistent design system enforcement
- Familiar syntax for web developers
- Easy RTL support with logical properties
- Smaller bundle than styled-components

---

## Why Zustand?
**Decision:** Zustand instead of Redux or Context API.

**Rationale:**
- Minimal boilerplate
- Excellent TypeScript support
- No providers needed
- Lightweight (~1KB)
- Easy to understand and debug
- Scales well for our needs

**Trade-offs:**
- Less ecosystem middleware than Redux

---

## Why i18next?
**Decision:** i18next + react-i18next for internationalization.

**Rationale:**
- Industry standard
- Excellent React Native support
- RTL/LTR direction handling
- Pluralization and formatting
- Namespace support for organization

---

## Why AsyncStorage?
**Decision:** Local persistence only (no backend in Foundation).

**Rationale:**
- Foundation phase requires no backend
- AsyncStorage is simple and reliable
- Easy to swap for real backend later
- Interfaces are already defined for migration

**Migration Plan:**
- Replace mock implementations with API calls
- Keep interfaces intact
- Add caching layer on top of AsyncStorage

---

## Why TypeScript Strict?
**Decision:** Enable all strict flags.

**Rationale:**
- Catch bugs at compile time
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring
- No `any` types allowed

---

## RTL First
**Decision:** Arabic (RTL) as default layout.

**Rationale:**
- Primary market is Algeria (Arabic-speaking)
- Easier to build RTL-first than retrofit
- i18next handles direction switching automatically
- Flexbox `row-reverse` handled by NativeWind

---

## Atomic Design
**Decision:** Atomic component architecture.

**Rationale:**
- Atoms: Basic building blocks (Button, Input, Text)
- Molecules: Simple combinations (SearchBar, BarberCard)
- Organisms: Complex sections (HomeHeader, CategoryList)
- Templates: Page layouts
- Consistent and reusable
- Easy to test and maintain
