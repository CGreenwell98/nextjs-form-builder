import { NextRequest, NextResponse } from 'next/server';

interface DemoResponse {
  message: string;
  timestamp: string;
}

export async function GET(request: NextRequest): Promise<NextResponse<DemoResponse>> {
  try {
    // Simulate some processing
    await new Promise((resolve) => setTimeout(resolve, 500));

    const response: DemoResponse = {
      message: 'Welcome to the Next.js demo API!',
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { message: 'Internal Server Error', timestamp: new Date().toISOString() },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest): Promise<NextResponse<DemoResponse>> {
  try {
    const body = await request.json();

    const response: DemoResponse = {
      message: `Received: ${JSON.stringify(body)}`,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { message: 'Internal Server Error', timestamp: new Date().toISOString() },
      { status: 500 }
    );
  }
}
