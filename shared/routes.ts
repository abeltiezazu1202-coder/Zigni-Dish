import { z } from 'zod';

export const api = {
  likes: {
    get: {
      method: 'GET' as const,
      path: '/api/likes',
      responses: {
        200: z.object({ count: z.number() }),
      },
    },
    increment: {
      method: 'POST' as const,
      path: '/api/likes',
      responses: {
        200: z.object({ count: z.number() }),
      },
    },
  },
};
