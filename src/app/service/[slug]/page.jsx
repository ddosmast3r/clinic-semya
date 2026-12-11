import { notFound } from 'next/navigation';
import { paths } from '@/data/clinic';
import { doctors } from '@/data/doctors';
import { services } from '@/data/services';
import { prices } from '@/data/prices';
import { Icon } from '@/components/Icon';
import { AppointmentCard, ContactCta, ContextualPrices, DoctorCard, PageHero, SectionHeading } from '@/components/Ui';
import { createMetadata, StructuredData } from '@/components/Seo';

export const dynamicParams = false;
export function generateStaticParams() { return services.map(service => ({ slug: service.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) return {};
  return createMetadata(service.title, service.description, `/service/${slug}/`);
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  const path = `/service/${slug}/`;
  const serviceDoctors = service.doctorSlugs.map(doctorSlug => doctors.find(doctor => doctor.slug === doctorSlug)).filter(Boolean);
  const category = prices.find(item => item.id === service.priceCategory);
  return <><StructuredData title={service.title} description={service.description} path={path} /><PageHero title={service.title} description={service.description} parent={{ title: 'Услуги', url: paths.services }} />
    <section className="section"><div className="container content-with-aside"><div className="service-content"><span className="eyebrow">О направлении</span><h2>Что полезно знать перед обращением</h2><p className="lead">{service.lead}</p>{service.sections.map(section => <section className="content-block" key={section.title}><h2>{section.title}</h2>{section.items ? <ul className="feature-list">{section.items.map(item => <li key={item}>{item}</li>)}</ul> : <p>{section.text}</p>}</section>)}<div className="medical-note"><Icon name="doc" /><p>Информация носит справочный характер и не заменяет консультацию врача. Подготовку к исследованию или процедуре уточняйте у администратора.</p></div></div><div className="content-aside"><AppointmentCard /></div></div></section>
    {serviceDoctors.length > 0 && <section className="section section--tinted"><div className="container"><SectionHeading eyebrow="Кто ведёт приём" title="Специалисты направления" link={{ url: paths.specialists, label: 'Все специалисты' }} /><div className="doctors-grid">{serviceDoctors.map(doctor => <DoctorCard key={doctor.slug} doctor={doctor} compact />)}</div></div></section>}
    {category && <section className="section"><div className="container"><ContextualPrices category={category} limit={8} /></div></section>}<ContactCta /></>;
}
