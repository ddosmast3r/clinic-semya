import Link from 'next/link';
import { paths } from '@/data/clinic';
import { services } from '@/data/services';
import { Icon } from '@/components/Icon';
import { ContactCta, PageHero, ServiceCard } from '@/components/Ui';
import { createMetadata, StructuredData } from '@/components/Seo';

const title = 'Услуги';
const description = 'Услуги медицинского центра «Семья»: гинекология, стоматология, урология, УЗИ, процедурный кабинет и консультации специалистов.';
export const metadata = createMetadata(title, description, paths.services);
const additional = ['Терапия', 'Педиатрия', 'Кардиология', 'Неврология', 'Эндокринология', 'Офтальмология', 'Отоларингология', 'Хирургия и проктология', 'Онкология и маммология'];

export default function ServicesPage() {
  return <><StructuredData title={title} description={description} path={paths.services} /><PageHero title={title} description="Выберите направление, познакомьтесь со специалистами и посмотрите стоимость услуг." />
    <section className="section"><div className="container"><div className="services-grid services-grid--catalog">{services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div>
      <div className="additional-services"><span className="eyebrow">Консультации специалистов</span><h2>Другие направления</h2><div className="specialty-links">{additional.map(name => <Link key={name} href={`${paths.specialists}?q=${encodeURIComponent(name)}`}>{name} <Icon name="arrowUp" /></Link>)}</div></div>
    </div></section><ContactCta /></>;
}
