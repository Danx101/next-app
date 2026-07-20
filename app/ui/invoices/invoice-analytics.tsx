'use client';

import { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { pushToDataLayer } from '@/app/lib/gtm';

export default function InvoiceAnalytics() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const event = searchParams.get('invoice_event');
  const invoiceId = searchParams.get('invoice_id');

  useEffect(() => {
    if (!event) return;

    pushToDataLayer({
      event: `invoice_${event}`,
      invoice_id: invoiceId ?? undefined,
    });

    const params = new URLSearchParams(searchParams.toString());
    params.delete('invoice_event');
    params.delete('invoice_id');
    router.replace(params.size ? `${pathname}?${params}` : pathname, {
      scroll: false,
    });
  }, [event, invoiceId, pathname, router, searchParams]);

  return null;
}
