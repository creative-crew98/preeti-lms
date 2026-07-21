import type { Timestamp } from "firebase/firestore";

export type Role = "admin" | "coach" | "student";

export type UserDoc = {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  avatarUrl?: string;
  status: "active" | "blocked";
  coursesEnrolled?: number;
  createdAt?: Timestamp;
};

export type CategoryDoc = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  courseCount?: number;
  createdAt?: Timestamp;
};

export type CourseStatus = "draft" | "published" | "archived";

export type CourseDoc = {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  categoryName?: string;
  price: number;
  compareAtPrice?: number;
  status: CourseStatus;
  thumbnailUrl?: string;
  description?: string;
  moduleCount?: number;
  lessonCount?: number;
  enrollCount?: number;
  createdAt?: Timestamp;
};

export type EnrollmentDoc = {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  courseTitle: string;
  progress: number; // 0-100
  status: "active" | "completed" | "expired";
  enrolledAt?: Timestamp;
};

export type OrderStatus = "pending" | "paid" | "failed" | "refunded";

export type OrderDoc = {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  currency: string;
  status: OrderStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  couponCode?: string;
  createdAt?: Timestamp;
};

export type CouponDoc = {
  id: string;
  code: string;
  type: "percent" | "flat";
  value: number;
  maxUses?: number;
  usedCount?: number;
  expiresAt?: Timestamp;
  active: boolean;
  createdAt?: Timestamp;
};

export type TestimonialDoc = {
  id: string;
  name: string;
  role?: string;
  quote: string;
  avatarUrl?: string;
  rating?: number;
  featured?: boolean;
  createdAt?: Timestamp;
};

export type PostStatus = "draft" | "published";

export type PostDoc = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  coverUrl?: string;
  status: PostStatus;
  author?: string;
  createdAt?: Timestamp;
};

export type LiveClassDoc = {
  id: string;
  title: string;
  courseId?: string;
  courseTitle?: string;
  zoomLink?: string;
  scheduledAt?: Timestamp;
  durationMinutes?: number;
  status: "scheduled" | "live" | "completed" | "cancelled";
};
