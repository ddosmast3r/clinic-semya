import { paths } from '@/data/clinic';
import { Icon } from '@/components/Icon';
import { ContactCta, PageHero } from '@/components/Ui';
import { createMetadata, StructuredData } from '@/components/Seo';

const title = 'Лицензии';
const description = 'Лицензии и разрешительные документы медицинского центра «Семья».';
export const metadata = createMetadata(title, description, paths.licenses);

export default function LicensesPage() {
  return <><StructuredData title={title} description={description} path={paths.licenses} /><PageHero title={title} description="Документы медицинского центра «Семья». Нажмите на изображение, чтобы открыть его в полном размере." />
    <section className="section"><div className="container"><div className="documents-grid">{[1, 2].map(number => <a className="document-card" key={number} href={`/assets/licenses/license-${number}.jpg`} target="_blank" rel="noopener"><div className="document-card__image"><img src={`/assets/licenses/license-${number}.jpg`} alt={`Лицензия медицинского центра — страница ${number}`} width="720" height="1018" loading="lazy" /></div><div><span><Icon name="doc" /> Лицензия</span><strong>Страница {number}</strong><small>Открыть документ <Icon name="arrowUp" /></small></div></a>)}</div><div className="medical-note"><Icon name="doc" /><p>Сканы перенесены с действующего сайта клиники. Сведения о юридическом лице, адресах и разрешённых направлениях можно уточнить у администратора.</p></div></div></section><ContactCta /></>;
}
