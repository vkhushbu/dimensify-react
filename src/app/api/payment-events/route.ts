import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get('token');
  if (token) {
    global.authToken = token;
  }

  const stream = new ReadableStream({
    start(controller) {
      global.paymentEventController = controller;

      // Send keepalive ping every 30 seconds
      const interval = setInterval(() => {
        try {
          controller.enqueue('data: ping\n\n');  // This is received as event.data === 'ping'
        } catch (e) {
          clearInterval(interval);
        }
      }, 30000);

      // Cleanup on close
      return () => {
        clearInterval(interval);
      };
    }
  });

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no', // Disable nginx buffering
    },
  });
} 