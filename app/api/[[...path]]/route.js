import { NextResponse } from 'next/server';

// Health check and basic API route
async function handleRequest(request) {
  const url = new URL(request.url);
  const path = url.pathname.replace('/api', '');

  // Health check
  if (path === '/health' || path === '/') {
    return NextResponse.json({
      status: 'ok',
      message: 'The Legal Project API is running',
      timestamp: new Date().toISOString(),
    });
  }

  // Courses endpoint
  if (path === '/courses') {
    const courses = [
      {
        id: '1',
        title: 'CLAT Daily Practice (Free)',
        instructor: 'Sourabh Kartikey',
        badge: 'Free',
        price: 0,
        category: 'Practice',
      },
      {
        id: '2',
        title: 'Legal Reasoning Masterclass',
        instructor: 'Sourabh Kartikey',
        badge: 'Hustler Batch 2027',
        price: 4999,
        category: 'Course',
      },
      {
        id: '3',
        title: 'Quantitative Techniques for CLAT',
        instructor: 'Sourabh Kartikey',
        badge: 'Popular',
        price: 2499,
        category: 'Course',
      },
      {
        id: '4',
        title: 'Current Affairs & GK (Free)',
        instructor: 'Sourabh Kartikey',
        badge: 'Free',
        price: 0,
        category: 'Practice',
      },
      {
        id: '5',
        title: 'English & Comprehension Pro',
        instructor: 'Sourabh Kartikey',
        badge: 'Hustler Batch 2027',
        price: 3499,
        category: 'Course',
      },
      {
        id: '6',
        title: 'Full CLAT Mock Test Series',
        instructor: 'Sourabh Kartikey',
        badge: 'New',
        price: 1999,
        category: 'Mock Tests',
      },
    ];
    return NextResponse.json({ courses });
  }

  return NextResponse.json({ error: 'Not found' }, { status: 404 });
}

export async function GET(request) {
  return handleRequest(request);
}

export async function POST(request) {
  return handleRequest(request);
}

export async function PUT(request) {
  return handleRequest(request);
}

export async function DELETE(request) {
  return handleRequest(request);
}
