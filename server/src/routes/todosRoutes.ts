// server/src/routes/todosRoutes.ts
import { Hono } from "hono";
import { getTodosByUserId } from "../db/queries";
import { HonoEnv } from "../types";
import { authMiddleware } from "../middleware/auth.middleware";

//  HonoEnv generic yahan pass karein taaki c.get("user") typed ho jaye
export const todos = new Hono<HonoEnv>();

todos.use(authMiddleware);
 
todos.get("/", async (c) => {
    // Ab 'user' sahi se infer hoga aur 'unknown' nahi rahega
    const user = c.get("user");
    try {
        const userTodos = await getTodosByUserId(user.id);
        //  Response return karna zaroori hai
        return c.json(userTodos); 
    } catch (error) {
        console.error('Error in fetching todos:', error);
        return c.json({ error: 'Failed to fetch todos' }, 500);
    }
});
