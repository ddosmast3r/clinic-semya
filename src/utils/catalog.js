export const normalize = value => value.toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();

export const plural = (number, forms) => {
  const mod100 = number % 100;
  const mod10 = number % 10;
  if (mod100 >= 11 && mod100 <= 19) return forms[2];
  if (mod10 === 1) return forms[0];
  if (mod10 >= 2 && mod10 <= 4) return forms[1];
  return forms[2];
};

export const categoryAliases = {
  ginekologiya: 'гинеколог гинекология женский врач',
  urologiya: 'уролог урология',
  stomatologiya: 'стоматолог зуб зубы зубной',
  procedurny: 'процедурный кабинет укол капельница экг',
  uzi: 'узи ультразвук ультразвуковая диагностика',
  gastroenterolog: 'гастроэнтеролог гастроэнтерология',
  nevrolog: 'невролог неврология',
  endokrinolog: 'эндокринолог эндокринология',
};

export const priceSearchText = (name, category) => normalize(`${name} ${category.name} ${categoryAliases[category.id] || ''}`);

export const matchesPriceSearch = (text, terms) => terms.every(term => text.includes(term));

export function formatPrice(value) {
  if (!value?.trim()) return null;
  return {
    amount: `${Number(value.replace(/[^\d]/g, '')).toLocaleString('ru-RU')} ₽`,
    from: /^от\s/i.test(value),
  };
}
