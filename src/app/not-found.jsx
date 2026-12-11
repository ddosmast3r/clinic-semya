import Link from 'next/link';
import { paths } from '@/data/clinic';
import { Icon } from '@/components/Icon';

export const metadata = {
  title: 'Страница не найдена | Медицинский центр «Семья»',
  description: 'Страница не найдена.',
  alternates: { canonical: '/404.html' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <section className="not-found"><div className="container"><span className="eyebrow">Ошибка 404</span><h1>Страница не найдена</h1><p>Возможно, адрес изменился. Вернитесь на главную или найдите нужный раздел.</p><div><Link className="button button--primary" href={paths.home}>На главную <Icon name="arrow" /></Link><Link className="button button--outline" href={paths.services}>Посмотреть услуги</Link></div></div></section>;
}
