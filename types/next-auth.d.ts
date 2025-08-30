import NextAuth from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: 'STUDENT' | 'PRO';
    };
  }

  interface User {
    id: string;
    role: 'STUDENT' | 'PRO';
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: string;
  }
}