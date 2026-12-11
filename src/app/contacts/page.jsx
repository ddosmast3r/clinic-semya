import { clinic, paths } from '@/data/clinic';
import { Icon } from '@/components/Icon';
import { AppointmentButton } from '@/components/AppointmentProvider';
import { PageHero } from '@/components/Ui';
import { createMetadata, StructuredData } from '@/components/Seo';

const title = 'Контакты';
const description = `Контакты медицинского центра «Семья»: ${clinic.address}, ${clinic.phone}. Пн–Пт 08:00–19:00, сб 08:00–15:00.`;
export const metadata = createMetadata(title, description, paths.contacts);

export default function ContactsPage() {
  const mapSrc = `https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(clinic.address)}`;
  return <><StructuredData title={title} description={description} path={paths.contacts} /><PageHero title={title} description="Мы находимся в Иноземцево. Позвоните администратору, чтобы уточнить время приёма и подготовку к исследованию." />
    <section className="section contacts-section"><div className="container">
      <div className="contact-overview">
        <article className="contact-details">
          <span className="eyebrow">Адрес и связь</span><h2>Медицинский центр «Семья»</h2>
          <div className="contact-details__list">
            <div className="contact-detail"><span className="contact-detail__icon"><Icon name="map" /></span><div><span>Адрес</span><strong>{clinic.address}</strong></div></div>
            <div className="contact-detail"><span className="contact-detail__icon"><Icon name="phone" /></span><div><span>Телефон администратора</span><a className="contact-phone" href={clinic.phoneHref}>{clinic.phone}</a></div></div>
            <div className="contact-detail"><span className="contact-detail__icon"><Icon name="mail" /></span><div><span>Электронная почта</span><a className="contact-email" href={`mailto:${clinic.email}`}>{clinic.email}</a></div></div>
          </div>
          <div className="contact-details__actions"><AppointmentButton className="button button--primary">Записаться на приём <Icon name="arrow" /></AppointmentButton><a className="button button--soft" href={clinic.mapUrl} target="_blank" rel="noopener">Построить маршрут <Icon name="arrowUp" /></a></div>
        </article>
        <article className="contact-schedule">
          <span className="eyebrow eyebrow--light">Режим работы</span><h2>Когда мы открыты</h2>
          <dl className="schedule-list"><div><dt>Понедельник — пятница</dt><dd>08:00–19:00</dd></div><div><dt>Суббота</dt><dd>08:00–15:00</dd></div><div><dt>Воскресенье</dt><dd>Выходной</dd></div></dl>
          <p>Часы приёма конкретного специалиста уточняйте у администратора.</p>
          <a className="button button--light" href={clinic.phoneHref}><Icon name="phone" /> Позвонить в клинику</a>
        </article>
      </div>
      <section className="contact-map" aria-labelledby="contact-map-title"><div className="contact-map__heading"><div><span className="eyebrow">Маршрут</span><h2 id="contact-map-title">Как нас найти</h2></div><a className="text-link" href={clinic.mapUrl} target="_blank" rel="noopener">Открыть Яндекс Карты <Icon name="arrowUp" /></a></div>
        <div className="map-wrap"><div className="map-fallback" aria-hidden="true"><Icon name="map" /><strong>Мы находимся в Иноземцево</strong><span>{clinic.address}</span></div><iframe src={mapSrc} title="Медицинский центр Семья на карте" loading="lazy" allowFullScreen></iframe><div className="map-card"><strong>Медицинский центр «Семья»</strong><span>{clinic.address}</span><a href={clinic.mapUrl} target="_blank" rel="noopener">Построить маршрут <Icon name="arrowUp" /></a></div></div>
      </section>
      <section className="visit-details" aria-labelledby="visit-details-title"><span className="eyebrow">Полезно знать</span><h2 id="visit-details-title">Перед визитом</h2><div>
        <article><span className="visit-details__icon"><Icon name="phone" /></span><h3>Уточните время</h3><p>Позвоните и уточните часы приёма нужного специалиста.</p></article>
        <article><span className="visit-details__icon"><Icon name="doc" /></span><h3>Возьмите документы</h3><p>Пригодятся документ, удостоверяющий личность, и результаты прошлых исследований.</p></article>
        <article><span className="visit-details__icon"><Icon name="clock" /></span><h3>Спросите о подготовке</h3><p>Администратор подскажет, нужна ли подготовка к исследованию или процедуре.</p></article>
      </div></section>
    </div></section></>;
}
