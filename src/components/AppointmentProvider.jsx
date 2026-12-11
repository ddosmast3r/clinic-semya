'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { clinic, paths } from '@/data/clinic';
import { doctors } from '@/data/doctors';
import { Icon } from '@/components/Icon';

const AppointmentContext = createContext(() => {});

export function AppointmentProvider({ children, metricaId = '' }) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [doctor, setDoctor] = useState('');
  const [status, setStatus] = useState('form');
  const [draftUrl, setDraftUrl] = useState('');

  useEffect(() => {
    if (!metricaId) return;
    const track = event => {
      if (event.target.closest('[data-appointment]')) window.ym?.(Number(metricaId), 'reachGoal', 'appointment_click');
      if (event.target.closest('a[href^="tel:"]')) window.ym?.(Number(metricaId), 'reachGoal', 'phone_click');
      if (event.target.closest('a[href^="mailto:"]')) window.ym?.(Number(metricaId), 'reachGoal', 'email_click');
    };
    document.addEventListener('click', track);
    return () => document.removeEventListener('click', track);
  }, [metricaId]);

  const openAppointment = (trigger, doctorSlug = '') => {
    triggerRef.current = trigger;
    setDoctor(doctorSlug);
    setStatus('form');
    setDraftUrl('');
    window.dispatchEvent(new Event('appointment-open'));
    dialogRef.current?.showModal();
  };
  const prepareDraft = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selectedDoctor = doctors.find(item => item.slug === data.get('doctor'));
    const message = String(data.get('message') || '').trim();
    const subject = 'Заявка на запись с сайта clinic26.ru';
    const body = [
      `Имя: ${String(data.get('name')).trim()}`,
      `Телефон: ${String(data.get('phone')).trim()}`,
      `Специалист: ${selectedDoctor ? `${selectedDoctor.name} — ${selectedDoctor.specialty}` : 'Нужна помощь с выбором'}`,
      message ? `Комментарий: ${message}` : '',
      `Страница: ${window.location.href}`,
    ].filter(Boolean).join('\n');
    const url = `mailto:${clinic.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraftUrl(url);
    setStatus('ready');
    if (metricaId) window.ym?.(Number(metricaId), 'reachGoal', 'appointment_draft');
    window.location.href = url;
  };

  return <AppointmentContext.Provider value={openAppointment}>
    {children}
    <dialog className="appointment-dialog" id="appointment-dialog" aria-labelledby="appointment-title" ref={dialogRef}
      onClose={() => {
        const trigger = triggerRef.current;
        const focusTarget = trigger?.closest('#mobile-menu') ? document.querySelector('[aria-controls="mobile-menu"]') : trigger;
        focusTarget?.focus({ preventScroll: true });
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
      }}>
      <button className="dialog-close icon-button" type="button" aria-label="Закрыть окно" onClick={() => dialogRef.current?.close()}><Icon name="close" /></button>
      <div className="dialog-heading"><span className="eyebrow">Медицинский центр «Семья»</span><h2 id="appointment-title">Запись на приём</h2><p>Заполните контакты — подготовим письмо администратору на {clinic.email}. Не указывайте медицинские подробности.</p></div>
      {status === 'form' ? <>
        <form className="appointment-form" action={`mailto:${clinic.email}`} method="post" encType="text/plain" onSubmit={prepareDraft}>
          <label>Ваше имя<input type="text" name="name" autoComplete="name" required maxLength="80" placeholder="Как к вам обращаться" /></label>
          <label>Номер телефона<input type="tel" name="phone" autoComplete="tel" inputMode="tel" required pattern="[+0-9()\s-]{10,20}" placeholder="+7 (___) ___-__-__" /></label>
          <label>Специалист<select name="doctor" value={doctor} onChange={event => setDoctor(event.target.value)}><option value="">Помогите выбрать специалиста</option>{doctors.map(item => <option key={item.slug} value={item.slug}>{item.name} — {item.specialty}</option>)}</select></label>
          <label>Комментарий <span className="form-label-note">(необязательно)</span><textarea name="message" rows="3" maxLength="500" placeholder="К какому врачу хотите записаться или задайте организационный вопрос" /></label>
          <label className="consent"><input type="checkbox" name="consent" value="yes" required /><span>Я согласен(на) на обработку данных для подготовки обращения и принимаю <a href={paths.privacy}>политику конфиденциальности</a>.</span></label>
          <button className="button button--primary button--wide" type="submit">Подготовить письмо <Icon name="arrow" /></button>
        </form>
        <p className="form-note">Или позвоните: <a href={clinic.phoneHref}>{clinic.phone}</a><br />{clinic.hours} · {clinic.saturday}</p>
      </> : <div className="form-status" role="status" aria-live="polite">
        <span className="success-icon"><Icon name="check" /></span><h3>Черновик подготовлен</h3>
        <p>Должно открыться почтовое приложение. Проверьте письмо и отправьте его вручную — только после этого администратор получит заявку.</p>
        <a className="button button--primary button--wide" href={draftUrl}>Открыть почтовое приложение <Icon name="mail" /></a>
        <button className="text-button" type="button" onClick={() => setStatus('form')}>Вернуться к форме</button>
      </div>}
    </dialog>
  </AppointmentContext.Provider>;
}

export function AppointmentButton({ children, className = '', doctor = '' }) {
  const open = useContext(AppointmentContext);
  return <button className={className} type="button" data-appointment onClick={event => open(event.currentTarget, doctor)}>{children}</button>;
}
