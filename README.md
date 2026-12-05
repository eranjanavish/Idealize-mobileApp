# SmartGov – Citizen Mobile Application

SmartGov is a citizen engagement and government administration platform designed to simplify access to public services in Sri Lanka. It provides citizens with a centralized mobile platform to discover government services, submit applications, track progress, and interact with government-related services.

This repository contains the citizen-facing mobile application developed as part of the Idealize hackathon organized by AIESEC in Sri Lanka.

## Features

- **Citizen Authentication** – Registration and login interfaces.
- **Government Services** – Browse, search, and explore available government services.
- **Digital Applications** – Submit applications through structured, multi-step forms.
- **Document Uploads** – Attach supporting documents to service applications.
- **Application Tracking** – Monitor application statuses and view progress timelines.
- **Notifications** – Receive application updates and important announcements.
- **GovAI Chatbot** – An AI assistant interface for helping citizens navigate government services.
- **Citizen Profile** – Manage personal account information.

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile development |
| Expo | Development and build tooling |
| TypeScript | Type-safe application development |
| Expo Router | File-based navigation |
| NativeWind | Styling with Tailwind CSS |
| TanStack Query | Server-state management |
| React Hook Form | Form management |
| Zod | Schema validation |
| Axios | HTTP client |
| Lucide React Native | Icons |

## Project Structure

```text
Idealize-mobileApp/
│
├── app/                    # Application screens and navigation
│   ├── (auth)/             # Authentication screens
│   ├── (tabs)/             # Main tab navigation
│   ├── application/        # Application tracking
│   ├── apply/              # Digital application forms
│   └── service-detail/     # Government service details
│
├── api/                    # API client configuration
├── assets/                 # Images, fonts and other assets
├── components/             # Reusable UI components
├── constants/              # Theme and application constants
├── features/               # Feature-based modules
│   ├── applications/
│   ├── auth/
│   ├── notifications/
│   └── services/
│
├── hooks/                  # Custom React hooks
├── store/                  # Application state management
├── utils/                  # Utility functions
│
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- Expo Go (for testing on a physical device)

### Clone the Repository

```bash
git clone https://github.com/eranjanavish/Idealize-mobileApp.git
```

### Navigate to the Project

```bash
cd Idealize-mobileApp
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npx expo start
```

### Run the Application

- **Android:** Scan the QR code using Expo Go.
- **iOS:** Scan the QR code using the Camera app and open it in Expo Go.
- **Emulator:** Press `a` for Android or `i` for the iOS simulator (requires Xcode on macOS).

## Architecture

The application follows a feature-based structure to keep related functionality organized and maintainable.

- **Screens:** Application pages and navigation are managed through Expo Router.
- **Components:** Reusable UI elements are separated from screen-level logic.
- **Features:** Each major feature maintains its own API functions, hooks, types, and schemas.
- **API Layer:** Centralized HTTP client configuration for communication with backend services.
- **State Management:** TanStack Query handles asynchronous server state, while application context manages authentication state.

## Related Project

SmartGov is part of a larger citizen engagement and government administration platform.

This repository focuses on the citizen-facing mobile application.

## Team

Developed as part of Idealize, organized by AIESEC in Sri Lanka.

## License

This project was developed as part of a hackathon. Please contact the project contributors before reusing or distributing the source code.
