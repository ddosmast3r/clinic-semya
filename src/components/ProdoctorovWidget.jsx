'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/Icon';

const profileUrl = 'https://prodoctorov.ru/zheleznovodsk/lpu/78593-semya/otzivi/';
const scriptId = 'prodoctorov-widget-script';

export function ProdoctorovWidget() {
  const containerRef = useRef(null);
  const widgetRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const container = containerRef.current;
    const widget = widgetRef.current;
    let cancelled = false;
    let timeoutId;

    const showWidget = () => {
      if (!widget.querySelector('.pd-widget')) return false;
      window.clearTimeout(timeoutId);
      if (!cancelled) setStatus('ready');
      return true;
    };
    const showFallback = () => {
      if (!cancelled && !showWidget()) setStatus('error');
    };
    const contentObserver = new MutationObserver(showWidget);
    contentObserver.observe(widget, { childList: true });

    const loadWidget = () => {
      if (cancelled) return;
      setStatus('loading');
      timeoutId = window.setTimeout(showFallback, 15000);
      document.getElementById(scriptId)?.remove();

      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://prodoctorov.ru/static/js/widget_big.js?v07';
      script.defer = true;
      script.onerror = showFallback;
      document.body.appendChild(script);
    };
    const lazyObserver = new IntersectionObserver((entries) => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      lazyObserver.disconnect();
      loadWidget();
    }, { rootMargin: '500px 0px' });

    if (!showWidget()) lazyObserver.observe(container);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      lazyObserver.disconnect();
      contentObserver.disconnect();
    };
  }, []);

  return <section className="section section--tinted prodoctorov-reviews" aria-labelledby="prodoctorov-reviews-title">
    <div className="container">
      <div className="section-heading">
        <div><span className="eyebrow">Новые отзывы</span><h2 id="prodoctorov-reviews-title">Отзывы на «Продокторов»</h2></div>
        <a className="button button--soft" href={profileUrl} target="_blank" rel="noreferrer">Перейти к профилю <Icon name="arrowUp" /></a>
      </div>
      <p className="prodoctorov-reviews__description">Актуальная информация загружается с независимой площадки. Здесь также можно оставить отзыв о посещении клиники.</p>
      <div className={`prodoctorov-widget prodoctorov-widget--${status}`} ref={containerRef}>
        <div id="pd_widget_big" data-lpu="78593" ref={widgetRef} hidden />
        {status !== 'ready' && <div className="prodoctorov-widget__fallback" role="status" aria-live="polite">
          <p>{status === 'error' ? 'Не удалось загрузить виджет. Отзывы доступны на сайте «Продокторов».' : 'Загружаем актуальные данные с сайта «Продокторов»…'}</p>
          {status === 'error' && <a className="text-link" href={profileUrl} target="_blank" rel="noreferrer">Читать отзывы на «Продокторов» <Icon name="arrowUp" /></a>}
        </div>}
      </div>
    </div>
  </section>;
}
