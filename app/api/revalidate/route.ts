export async function GET(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const url = new URL(request.url);

  if (secret && url.searchParams.get('secret') !== secret) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  return Response.json({
    ok: true,
    revalidatedAt: new Date().toISOString()
  });
}
