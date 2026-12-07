import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ redirect }) => redirect('/favicon.svg', 301);
