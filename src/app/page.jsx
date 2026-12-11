import Link from 'next/link';
import { clinic, paths } from '@/data/clinic';
import { doctors } from '@/data/doctors';
import { services } from '@/data/services';
import { reviews } from '@/data/reviews';
import { Icon } from '@/components/Icon';
import { AppointmentButton } from '@/components/AppointmentProvider';
import { ClinicRoomVideo } from '@/components/ClinicRoomVideo';
import { ContactCta, DoctorCard, ReviewCard, SectionHeading, ServiceCard } from '@/components/Ui';
import { HomePriceSearch } from '@/components/HomePriceSearch';
import { createMetadata, StructuredData } from '@/components/Seo';

const title = 'Медицинский центр в Иноземцево';
const description = 'Медицинский центр «Семья» в Иноземцево: консультации специалистов, УЗИ, стоматология, гинекология, урология. Запись по телефону +7 (962) 002-00-27.';
export const metadata = createMetadata(title, description, '/');

export default function HomePage() {
  const featured = ['kasparova-ilona-vladimirovna', 'mashnin-igor-vladimirovich', 'maslakova-nadiya-valitovna', 'nazaryan-ambarczum-garikovich'].map(slug => doctors.find(doctor => doctor.slug === slug));
  return <>
    <StructuredData title={title} description={description} path="/" />
    <section className="home-hero"><div className="container home-hero__grid">
      <div className="home-hero__content"><span className="eyebrow">Рядом с домом · Иноземцево</span><h1>Здоровье семьи. <span>На вашей стороне.</span></h1><p>В медицинском центре «Семья» можно обратиться к специалистам разных направлений, пройти диагностику и обсудить следующий шаг с администратором.</p>
        <div className="hero-actions"><AppointmentButton className="button button--primary">Записаться на приём <Icon name="arrow" /></AppointmentButton><Link className="button button--outline" href={paths.services}>Посмотреть услуги</Link></div>
        <Link className="hero-address" href={paths.contacts}><Icon name="map" /> {clinic.address}</Link>
        <div className="hero-hours"><span><strong>Пн–Пт</strong> 08:00–19:00</span><span><strong>Сб</strong> 08:00–15:00</span><span><strong>Вс</strong> выходной</span></div>
      </div>
      <div className="hero-art" aria-label="Медицинский центр Семья — забота рядом">
        <span className="hero-art__top">Медицинский центр<br />Иноземцево</span>
        <span className="hero-art__label">Забота рядом</span>
        <strong>сем<span>ь</span>я.</strong>
        <span className="hero-art__bottom">Здоровье рядом.<br />Понятные шаги к заботе.</span>
        <Link className="hero-art__badge" href={paths.services}>В одном месте<br />для всей семьи <Icon name="arrowUp" /></Link>
        <i className="hero-art__ring hero-art__ring--one" />
        <i className="hero-art__ring hero-art__ring--two" />
      </div>
    </div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="Наши направления" title="С чего начнём?" link={{ url: paths.services, label: 'Все услуги' }} /><div className="services-grid">{services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div></div></section>
    <section className="section section--tinted"><div className="container"><SectionHeading eyebrow="Команда клиники" title="Специалисты, которым можно задать вопрос" link={{ url: paths.specialists, label: 'Все специалисты' }} /><div className="doctors-grid doctors-grid--featured">{featured.map(doctor => <DoctorCard key={doctor.slug} doctor={doctor} compact />)}</div></div></section>
    <section className="section"><div className="container"><div className="price-search-panel"><div className="price-search-panel__heading" data-reveal><span className="eyebrow eyebrow--light">Прайс медицинского центра</span><h2>Найдите услугу<br />и узнайте стоимость</h2><p>Один поиск по всем направлениям — без длинных таблиц.</p></div><HomePriceSearch /></div></div></section>
    <section className="section section--tinted"><div className="container about-home">
      <ClinicRoomVideo />
      <div className="about-home__content"><span className="eyebrow">О медицинском центре</span><h2>Опыт команды.<br />Современная диагностика.<br />Человеческое отношение.</h2><p>«Семья» объединяет врачей разных специальностей, лабораторную и функциональную диагностику, ультразвуковые исследования и стоматологическую помощь.</p><ul className="check-list"><li><Icon name="check" /> Современные методы обследования и диагностики</li><li><Icon name="check" /> Врачи с практическим опытом и подтверждённой квалификацией</li><li><Icon name="check" /> Внимательный персонал и понятные условия обращения</li></ul><Link className="text-link" href={paths.about}>Узнать больше о клинике <Icon name="arrowUp" /></Link></div>
    </div></section>
    <section className="section"><div className="container"><SectionHeading eyebrow="Как попасть на приём" title="Три понятных шага" /><div className="steps-grid"><article><span>01</span><h3>Выберите направление</h3><p>Посмотрите услуги и врачей или позвоните — администратор поможет с выбором.</p></article><article><span>02</span><h3>Согласуйте время</h3><p>Уточните часы приёма специалиста, стоимость и необходимую подготовку.</p></article><article><span>03</span><h3>Приходите в клинику</h3><p>{clinic.address}. Возьмите документы и результаты предыдущих исследований, если они есть.</p></article></div></div></section>
    <section className="section section--tinted"><div className="container"><SectionHeading eyebrow="Опыт пациентов" title="Отзывы о посещении клиники" link={{ url: paths.reviews, label: 'Все отзывы' }} /><div className="reviews-grid">{reviews.slice(0, 3).map(review => <ReviewCard key={`${review.date}-${review.doctorSlug}`} review={review} />)}</div><p className="reviews-note">Отзывы описывают личный опыт пациентов и не являются гарантией результата лечения.</p></div></section>
    <ContactCta />
  </>;
}
