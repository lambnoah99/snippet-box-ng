import { Database } from 'bun:sqlite';
import type { Snippet } from '../../models/snippet/snippet.model';

const db = new Database(`${import.meta.dir}/db.sqlite`);

db.run(`
CREATE TABLE IF NOT EXISTS Snippets (
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  language TEXT NOT NULL,
  code TEXT NOT NULL,
  docs TEXT,
  createdAt NUMBER NOT NULL,
  updatedAt NUMBER
)`);

export const snippetRoutes = {
  "/snippets": {
    GET: () => {
      const snippets: Snippet[] = db.query(`SELECT ROWID as id, title, description, language, createdAt FROM Snippets`).all() as Snippet[];
      return Response.json(snippets);
    },
  },
};
