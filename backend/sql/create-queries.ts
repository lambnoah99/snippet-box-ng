export const createSnippetsTable: string = `
CREATE TABLE IF NOT EXISTS Snippets (
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  language TEXT NOT NULL,
  code TEXT NOT NULL,
  docs TEXT,
  createdAt NUMBER NOT NULL,
  updatedAt NUMBER
)`