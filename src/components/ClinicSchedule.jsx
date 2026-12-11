'use client';

import { useEffect, useRef, useState } from 'react';
import { clinic } from '@/data/clinic';
import { Icon } from '@/components/Icon';

const schedule = [
  { id: 1, day: 'Пн.', name: 'Понедельник', next: 'в понедельник', hours: '08:00–19:00', opens: 480, closes: 1140 },
  { id: 2, day: 'Вт.', name: 'Вторник', next: 'во вторник', hours: '08:00–19:00', opens: 480, closes: 1140 },
  { id: 3, day: 'Ср.', name: 'Среда', next: 'в среду', hours: '08:00–19:00', opens: 480, closes: 1140 },
  { id: 4, day: 'Чт.', name: 'Четверг', next: 'в четверг', hours: '08:00–19:00', opens: 480, closes: 1140 },
  { id: 5, day: 'Пт.', name: 'Пятница', next: 'в пятницу', hours: '08:00–19:00', opens: 480, closes: 1140 },
  { id: 6, day: 'Сб.', name: 'Суббота', next: 'в субботу', hours: '08:00–15:00', opens: 480, closes: 900 },
  { id: 7, day: 'Вс.', name: 'Воскресенье', next: 'в воскресенье', hours: 'выходной', closed: true },
];
const weekdays = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

function clinicTime(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Moscow', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const value = type => parts.find(part => part.type === type)?.value;
  return { day: weekdays[value('weekday')], minutes: Number(value('hour')) * 60 + Number(value('minute')) };
}

function clinicStatus(now) {
  const { day, minutes } = clinicTime(now);
  const today = schedule[day - 1];
  if (!today.closed && minutes >= today.opens && minutes < today.closes) {
    return { day, open: true, text: `до ${today.hours.slice(-5)}` };
  }
  if (!today.closed && minutes < today.opens) return { day, open: false, text: 'откроемся сегодня в 08:00' };
  const next = schedule.find(item => item.id > day && !item.closed) || schedule[0];
  return { day, open: false, text: `откроемся ${next.id === day + 1 ? 'завтра' : next.next} в 08:00` };
}

export function ClinicSchedule() {
  const [now, setNow] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const scheduleRef = useRef(null);
  const toggleRef = useRef(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const interval = window.setInterval(update, 30000);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const closeOnOutsideClick = event => {
      if (!scheduleRef.current?.contains(event.target)) setExpanded(false);
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [expanded]);
  const status = now ? clinicStatus(now) : null;
  const activeDay = selectedDay || status?.day || 1;
  const selected = schedule[activeDay - 1];

  return <div className="header-schedule" ref={scheduleRef} data-expanded={expanded}
    onBlur={event => {
      if (expanded && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setExpanded(false);
    }}
    onKeyDown={event => {
      if (!expanded || event.key !== 'Escape') return;
      event.stopPropagation();
      setExpanded(false);
      toggleRef.current?.focus({ preventScroll: true });
    }}>
    <div className="header-schedule__bar">
      <div className="header-schedule__summary" aria-live="polite">
        <span className={`header-schedule__status ${status ? (status.open ? 'is-open' : 'is-closed') : ''}`}>
          <i aria-hidden="true" />
          <span className="header-schedule__status-full">{status ? (status.open ? 'Сейчас открыто' : 'Сейчас закрыто') : 'График работы'}</span>
          <span className="header-schedule__status-short">{status ? (status.open ? 'Открыто' : 'Закрыто') : 'Часы'}</span>
        </span>
        <span className="header-schedule__selected">{selected.day} {selected.hours}</span>
      </div>
      <button className="header-schedule__toggle" ref={toggleRef} type="button" aria-expanded={expanded} aria-controls="clinic-week" onClick={() => setExpanded(value => !value)}>
        График <Icon name="chevron" />
      </button>
    </div>
    <span className="sr-only">{status?.text || `${clinic.hours}, ${clinic.saturday}, ${clinic.sunday}`}</span>
    <div className="header-schedule__week" id="clinic-week">
      <ul className="header-contact__days" role="list" aria-label="Выбрать день недели">
        {schedule.map(day => <li key={day.id} className={day.closed ? 'header-contact__day--closed' : ''}>
          <button type="button" className={`${activeDay === day.id ? 'is-selected' : ''} ${status?.day === day.id ? 'is-today' : ''}`} aria-pressed={activeDay === day.id} aria-label={`${day.name}: ${day.hours}${status?.day === day.id ? ', сегодня' : ''}`} title={`${day.name}: ${day.hours}`} onClick={() => setSelectedDay(day.id)}>{day.day}</button>
        </li>)}
      </ul>
      <p className="header-schedule__weekly-hours"><span>{clinic.hours}</span><span>{clinic.saturday}</span><span>{clinic.sunday}</span></p>
    </div>
  </div>;
}
