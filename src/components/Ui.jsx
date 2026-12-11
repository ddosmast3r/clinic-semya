import Link from 'next/link';
import { clinic, paths } from '@/data/clinic';
import { doctors } from '@/data/doctors';
import { Icon } from '@/components/Icon';
import { AppointmentButton } from '@/components/AppointmentProvider';
import { formatPrice } from '@/utils/catalog';

export function Logo() {
  return <Link className="brand" href={paths.home} aria-label="Медицинский центр Семья — на главную">
    <img src="/assets/logo.png?v=2" width="525" height="552" alt="" className="brand__mark" />
    <span className="brand__text"><strong>Семья</strong><small>медицинский центр</small></span>
  </Link>;
}

export function SiteFooter() {
  return <>
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand"><Logo /><p>Забота рядом.<br />Понятные шаги к здоровью.</p><span className="medical-warning">Имеются противопоказания.<br />Необходима консультация специалиста.</span></div>
        <div><h2>Разделы</h2><nav className="footer-nav" aria-label="Навигация в подвале"><Link href={paths.services}>Услуги</Link><Link href={paths.specialists}>Специалисты</Link><Link href={paths.prices}>Цены</Link><Link href={paths.about}>О клинике</Link><Link href={paths.reviews}>Отзывы</Link></nav></div>
        <div><h2>Документы</h2><nav className="footer-nav" aria-label="Документы"><Link href={paths.licenses}>Лицензии</Link><Link href={paths.privacy}>Конфиденциальность</Link></nav></div>
        <div className="footer-contacts"><h2>Связаться с нами</h2><a className="footer-phone" href={clinic.phoneHref}>{clinic.phone}</a><a href={`mailto:${clinic.email}`}>{clinic.email}</a><p>{clinic.address}</p><p>{clinic.hours}<br />{clinic.saturday} · {clinic.sunday}</p></div>
      </div>
      <div className="container footer-bottom"><span>© 2020–2026 Медицинский центр «Семья»</span><span>Информация на сайте не заменяет консультацию врача.</span></div>
    </footer>
    <div className="mobile-quick-actions"><a href={clinic.phoneHref}><Icon name="phone" /> Позвонить</a><AppointmentButton><Icon name="calendar" /> Записаться</AppointmentButton></div>
  </>;
}

export function PageHero({ eyebrow = 'Медицинский центр «Семья»', title, description = '', parent = null, children }) {
  return <section className="page-hero"><div className="container">
    <nav className="breadcrumbs" aria-label="Хлебные крошки"><Link href={paths.home}>Главная</Link>{parent && <><span>/</span><Link href={parent.url}>{parent.title}</Link></>}<span>/</span><span aria-current="page">{title}</span></nav>
    <span className="eyebrow">{eyebrow}</span><h1>{title}</h1>
    {description && <p className="page-hero__description">{description}</p>}{children}
  </div></section>;
}

export function SectionHeading({ eyebrow, title, link }) {
  return <div className="section-heading"><div data-reveal><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{link && <Link className="button button--soft" href={link.url}>{link.label} <Icon name="arrowUp" /></Link>}</div>;
}

export function DoctorCard({ doctor, compact = false }) {
  const initials = doctor.name.split(' ').slice(0, 2).map(part => part[0]).join('');
  const url = `/${doctor.slug}/`;
  return <article className={`doctor-card ${compact ? 'doctor-card--compact' : ''}`} data-doctor-card>
    <Link className="doctor-card__photo" href={url} aria-label={`${doctor.name} — открыть профиль`}>
      {doctor.photo ? <img src={doctor.photo} alt={doctor.name} width="600" height="750" loading="lazy" /> : <span className="doctor-placeholder" aria-label="Фотография отсутствует">{initials}<small>фото уточняется</small></span>}
      {doctor.filters.includes('Детские врачи') && <span className="doctor-card__badge">Детский приём</span>}
      <span className="doctor-card__arrow"><Icon name="arrowUp" /></span>
    </Link>
    <div className="doctor-card__body"><h3><Link href={url}>{doctor.name}</Link></h3><span className="doctor-specialty">{doctor.specialty}</span>{doctor.experience && <span className="doctor-experience">Опыт {doctor.experience}</span>}<p><Icon name="clock" /> {doctor.schedule}</p></div>
  </article>;
}

