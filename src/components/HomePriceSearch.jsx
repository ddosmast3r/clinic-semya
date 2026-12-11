'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { paths } from '@/data/clinic';
import { prices } from '@/data/prices';
import { Icon } from '@/components/Icon';
import { formatPrice, matchesPriceSearch, normalize, plural, priceSearchText } from '@/utils/catalog';

const items = prices.flatMap(category => category.items.map((item, index) => ({
  ...item,
  categoryName: category.name,
  normalizedName: normalize(item.name),
  search: priceSearchText(item.name, category),
  key: `${category.id}-${index}`,
})));
const listId = 'home-price-suggestions';
const optionId = index => `${listId}-${index}`;
const priceUrl = query => `${paths.prices}?q=${encodeURIComponent(query)}`;
const noResults = 'Ничего не найдено. Попробуйте другое название услуги.';

function nameMatchRank(name, query, terms) {
  if (name.startsWith(query)) return 0;
  if (name.includes(query)) return 1;
  return matchesPriceSearch(name, terms) ? 2 : 3;
}

export function HomePriceSearch() {
  const router = useRouter();
  const formRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const search = normalize(query);
  const results = useMemo(() => {
    if (search.length < 2) return [];
    const terms = search.split(' ');
    return items.filter(item => matchesPriceSearch(item.search, terms)).sort((first, second) => (
      nameMatchRank(first.normalizedName, search, terms) - nameMatchRank(second.normalizedName, search, terms)
    ));
  }, [search]);
  const showPanel = open && search.length >= 2;
  const suggestions = results.slice(0, 6);
  const showList = showPanel && suggestions.length > 0;
  const resultCount = `${results.length} ${plural(results.length, ['результат', 'результата', 'результатов'])}`;

  useEffect(() => {
    const closeOnOutsideClick = event => {
      if (formRef.current?.contains(event.target)) return;
      setOpen(false);
      setActive(-1);
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, []);
  useEffect(() => {
    if (showList && active >= 0) {
      listRef.current?.querySelector(`#${optionId(active)}`)?.scrollIntoView({ block: 'nearest' });
    }
  }, [active, showList]);

  const close = () => {
    setOpen(false);
    setActive(-1);
  };
  const choose = item => {
    setQuery(item.name);
    close();
    router.push(priceUrl(item.name));
  };
  const handleInputKey = event => {
    if (event.nativeEvent.isComposing) return;
    if (suggestions.length && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
      event.preventDefault();
      setOpen(true);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const last = suggestions.length - 1;
      setActive(current => current < 0 ? (step === 1 ? 0 : last) : (current + step + suggestions.length) % suggestions.length);
    } else if (event.key === 'Enter' && showList && suggestions[active]) {
      event.preventDefault();
      choose(suggestions[active]);
    }
  };
  const handleEscape = event => {
    if (!showPanel || event.key !== 'Escape' || event.nativeEvent.isComposing) return;
    event.preventDefault();
    inputRef.current?.focus();
    close();
  };

  return <form className="home-price-form" action={paths.prices} method="get" ref={formRef}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
    onKeyDown={handleEscape}>
    <label htmlFor="home-price-search">Что вы хотите найти?</label>
    <div className="home-price-autocomplete">
      <div className="search-field search-field--large">
        <Icon name="search" />
        <input id="home-price-search" name="q" type="search" ref={inputRef}
          placeholder="Например, УЗИ или приём гинеколога" autoComplete="off" value={query}
          role="combobox" aria-autocomplete="list" aria-expanded={showList}
          aria-controls={showList ? listId : undefined}
          aria-activedescendant={showList && suggestions[active] ? optionId(active) : undefined}
          onChange={event => { setQuery(event.target.value); setActive(-1); setOpen(true); }}
          onFocus={() => setOpen(true)} onKeyDown={handleInputKey} />
        <button className="button button--light" type="submit">Найти <Icon name="arrow" /></button>
      </div>
      <p className="sr-only" role="status">{showPanel && (showList ? resultCount : noResults)}</p>
      {showPanel && <div className="home-price-suggestions">
        {showList ? <>
          <div className="home-price-suggestions__meta"><strong>Подходящие услуги</strong><span>{resultCount}</span></div>
          <ul className="home-price-suggestions__list" id={listId} role="listbox" aria-label="Подходящие услуги" tabIndex={-1} ref={listRef}>
            {suggestions.map((item, index) => {
              const price = formatPrice(item.price);
              return <li key={item.key} role="presentation">
                <button className="home-price-suggestion" id={optionId(index)} type="button" role="option"
                  tabIndex={-1} aria-selected={active === index} onMouseDown={event => event.preventDefault()}
                  onClick={() => choose(item)}>
                  <span className="home-price-suggestion__main"><strong>{item.name}</strong><small>{item.categoryName}</small></span>
                  <span className="home-price-suggestion__price">{price ? `${price.from ? 'от ' : ''}${price.amount}` : 'Уточнить'}</span>
                </button>
              </li>;
            })}
          </ul>
          <button className="home-price-suggestions__all" type="submit">Все результаты <Icon name="arrow" /></button>
        </> : <p className="home-price-suggestions__empty">{noResults}</p>}
      </div>}
    </div>
    <div className="popular-searches"><span>Часто ищут:</span><Link href={priceUrl('УЗИ')}>УЗИ</Link><Link href={priceUrl('приём')}>Приём врача</Link><Link href={priceUrl('пломба')}>Пломба</Link></div>
  </form>;
}
