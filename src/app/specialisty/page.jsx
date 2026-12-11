import { paths } from '@/data/clinic';
import { doctors } from '@/data/doctors';
import { ContactCta, PageHero } from '@/components/Ui';
import { DoctorsCatalog } from '@/components/DoctorsCatalog';
import { createMetadata, StructuredData } from '@/components/Seo';

const title = 'Специалисты';
const description = 'Врачи медицинского центра «Семья»: специализации, образование, квалификация и часы приёма.';
export const metadata = createMetadata(title, description, paths.specialists);

export default function SpecialistsPage() {
  return <><StructuredData title={title} description={description} path={paths.specialists} /><PageHero title={title} description="Выберите направление или найдите врача по фамилии и специализации." />
    <section className="section"><div className="container"><DoctorsCatalog doctors={doctors} /></div></section><ContactCta /></>;
}
