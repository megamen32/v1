import { NextResponse } from 'next/server';

export async function GET() {
  return new NextResponse('We tried.', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
