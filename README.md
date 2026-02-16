live demo https://smart-book-app-eight.vercel.app/

🚧 Challenges Faced & Solutions
1️⃣ Firebase Auth Import Errors

Problem:
Initially encountered module import errors like:

Failed to resolve import "firebase/auth"


Solution:
Corrected import path by using:

import { GoogleAuthProvider } from "firebase/auth";


Instead of incorrectly importing from a local path.

2️⃣ Real-Time Sync Not Working

Problem:
Bookmarks were stored in React state only, so:

Data disappeared on refresh

No real-time sync across tabs

Solution:
Integrated Firestore and replaced local state logic with:

onSnapshot(query(...))


This enabled real-time updates and persistent cloud storage.

3️⃣ Data Privacy Between Users

Problem:
All users could potentially access the same collection.

Solution:
Added:

uid field in each bookmark document

Firestore query filtering by user.uid

Secure Firestore rules to restrict access

4️⃣ Environment Variables Not Loading in Production

Problem:
Firebase config worked locally but failed after deployment.

Solution:
Used Vite-compatible environment variables with VITE_ prefix and added them manually in Vercel project settings.

5️⃣ Google Login Failing on Deployed Site

Problem:
Google OAuth worked locally but failed on live URL.

Solution:
Added Vercel domain to:
Firebase → Authentication → Authorized Domains

📈 What I Learned

Implementing OAuth authentication securely

Using Firestore real-time listeners

Writing proper database security rules

Managing environment variables in Vite

Deploying full-stack apps on Vercel

Protecting routes using React Router

🔮 Future Improvements

Edit bookmark feature

Search & filter bookmarks

Bookmark categories

Dark mode

Pagination

User profile page

👨‍💻 Author

Shubham Singh
