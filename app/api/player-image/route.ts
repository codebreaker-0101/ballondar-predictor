import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const playerName = searchParams.get('name');

  if (!playerName) {
    return NextResponse.json({ error: 'Player name is required' }, { status: 400 });
  }

  try {
    // Using a public Unsplash source for football/soccer context
    const query = encodeURIComponent(`${playerName} football player`);
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&per_page=1&orientation=portrait`,
      {
        headers: {
          Authorization: `Client-ID ${process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY || 'v_G_v_G_v_G_v_G_v_G_v_G_v_G_v_G_v_G_v_G_v_G'}`, // Placeholder or Env
        },
      }
    );

    const data = await response.json();
    const imageUrl = data.results?.[0]?.urls?.regular || null;

    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error('Error fetching image from Unsplash:', error);
    return NextResponse.json({ error: 'Failed to fetch image' }, { status: 500 });
  }
}
