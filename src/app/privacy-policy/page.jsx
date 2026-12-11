import { paths } from '@/data/clinic';
import { privacyContent } from '@/data/privacy';
import { PageHero } from '@/components/Ui';
import { createMetadata, StructuredData } from '@/components/Seo';

const title = 'Политика конфиденциальности';
const description = 'Политика обработки персональных данных медицинского центра «Семья».';
export const metadata = createMetadata(title, description, paths.privacy);

export default function PrivacyPage() {
  return <><StructuredData title={title} description={description} path={paths.privacy} /><PageHero title={title} description="Политика в отношении обработки персональных данных посетителей сайта." />
    <section className="section"><div className="container legal-layout"><aside><span>Документ</span><strong>ООО «Ангел»</strong><p>Оператор персональных данных, указанный в действующей политике клиники.</p><a href="mailto:info@clinic26.ru">info@clinic26.ru</a></aside><article className="legal-content" dangerouslySetInnerHTML={{ __html: privacyContent }} /></div></section></>;
}
