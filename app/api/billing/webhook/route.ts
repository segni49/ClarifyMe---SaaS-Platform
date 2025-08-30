import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const signature = request.headers.get('x-intasend-signature');

    // In production, verify IntaSend webhook signature
    if (!signature) {
      return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
    }

    const event = JSON.parse(body);

    // Handle different IntaSend webhook events
    switch (event.event_type) {
      case 'COMPLETE':
        // Payment successful - upgrade user to PRO
        const userId = event.invoice?.customer?.id;
        if (userId) {
          // In production, update user role in database
          console.log(`Upgrading user ${userId} to PRO status`);
        }
        break;
        
      case 'FAILED':
        // Payment failed - notify user
        console.log('Payment failed:', event);
        break;
        
      default:
        console.log('Unhandled webhook event:', event.event_type);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: 'Webhook processing failed' },
      { status: 500 }
    );
  }
}