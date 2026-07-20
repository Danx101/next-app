'use client';

import { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { pushToDataLayer } from '@/app/lib/gtm';

export default function LoginAnalytics() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const isLoginSuccess = searchParams.get('login') === 'success';

  useEffect(() => {
    if (!isLoginSuccess) return;

    pushToDataLayer({ event: 'login', method: 'credentials' });

    const params = new URLSearchParams(searchParams.toString());
    params.delete('login');
    router.replace(params.size ? `${pathname}?${params}` : pathname, {
      scroll: false,
    });
  }, [isLoginSuccess, pathname, router, searchParams]);

  return null;
}
