import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../db/db";
import * as schema from "../db/schema";
import { openAPI } from "better-auth/plugins";

if (!process.env.CLIENT_URL) {
  throw new Error("CLIENT_URL is not defined in the environment variables.");
}

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  
  // Dev environment ke saare edge-cases handle karne ke liye array badhayein
  trustedOrigins: [
    process.env.CLIENT_URL,
    "http://localhost:3001",
    "http://127.0.0.1:3001"
  ],

  // advanced: {
  //   // Cross-origin ports handling ke liye ise true rakhna zaroori hai
  //   crossSubdomainsConnection: true,
  // },

  plugins: [openAPI()],
});
