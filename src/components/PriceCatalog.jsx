'use client';

import { useEffect, useMemo, useState } from 'react';
import { clinic } from '@/data/clinic';
import { Icon } from '@/components/Icon';
import { PriceRows } from '@/components/Ui';
import { matchesPriceSearch, normalize, plural, priceSearchText } from '@/utils/catalog';

export function PriceCatalog({ categories }) {
  const [selected, setSelected] = useState(categories[0].id);
  const [query, setQuery] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSelected(categories.some(category => category.id === params.get('category')) ? params.get('category') : categories[0].id);
    setQuery(params.get('q') || '');
    setReady(true);
  }, [categories]);
  useEffect(() => {
    if (!ready) return;
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set('q', query.trim()); else url.searchParams.delete('q');
    if (selected === categories[0].id && !query.trim()) url.searchParams.delete('category'); else url.searchParams.set('category', selected);
    window.history.replaceState({}, '', `${url.pathname}${url.search}`);
  }, [query, selected, categories, ready]);
  const currentCategory = categories.find(category => category.id === selected);
  const results = useMemo(() => {
    const search = normalize(query);
    if (!search) return currentCategory.items.map(item => ({ ...item, categoryName: currentCategory.name }));
    const terms = search.split(' ');
    return categories.flatMap(category => category.items
      .filter(item => matchesPriceSearch(priceSearchText(item.name, category), terms))
      .map(item => ({ ...item, categoryName: category.name })));
  }, [categories, currentCategory, query]);
  const chooseCategory = id => { setSelected(id); setQuery(''); };
  const reset = () => setQuery('');

  return <>
    <div className="price-search">
      <div className="search-field search-field--prices">
        <Icon name="search" />
        <label className="sr-only" htmlFor="price-search">Поиск по всему прайсу</label>
        <input id="price-search" type="search" placeholder="Найти услугу или направление" autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} />
        <button className="search-clear" type="button" data-price-clear aria-label="Очистить поиск" hidden={!query} onClick={reset}><Icon name="close" /></button>
      </div>
    </div>
    <label className="mobile-category-select"><span>Направление</span><select id="price-category-select" value={selected} onChange={event => chooseCategory(event.target.value)}>{categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
    <div className="prices-layout"><aside className="price-categories"><span className="eyebrow">Направления</span><div role="group" aria-label="Категории цен">{categories.map((category, index) => <button key={category.id} type="button" className={`price-category ${selected === category.id ? 'is-active' : ''}`} data-category={category.id} aria-pressed={selected === category.id} onClick={() => chooseCategory(category.id)}><span className="price-category__number">0{index + 1}</span><span>{category.name}</span><small>{category.items.length}</small></button>)}</div></aside>
      <div className="prices-result">
        <div className="prices-result__heading prices-result__heading--catalog">
          <h2 data-prices-title>{query ? `По запросу «${query.trim()}»` : currentCategory.name}</h2>
          <span data-prices-count>{results.length} {plural(results.length, ['услуга', 'услуги', 'услуг'])}</span>
          <p className="prices-result__note" hidden={!results.length}><Icon name="info" />Уточняйте стоимость перед визитом.</p>
        </div>
        <p className="search-mode-note" data-search-mode-note hidden={!query}>Поиск работает по всему прайсу. Очистите запрос, чтобы вернуться к выбранному направлению.</p>
        <div className="price-list" data-prices-list aria-live="polite" hidden={!results.length}><PriceRows items={results} showCategory={Boolean(query)} /></div>
        <div className="empty-state" data-prices-empty hidden={results.length !== 0}><span><Icon name="search" /></span><h2>Ничего не найдено</h2><p>Проверьте написание или попробуйте более короткий запрос.</p><button className="button button--soft" type="button" data-price-reset onClick={reset}>Очистить поиск</button><a className="text-link" href={clinic.phoneHref}>Уточнить у администратора</a></div>
        <div className="prices-help"><p>Не нашли нужную услугу? Её стоимость можно уточнить у администратора.</p><a href={clinic.phoneHref}><Icon name="phone" /> {clinic.phone}</a></div>
      </div></div><p className="prices-disclaimer">Названия, разделы и суммы перенесены с действующего сайта клиники. Похожие позиции сохранены отдельно: их состав и стоимость необходимо уточнить перед визитом. Слово «от» означает минимальную стоимость; итог зависит от согласованного объёма услуги.</p>
  </>;
}
