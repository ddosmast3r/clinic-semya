import Link from 'next/link';
import { paths } from '@/data/clinic';
import { reviews } from '@/data/reviews';
import { Icon } from '@/components/Icon';
import { ContactCta, PageHero, ReviewCard } from '@/components/Ui';
import { createMetadata, StructuredData } from '@/components/Seo';
import { ProdoctorovWidget } from '@/components/ProdoctorovWidget';

const title = 'Отзывы';
const description = 'Отзывы пациентов о медицинском центре «Семья» и специалистах клиники с указанием даты и источника.';
export const metadata = createMetadata(title, description, paths.reviews);

export default function ReviewsPage() {
  return <><StructuredData title={title} description={description} path={paths.reviews} /><PageHero title={title} description="Отзывы пациентов с сайта «Продокторов» с указанием источника и даты публикации." />
    <section className="section"><div className="container"><div className="reviews-intro"><p>Мы сохраняем источник и дату каждого отзыва. Истории пациентов отражают их личный опыт, а не обещание медицинского результата.</p><Link className="button button--soft" href={paths.specialists}>Выбрать специалиста <Icon name="arrowUp" /></Link></div><div className="reviews-grid reviews-grid--page">{reviews.map((review, index) => <ReviewCard key={`${review.date}-${review.doctorSlug}-${index}`} review={review} />)}</div></div></section><ProdoctorovWidget /><ContactCta /></>;
}
