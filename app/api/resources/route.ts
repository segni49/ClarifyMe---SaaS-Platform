import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const topic = searchParams.get('topic');
    const type = searchParams.get('type');

    // Mock resource recommendations (in production, integrate with affiliate APIs)
    const resources = [
      {
        id: '1',
        title: topic ? `Complete Guide to ${topic}` : 'The Art of Learning',
        type: 'book',
        description: 'Comprehensive resource covering fundamental concepts and advanced techniques.',
        author: 'Expert Author',
        rating: 4.8,
        price: '$15.99',
        affiliateUrl: 'https://amazon.com/affiliate-link',
        isPremium: false
      },
      {
        id: '2',
        title: topic ? `${topic} Video Course` : 'Advanced Learning Techniques',
        type: 'course',
        description: 'Interactive video course with hands-on exercises and real-world projects.',
        author: 'Online Academy',
        rating: 4.9,
        price: '$89.99',
        affiliateUrl: 'https://udemy.com/affiliate-link',
        isPremium: true
      },
      {
        id: '3',
        title: topic ? `${topic} Research Papers` : 'Latest Learning Research',
        type: 'article',
        description: 'Curated collection of research papers and academic articles.',
        author: 'Research Institute',
        rating: 4.7,
        price: 'Free',
        affiliateUrl: 'https://scholar.google.com',
        isPremium: session.user.role === 'PRO'
      }
    ];

    // Filter based on user's subscription level
    const filteredResources = resources.filter(resource => 
      !resource.isPremium || session.user.role === 'PRO'
    );

    return NextResponse.json({
      resources: filteredResources,
      totalCount: filteredResources.length
    });
  } catch (error) {
    console.error('Resources API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}