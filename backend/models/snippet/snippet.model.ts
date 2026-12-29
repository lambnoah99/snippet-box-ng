export interface Snippet {
    id: number,
    title: string;
    language: string;
    description: string;
    createdAt: number;
}

export interface SnippetDetails extends Snippet{
    code: string;
    docs?: string;
    updatedAt?: number;
}