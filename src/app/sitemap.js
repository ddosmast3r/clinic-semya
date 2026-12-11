import { doctors } from '@/data/doctors';
import { services } from '@/data/services';

const staticPaths = ['', 'nashi-uslugi', 'specialisty', 'czeny', 'o-klinike', 'otzyvy', 'contacts', 'liczenzii', 'privacy-policy'];
export const dynamic = 'force-static';

export default function sitemap() {
  return [...staticPaths, ...services.map(service => `service/${service.slug}`), ...doctors.map(doctor => doctor.slug)].map(path => ({ url: path ? `https://clinic26.ru/${path}/` : 'https://clinic26.ru/' }));
}
