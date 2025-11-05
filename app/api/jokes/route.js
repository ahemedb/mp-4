export async function GET() {
  try {
    const res = await fetch('https://api.api-ninjas.com/v1/jokes', {
      headers: { 'X-Api-Key': process.env.API_NINJAS_KEY },
    });

    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: 'Failed to fetch joke' }),
        { status: res.status, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const data = await res.json();
    return new Response(JSON.stringify(data), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching joke:', error);
    return new Response(
      JSON.stringify({ error: 'Internal Server Error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