export function ServiceCard({ service, index }) {
  return <Link className="service-card" href={`/service/${service.slug}/`}>
    <span className="service-card__number">0{index + 1}</span><span className="service-card__icon"><Icon name={service.icon} /></span>
    <h3>{service.shortTitle}</h3><p>{service.description}</p><span className="service-card__link">Подробнее <Icon name="arrowUp" /></span>
  </Link>;
}

export function ReviewCard({ review }) {
  const doctor = doctors.find(item => item.slug === review.doctorSlug);
  return <article className="review-card"><div className="review-card__top"><span className="review-quote"><Icon name="quote" /></span><div><strong>Отзыв с сайта «{review.source}»</strong><time dateTime={review.date.split('.').reverse().join('-')}>{review.date}</time></div></div><p>{review.text}</p>{doctor && <Link href={`/${doctor.slug}/`} className="review-doctor">{doctor.name}<span>{doctor.specialty}</span></Link>}</article>;
}

export function AppointmentCard({ doctor = null }) {
  return <aside className="visit-card">
    <span className="visit-card__icon"><Icon name="calendar" /></span><h2>{doctor ? 'Планируете визит?' : 'Не знаете, к какому врачу?'}</h2>
    <p>{doctor ? 'Уточните свободное время и детали приёма у администратора.' : 'Администратор поможет выбрать направление и подходящее время приёма.'}</p>
    {doctor && <div className="visit-card__schedule"><span>Часы приёма</span><strong>{doctor.schedule}</strong></div>}
    <AppointmentButton className="button button--primary button--wide" doctor={doctor?.slug}>Записаться на приём <Icon name="arrow" /></AppointmentButton>
    <a className="visit-card__phone" href={clinic.phoneHref}><Icon name="phone" /> {clinic.phone}</a><span className="visit-card__address">{clinic.address}</span>
  </aside>;
}

export function PriceValue({ value }) {
  const price = formatPrice(value);
  if (!price) return <a className="price-unknown" href={clinic.phoneHref}>Уточнить</a>;
  return <>{price.from && <><small>от</small>{' '}</>}{price.amount}</>;
}

export function PriceRows({ items, showCategory = false, categoryName = '' }) {
  return items.map((item, index) => <div className="price-row" key={`${item.categoryName || categoryName}-${item.name}-${item.price}-${index}`}>
    <div><span className="price-row__name">{item.name}</span>{showCategory && <span className="price-row__category">{item.categoryName || categoryName}</span>}</div>
    <span className="price-row__value"><PriceValue value={item.price} /></span>
  </div>);
}

export function ContextualPrices({ category, limit = 6 }) {
  if (!category) return null;
  return <section className="context-prices"><div className="section-heading section-heading--small"><div><span className="eyebrow">Стоимость</span><h2>{category.name}</h2></div><Link className="text-link" href={`${paths.prices}?category=${category.id}`}>Все цены <Icon name="arrowUp" /></Link></div>
    <div className="price-list price-list--context"><PriceRows items={category.items.slice(0, limit)} /></div>
    <p className="price-caption">Стоимость и состав услуги уточняйте у администратора перед визитом.</p>
  </section>;
}

export function ContactCta() {
  return <section className="section section--compact"><div className="container"><div className="contact-cta">
    <div><span className="eyebrow eyebrow--light">Мы на связи</span><h2>Поможем выбрать<br />следующий шаг</h2></div>
    <div className="contact-cta__content"><p>Если вы не нашли нужную услугу или не знаете, к какому специалисту обратиться, позвоните администратору.</p><div className="contact-cta__actions"><a className="button button--light" href={clinic.phoneHref}><Icon name="phone" /> {clinic.phone}</a><AppointmentButton className="button button--outline-light">Записаться на приём <Icon name="arrow" /></AppointmentButton></div><span>{clinic.hours} · {clinic.saturday}</span></div>
  </div></div></section>;
}
