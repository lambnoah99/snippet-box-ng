import { Database } from 'bun:sqlite';
import { createSnippetsTable } from '../../sql/create-queries';
import { selectAllSnippets } from '../../sql/select-queries';

import type { Snippet } from '../../models/snippet/snippet.model';

const db = new Database(`db.sqlite`);

db.run(createSnippetsTable);

export const snippetRoutes = {
  "/snippets": {
    GET: () => {
      const snippets: Snippet[] = db.query(selectAllSnippets).all() as Snippet[];
      return Response.json(snippets);
    },
  },
};
