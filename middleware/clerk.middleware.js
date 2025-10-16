import { ClerkExpressRequireAuth } from "@clerk/clerk-sdk-node";

export const clerkMiddleware = ClerkExpressRequireAuth({
  apiKey: process.env.CLERK_SECRET_KEY,
});
