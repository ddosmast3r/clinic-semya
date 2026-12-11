'use client';

import { useEffect, useMemo, useState } from 'react';
import { clinic } from '@/data/clinic';
import { Icon } from '@/components/Icon';
import { DoctorCard } from '@/components/Ui';
import { normalize, plural } from '@/utils/catalog';

const filters = ['Терапевты', 'Стоматология', 'Диагностика', 'Хирургия', 'Детские врачи'];
const synonyms = { 'терапия': 'терапевт', 'педиатрия': 'педиатр', 'кардиология': 'кардиолог', 'неврология': 'невролог', 'эндокринология': 'эндокринолог', 'офтальмология': 'офтальмолог', 'отоларингология': 'отоларинголог' };

export function DoctorsCatalog({ doctors }) {
  const [query, setQuery] = useState('');
  const [direction, setDirection] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get('q') || '');
    const requested = params.get('direction') || '';
    setDirection(filters.includes(requested) ? requested : '');
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set('q', query.trim()); else url.searchParams.delete('q');
    if (direction) url.searchParams.set('direction', direction); else url.searchParams.delete('direction');
    window.history.replaceState({}, '', `${url.pathname}${url.search}`);
  }, [query, direction, ready]);

  const visibleDoctors = useMemo(() => {
    const rawQuery = normalize(query);
    const search = synonyms[rawQuery] || rawQuery;
    return doctors.filter(doctor => {
      const matchesQuery = !search || normalize(`${doctor.name} ${doctor.specialty} ${doctor.filters.join(' ')}`).includes(search);
      const matchesDirection = search || !direction || doctor.filters.includes(direction);
      return matchesQuery && matchesDirection;
    });
  }, [doctors, query, direction]);
  const chooseDirection = value => { setDirection(value); setQuery(''); };
  const reset = () => { setQuery(''); setDirection(''); };
  const title = query ? `По запросу «${query.trim()}»` : direction || 'Все специалисты';

  return <>
    <div className="prices-search-row"><div className="search-field search-field--prices"><Icon name="search" /><label className="sr-only" htmlFor="doctor-search">Найти специалиста</label><input id="doctor-search" type="search" placeholder="Фамилия или специализация" autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} /><button className="search-clear" type="button" data-doctor-clear aria-label="Очистить поиск" hidden={!query} onClick={() => setQuery('')}><Icon name="close" /></button></div><p>График приёма уточняйте —<br />перед записью.</p></div>
    <label className="mobile-category-select"><span>Направление</span><select id="doctor-direction-select" value={direction} onChange={event => chooseDirection(event.target.value)}><option value="">Все специалисты</option>{filters.map(filter => <option key={filter} value={filter}>{filter}</option>)}</select></label>
    <div className="prices-layout doctors-layout"><aside className="price-categories"><span className="eyebrow">Направления</span><div role="group" aria-label="Фильтр по направлению">{['', ...filters].map((filter, index) => <button key={filter || 'all'} type="button" className={`price-category ${direction === filter ? 'is-active' : ''}`} data-doctor-filter={filter} aria-pressed={direction === filter} onClick={() => chooseDirection(filter)}><span className="price-category__number">0{index + 1}</span><span>{filter || 'Все специалисты'}</span><small>{filter ? doctors.filter(doctor => doctor.filters.includes(filter)).length : doctors.length}</small></button>)}</div></aside>
      <div className="prices-result doctors-result"><div className="prices-result__heading"><div><span className="eyebrow">{query ? 'Поиск по всем направлениям' : 'Выбранное направление'}</span><h2>{title}</h2></div><span><strong data-doctor-count>{visibleDoctors.length}</strong> <span data-doctor-count-label>{plural(visibleDoctors.length, ['специалист', 'специалиста', 'специалистов'])}</span></span></div><p className="search-mode-note" hidden={!query}>Поиск работает по всем направлениям. Очистите запрос, чтобы вернуться к выбранному разделу.</p>
        <div className="doctors-grid" data-doctors-grid aria-live="polite" hidden={!visibleDoctors.length}>{visibleDoctors.map(doctor => <DoctorCard key={doctor.slug} doctor={doctor} />)}</div>
        <div className="empty-state" data-doctor-empty hidden={visibleDoctors.length !== 0}><span><Icon name="search" /></span><h2>Специалист не найден</h2><p>Попробуйте изменить запрос или позвоните — администратор поможет выбрать врача.</p><button className="button button--soft" type="button" data-doctor-reset onClick={reset}>Сбросить фильтры</button><a className="text-link" href={clinic.phoneHref}>{clinic.phone}</a></div>
        <div className="prices-help"><p>Не нашли нужного специалиста? Администратор поможет выбрать врача.</p><a href={clinic.phoneHref}><Icon name="phone" /> {clinic.phone}</a></div>
      </div></div>
  </>;
}
