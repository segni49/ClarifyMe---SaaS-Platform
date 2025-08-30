import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { planType } = await request.json();

    if (planType !== 'PRO') {
      return NextResponse.json(
        { error: 'Invalid plan type' },
        { status: 400 }
      );
    }

    // IntaSend payment integration
    const paymentData = {
      amount: 9.00,
      currency: 'USD',
      email: session.user.email,
      userId: session.user.id,
      planType: 'PRO',
      // In production, add actual IntaSend configuration
      returnUrl: `${process.env.NEXTAUTH_URL}/billing/success`,
      cancelUrl: `${process.env.NEXTAUTH_URL}/billing/cancel`,
    };

    // Mock IntaSend API call
    const mockPaymentUrl = `https://sandbox.intasend.com/checkout/${Date.now()}`;

    return NextResponse.json({
      paymentUrl: mockPaymentUrl,
      sessionId: `session_${Date.now()}`,
      message: 'Payment session created successfully'
    });
  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}