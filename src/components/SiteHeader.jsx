'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { clinic, paths } from '@/data/clinic';
import { doctors } from '@/data/doctors';
import { Icon } from '@/components/Icon';
import { Logo } from '@/components/Ui';
import { AppointmentButton } from '@/components/AppointmentProvider';
import { ClinicSchedule } from '@/components/ClinicSchedule';

const items = [
  ['services', 'Услуги', paths.services], ['specialists', 'Специалисты', paths.specialists],
  ['prices', 'Цены', paths.prices], ['about', 'О клинике', paths.about],
  ['reviews', 'Отзывы', paths.reviews], ['contacts', 'Контакты', paths.contacts],
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);
  const focusMenuOnOpen = useRef(false);
  const active = id => {
    if (id === 'services') return pathname.startsWith('/nashi-uslugi') || pathname.startsWith('/service/');
    if (id === 'specialists') return pathname.startsWith('/specialisty') || doctors.some(doctor => pathname === `/${doctor.slug}/` || pathname === `/${doctor.slug}`);
    return pathname.startsWith(items.find(item => item[0] === id)[2].replace(/\/$/, ''));
  };
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (open && focusMenuOnOpen.current) {
      const menu = menuRef.current;
      const currentLink = menu?.querySelector('[aria-current="page"]') || menu?.querySelector('a');
      currentLink?.focus({ preventScroll: true });
    }
    return () => document.body.classList.remove('menu-open');
  }, [open]);
  useEffect(() => {
    const close = () => setOpen(false);
    const resize = () => { if (window.innerWidth > 900) close(); };
    window.addEventListener('appointment-open', close);
    window.addEventListener('resize', resize);
    return () => { window.removeEventListener('appointment-open', close); window.removeEventListener('resize', resize); };
  }, []);

  const closeMenu = () => {
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };
  const toggleMenu = event => {
    if (open) {
      closeMenu();
      return;
    }
    focusMenuOnOpen.current = event.detail === 0;
    setOpen(true);
  };
  const navigation = items.map(([id, label, url]) => <Link key={id} href={url} className={active(id) ? 'is-active' : undefined} aria-current={active(id) ? 'page' : undefined} onClick={() => { if (open) closeMenu(); }}>{label}</Link>);
  return <header className={`site-header${open ? ' is-menu-open' : ''}`} onKeyDown={event => {
    if (!open || event.key !== 'Escape') return;
    event.preventDefault();
    closeMenu();
  }} onBlur={event => {
    if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <div className="container header-layout">
      <Logo />
      <button className="menu-toggle icon-button" type="button" ref={toggleRef} aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="mobile-menu" onClick={toggleMenu}>
        <span className="menu-toggle__glyph" aria-hidden="true"><span /><span /><span /></span>
      </button>
      <Link className="header-address" href={paths.contacts}><Icon name="map" />{clinic.address}</Link>
      <div className="header-contact">
        <a className="header-contact__phone" href={clinic.phoneHref}><Icon name="phone" />{clinic.phone}</a>
        <ClinicSchedule />
      </div>
      <nav className="desktop-nav" aria-label="Основная навигация">{navigation}</nav>
      <AppointmentButton className="button button--primary header-appointment">Записаться</AppointmentButton>
    </div>
    <div className="mobile-menu-layer" inert={!open}>
      <div className="mobile-menu-scrim" aria-hidden="true" onClick={closeMenu} />
      <div className="mobile-menu" id="mobile-menu" ref={menuRef}>
        <nav className="container" aria-label="Мобильная навигация">{navigation}</nav>
        <div className="container mobile-menu__contacts">
          <a href={clinic.phoneHref}><Icon name="phone" /> {clinic.phone}</a>
          <span><Icon name="map" /> {clinic.address}</span>
          <AppointmentButton className="button button--primary button--wide">Записаться на приём</AppointmentButton>
        </div>
      </div>
    </div>
  </header>;
}
