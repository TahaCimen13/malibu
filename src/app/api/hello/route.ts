import { NextRequest, NextResponse } from 'next/server';

// Edge Runtime Example - Runs on Vercel Edge Network
export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || 'Guest';

  // Get request location information (available in Edge Runtime)
  const geo = (request as any).geo;
  const country = geo?.country || 'Unknown';
  const city = geo?.city || 'Unknown';
  const region = geo?.region || 'Unknown';

  return NextResponse.json(
    {
      message: `Hello, ${name}! Welcome to Malibu Resort`,
      location: {
        country,
        city,
        region,
      },
      timestamp: new Date().toISOString(),
      edge: true,
    },
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
      },
    }
  );
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    return NextResponse.json(
      {
        received: body,
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
