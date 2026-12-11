import { notFound } from 'next/navigation';
import { paths } from '@/data/clinic';
import { doctors } from '@/data/doctors';
import { prices } from '@/data/prices';
import { reviews } from '@/data/reviews';
import { Icon } from '@/components/Icon';
import { AppointmentCard, ContactCta, ContextualPrices, PageHero, ReviewCard, SectionHeading } from '@/components/Ui';
import { createMetadata, siteUrl, StructuredData } from '@/components/Seo';

export const dynamicParams = false;
export function generateStaticParams() { return doctors.map(doctor => ({ slug: doctor.slug })); }
const getDescription = doctor => `${doctor.name}, ${doctor.specialty} в медицинском центре «Семья». Часы приёма: ${doctor.schedule}.`;
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doctor = doctors.find(item => item.slug === slug);
  if (!doctor) return {};
  return createMetadata(doctor.name, getDescription(doctor), `/${slug}/`);
}

export default async function DoctorPage({ params }) {
  const { slug } = await params;
  const doctor = doctors.find(item => item.slug === slug);
  if (!doctor) notFound();
  const path = `/${slug}/`;
  const category = prices.find(item => item.id === doctor.priceCategory);
  const relatedReviews = reviews.filter(review => review.doctorSlug === doctor.slug);
  const schema = { '@type': 'Physician', name: doctor.name, url: `${siteUrl}${path}`, ...(doctor.photo ? { image: `${siteUrl}${doctor.photo}` } : {}), medicalSpecialty: doctor.specialty, worksFor: { '@id': `${siteUrl}/#clinic` } };
  return <><StructuredData title={doctor.name} description={getDescription(doctor)} path={path} schema={schema} /><PageHero eyebrow="Специалисты" title={doctor.name} description={doctor.specialty} parent={{ title: 'Специалисты', url: paths.specialists }} />
    <section className="section"><div className="container doctor-profile"><div className="doctor-profile__aside"><div className="doctor-profile__photo">{doctor.photo ? <img src={doctor.photo} alt={doctor.name} width="600" height="750" /> : <span className="doctor-placeholder">{doctor.name.split(' ').slice(0, 2).map(part => part[0]).join('')}<small>фото уточняется</small></span>}</div><AppointmentCard doctor={doctor} /></div>
      <div className="doctor-profile__content"><span className="eyebrow">Профиль специалиста</span><h2>О профессиональном пути</h2><div className="doctor-facts">{doctor.experience && <div><span>Практический опыт</span><strong>{doctor.experience}</strong></div>}{doctor.qualification && <div><span>Квалификация</span><strong>{doctor.qualification}</strong></div>}<div><span>Место приёма</span><strong>Иноземцево</strong></div></div>
        {doctor.education ? <section className="content-block"><h3>Образование и повышение квалификации</h3><ul className="timeline-list">{doctor.education.map(item => <li key={item}>{item}</li>)}</ul></section> : <div className="medical-note"><Icon name="doc" /><p>Подробные сведения об образовании и квалификации уточняются. Администратор ответит на вопросы о специалисте перед записью.</p></div>}
        {doctor.details && <section className="content-block"><h3>Дополнительно</h3><ul className="feature-list">{doctor.details.map(item => <li key={item}>{item}</li>)}</ul></section>}
        {doctor.services && <section className="content-block"><h3>С чем обращаются к специалисту</h3><ul className="feature-list">{doctor.services.map(item => <li key={item}>{item}</li>)}</ul></section>}
        <div className="medical-note"><Icon name="clock" /><p>График перенесён с действующего сайта клиники. Перед визитом обязательно уточните свободное время у администратора.</p></div>
      </div></div></section>
    {category && <section className="section section--tinted"><div className="container"><ContextualPrices category={category} limit={6} /></div></section>}
    {relatedReviews.length > 0 && <section className="section"><div className="container"><SectionHeading eyebrow="Опыт пациентов" title="Отзывы о специалисте" /><div className="reviews-grid">{relatedReviews.map(review => <ReviewCard key={`${review.date}-${review.doctorSlug}`} review={review} />)}</div></div></section>}<ContactCta /></>;
}
