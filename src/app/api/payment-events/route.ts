import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get('token');
  if (token) {
    global.authToken = token;
  }

  const stream = new ReadableStream({
    start(controller) {
      // Store this controller in a global map to be used by webhook
      global.paymentEventController = controller;
    }
  });

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
} 