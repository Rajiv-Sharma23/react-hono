// server/src/middleware/auth.middleware.ts
import { createMiddleware } from "hono/factory";
import { auth } from "../lib/auth";
import { HonoEnv } from "../types"; // Import HonoEnv

//  createMiddleware ke sath <HonoEnv> generic bind karein
export const authMiddleware = createMiddleware<HonoEnv>(async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers });

  if (!session) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  c.set("user", session.user);
  c.set("session", session.session);
  return next();
});
