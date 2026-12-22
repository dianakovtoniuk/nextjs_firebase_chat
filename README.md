# Next.js Firebase Chat

Real-time one-to-one chat app built with Next.js and Firebase.
![Chat screenshot](screenshots/chat.png)

## Features

- Email and password authentication
- Random avatar generation on sign up
- User list and private chatrooms
- Real-time messaging with Firestore listeners
- Emoji picker
- Image sharing

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Firebase (Authentication, Firestore, Storage)
- Tailwind CSS
- DaisyUI

## Getting Started

1. Clone the repository and install dependencies:

```bash
git clone https://github.com/KovtoniukDiana/nextjs-firebase-chat.git
cd nextjs-firebase-chat
npm install
```

2. Create a Firebase project and enable Email/Password authentication, Firestore and Storage.

3. Add your Firebase config to `lib/firebase.ts`.

4. Create a Firestore composite index for the `messages` collection: `chatRoomId` (ascending), `time` (ascending).

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
