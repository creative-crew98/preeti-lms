# Admin Dashboard — Setup Guide

Ye guide batati hai ki `/admin` console ko live Firebase project se kaise connect karein.

## 1. Firebase project banayein

1. https://console.firebase.google.com pe jaake naya project banayein.
2. **Build → Authentication → Get Started → Email/Password** enable karein.
3. **Build → Firestore Database → Create database** (production mode).
4. **Build → Storage** enable karein (agar course thumbnails Firebase Storage me rakhne hain; is project me Cloudinary use ho raha hai to ye optional hai).

## 2. Client keys lein

Project Settings → General → "Your apps" → Web app add karein → config object milega. Ye values `.env.local` me `NEXT_PUBLIC_FIREBASE_*` ke against daalein.

## 3. Admin (server) keys lein

Project Settings → Service Accounts → **Generate new private key**. Downloaded JSON se:
- `project_id` → `FIREBASE_ADMIN_PROJECT_ID`
- `client_email` → `FIREBASE_ADMIN_CLIENT_EMAIL`
- `private_key` → `FIREBASE_ADMIN_PRIVATE_KEY` (quotes ke andar, `\n` waise hi rehne dein)

## 4. `.env.local` banayein

```
cp .env.local.example .env.local
```
Sab values fill karein — Firebase, Razorpay, Cloudinary, Resend (jo abhi na ho wo blank chhod sakte hain, wo feature bas kaam nahi karega).

## 5. Firestore security rules deploy karein

```
npm install -g firebase-tools
firebase login
firebase init firestore   # existing project select karein, firestore.rules already hai
firebase deploy --only firestore:rules
```

## 6. Pehla admin account banayein

```
npm install
npm run create-admin -- "Preeti" admin@preetisoulpreneur.com "StrongPassword123"
```

Ye `users/{uid}` doc me `role: "admin"` set karta hai — is email/password se `/admin/login` par login karein.

## 7. Local me run karein

```
npm run dev
```
`/admin` par jaake login karein. Dashboard, Users, Courses, Categories, Enrollments, Orders, Coupons, Blog, Testimonials, Live Classes, Certificates, Analytics, Email Campaigns, Notifications, Settings — sab pages Firestore se real-time connected hain.

## Data model (Firestore collections)

| Collection | Purpose |
|---|---|
| `users` | Profiles + role (`admin` / `coach` / `student`) |
| `courses` | Course catalog |
| `categories` | Course categories |
| `enrollments` | Student ↔ course links + progress |
| `orders` | Razorpay orders/payments |
| `coupons` | Discount codes |
| `testimonials` | Homepage testimonials |
| `posts` | Blog posts |
| `live_classes` | Scheduled Zoom sessions |
| `certificates` | Issued certificates |
| `email_campaigns` | Sent email campaign log |
| `notifications` | Sent push notification log |
| `settings/site` | Site-wide settings (single doc) |

## Razorpay, Cloudinary, Resend, FCM — next steps

Ye admin panel Orders/Payments, Blog images, Email Campaigns, aur Push Notifications ke liye already wired hai (`app/api/admin/*` routes), bas unke API keys `.env.local` me chahiye:

- **Razorpay**: Dashboard → Settings → API Keys. Checkout flow (student-facing payment page) is admin build ke scope se bahar hai — wo agla phase hai jab student dashboard banega.
- **Cloudinary**: unsigned upload preset banayein Dashboard → Settings → Upload, phir `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` set karein.
- **Resend**: resend.com se API key + verified sending domain.
- **FCM**: same Firebase project ka messaging automatically kaam karega; students ka browser token `users/{uid}.fcmToken` me save hona chahiye (student app se, jab wo notification permission dete hain).

## Roadmap — agla kya banayein

Diagram ke hisaab se admin dashboard ab ready hai. Baaki phases jab chahiye ho bata dein:
- Student Dashboard + Course Player
- Public course catalog + checkout (Razorpay)
- Live class join flow, community forum, certificate PDF generation
- AI features (future phase)
