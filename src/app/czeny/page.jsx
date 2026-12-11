import { paths } from '@/data/clinic';
import { prices } from '@/data/prices';
import { ContactCta, PageHero } from '@/components/Ui';
import { PriceCatalog } from '@/components/PriceCatalog';
import { createMetadata, StructuredData } from '@/components/Seo';

const title = 'Цены';
const description = 'Стоимость услуг медицинского центра «Семья»: удобный поиск по прайсу, цены на консультации, УЗИ, стоматологию и процедуры.';
export const metadata = createMetadata(title, description, paths.prices);

export default function PricesPage() {
  return <><StructuredData title={title} description={description} path={paths.prices} /><PageHero title={title} description="Выберите направление или найдите услугу в прайс-листе центра." />
    <section className="section"><div className="container"><PriceCatalog categories={prices} /></div></section><ContactCta /></>;
}
