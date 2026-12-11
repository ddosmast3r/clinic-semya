import { paths } from '@/data/clinic';
import { doctors } from '@/data/doctors';
import { Icon } from '@/components/Icon';
import { ContactCta, DoctorCard, PageHero, SectionHeading } from '@/components/Ui';
import { createMetadata, StructuredData } from '@/components/Seo';

const title = 'О клинике';
const description = 'О медицинском центре «Семья» в Иноземцево: команда врачей, диагностика, стоматология и внимательное отношение к пациентам.';
export const metadata = createMetadata(title, description, paths.about);
const values = [
  { icon: 'users', title: 'Опытные специалисты', text: 'Врачи с практическим опытом, базовым медицинским образованием и повышением квалификации.' },
  { icon: 'equipment', title: 'Современная диагностика', text: 'Обследования и лечение с использованием современного оборудования мировых производителей.' },
  { icon: 'heart', title: 'Внимание к пациенту', text: 'Вежливый персонал, спокойное общение и ответы на организационные вопросы до визита.' },
  { icon: 'calendar', title: 'Запись на удобное время', text: 'Администратор помогает выбрать специалиста и согласовать время приёма.' },
];

export default function AboutPage() {
  const featured = ['maslakova-nadiya-valitovna', 'panferov-leonid-valerevich', 'gyusan-robert-sergeevich', 'enina-olesya-vasilevna'].map(slug => doctors.find(doctor => doctor.slug === slug));
  return <><StructuredData title={title} description={description} path={paths.about} /><PageHero title={title} description="Медицинский центр для всей семьи в Иноземцево: специалисты разных направлений, диагностика и стоматологическая помощь." />
    <section className="section"><div className="container about-intro"><div><span className="eyebrow">Медицинский центр «Семья»</span><h2>Помогаем разобраться<br />в заботе о здоровье</h2></div><div><p className="lead">Команда клиники использует практический опыт, современные методы диагностики и оборудование, чтобы пациент понимал, какой специалист нужен и каким будет следующий шаг.</p><p>В наши возможности входят консультации врачей, лабораторная и функциональная диагностика, УЗИ и стоматологическая помощь по разным направлениям.</p></div></div></section>
    <section className="section section--tinted"><div className="container"><SectionHeading eyebrow="Почему «Семья»" title="Конкретная забота вместо громких обещаний" /><div className="values-grid">{values.map((value, index) => <article key={value.title}><Icon name={value.icon} /><span>0{index + 1}</span><h3>{value.title}</h3><p>{value.text}</p></article>)}</div></div></section>
    <section className="section"><div className="container about-principles"><div className="about-principles__visual"><strong>Семья</strong><span>здоровье рядом</span><i></i><i></i></div><div><span className="eyebrow">Как мы работаем</span><h2>Последовательный путь пациента</h2><ol className="principles-list"><li><span>01</span><div><h3>Направление и врач</h3><p>На сайте можно перейти от описания услуги к специалисту, который ведёт приём.</p></div></li><li><span>02</span><div><h3>Понятная стоимость</h3><p>Цены собраны в едином прайсе с поиском по всем направлениям.</p></div></li><li><span>03</span><div><h3>Согласованный визит</h3><p>Перед записью администратор уточнит график, стоимость и подготовку.</p></div></li></ol></div></div></section>
    <section className="section section--tinted"><div className="container"><SectionHeading eyebrow="Команда" title="Специалисты медицинского центра" link={{ url: paths.specialists, label: 'Выбрать врача' }} /><div className="doctors-grid doctors-grid--featured">{featured.map(doctor => <DoctorCard key={doctor.slug} doctor={doctor} compact />)}</div></div></section><ContactCta /></>;
}
