'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { paths } from '@/data/clinic';

const storageKey = 'clinic-cookie-consent-v1';

export function CookieConsent({ metricaId }) {
  const [consent, setConsent] = useState('unknown');

  useEffect(() => {
    try {
      setConsent(localStorage.getItem(storageKey) || 'unset');
    } catch {
      setConsent('unset');
    }
  }, []);

  const choose = value => {
    try {
      localStorage.setItem(storageKey, value);
    } catch {}
    setConsent(value);
  };

  return <>
    {consent === 'unset' && <aside className="cookie-consent" aria-label="Использование cookie" aria-live="polite">
      <p>Мы используем Яндекс Метрику для анализа посещаемости. Она начнёт работать только с вашего согласия. Подробнее — в <a href={paths.privacy}>политике конфиденциальности</a>.</p>
      <div className="cookie-consent__actions"><button className="button button--primary" type="button" onClick={() => choose('accepted')}>Принять</button><button className="button button--soft" type="button" onClick={() => choose('rejected')}>Отклонить</button></div>
    </aside>}
    {consent === 'accepted' && metricaId && <Script src="/assets/metrica.js" data-counter-id={metricaId} strategy="afterInteractive" />}
  </>;
}
