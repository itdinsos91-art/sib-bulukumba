export default async (req, context) => {
  return new Response(JSON.stringify({ status: 'ok', timestamp: Date.now() }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

export const config = {
  path: '/health',
};
