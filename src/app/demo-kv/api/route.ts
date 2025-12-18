import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

export const runtime = 'edge';

export async function GET() {
  try {
    // Get current count
    const count = await kv.get('visitor-count') || 0;

    return NextResponse.json({ count });
  } catch (error) {
    console.error('KV Error:', error);
    return NextResponse.json(
      { error: 'KV database not configured. Please create a KV store on Vercel dashboard.' },
      { status: 500 }
    );
  }
}

export async function POST() {
  try {
    // Increment count
    const count = await kv.incr('visitor-count');

    return NextResponse.json({ count });
  } catch (error) {
    console.error('KV Error:', error);
    return NextResponse.json(
      { error: 'KV database not configured. Please create a KV store on Vercel dashboard.' },
      { status: 500 }
    );
  }
}
