'use client';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase-auth';
import { useRouter, usePathname } from 'next/navigation';

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      
      // If not logged in and not already on the login page, redirect to login
      if (!currentUser && pathname !== '/admin/login') {
        router.push('/admin/login');
      }
      
      // If logged in and on the login page, redirect to admin dashboard
      if (currentUser && pathname === '/admin/login') {
        router.push('/admin');
      }
    });
    
    return () => unsubscribe();
  }, [router, pathname]);

  if (loading) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#0B0F19] text-slate-300"
        style={{ colorScheme: 'dark' }}
      >
        <div className="flex flex-col items-center gap-3.5">
          <span className="w-10 h-10 rounded-lg p-1.5 flex items-center justify-center bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="SizeSnap"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </span>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span className="w-3.5 h-3.5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
            <span>Verifying session...</span>
          </div>
        </div>
      </div>
    );
  }

  // Allow rendering if user is authenticated OR if they are currently on the login page
  if (user || pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Fallback (should be caught by the redirect anyway)
  return null;
}
