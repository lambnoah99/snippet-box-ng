import { snippetRoutes } from "./routes/snippets/snippets.routes";

const PORT = Number(import.meta.env.PORT) || 5000;

Bun.serve({
  port: PORT,
  routes: {
    ...snippetRoutes,
  },
});
