import { snippetRoutes } from "./routes/snippets/snippets.routes";

const PORT = Number(import.meta.env.PORT) || 5000;

const server = Bun.serve({
  port: PORT,
  routes: {
    ...snippetRoutes,
  },
});

console.info(`Server started on Port ${server.port}`);