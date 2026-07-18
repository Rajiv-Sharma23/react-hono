// server/src/index.ts
import { Hono } from "hono";
import { auth } from "./lib/auth";
import { cors } from "hono/cors";
import { todos } from "./routes/todosRoutes"; 
import { HonoEnv } from "./types";

const app = new Hono<HonoEnv>().basePath("/api");

app.use(
  "/*",
  cors({
    origin: "http://localhost:3001", // Aapke Frontend ka exact URL
    credentials: true, // Better-Auth cookies ke liye mandatory hai
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["POST", "GET", "OPTIONS"],
  }),
);

const router = app;
app
  .on(["POST", "GET"], "/auth/*", (c) => auth.handler(c.req.raw))
  .get("/", (c) => {
    return c.text("Hello Hono!");
  })
  .route("/todos", todos);
// .get('/todos', async (c) => {
//    try {
//     const todos = await getTodos();
//     return c.json(todos);
//    } catch (error) {
//     console.error('Error in fetching todos:', error);
//     return c.json({ error: 'Failed to fetch todos' }, 500);
//    }
// })
// .get('/people', (c) => {
//   const people = [
//     { id: 1, name: 'Alice' },
//     { id: 2, name: 'Bob' },
//     { id: 3, name: 'Charlie' },
//   ]
//   return c.json(people)
// });

export type AppType = typeof router;
export default app;