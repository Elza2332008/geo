export const site = {
  name: 'ГеоОпора',
  tagline: 'геология участка · Екатеринбург',
  legalName: 'Оператор проекта «ГеоОпора»',
  url: 'https://geologiya-ekb.ru',
  domain: 'geologiya-ekb.ru',
  phone: '+7 (343) 000-00-00',
  phoneHref: '+73430000000',
  email: 'info@geologiya-ekb.ru',
  address: 'Екатеринбург, ул. Малышева, 00',
  city: 'Екатеринбург',
  region: 'Свердловская область',
  geo: 'Екатеринбург и Свердловская область',
  priceFrom: 'от 22 000 ₽',
  hours: 'Пн–Пт 09:00–19:00',
  telegram: 'https://t.me/',
  max: 'https://max.ru/',
  demoNotice: 'Демонстрационный проект. Контакты, кейсы и цифры нужно заменить реальными данными перед публикацией.',
  stats: [
    { value: '2–3', label: 'скважины для частного дома' },
    { value: '6–10 м', label: 'типовая глубина изучения' },
    { value: '3–7', label: 'рабочих дней до отчёта' },
    { value: 'от 22 000 ₽', label: 'полевые работы и отчёт' },
  ],
  nav: [
    { href: '/geologiya-uchastka/', label: 'Геология участка' },
    { href: '/uslugi/', label: 'Услуги' },
    { href: '/cena-i-sroki/', label: 'Цены' },
    { href: '/keysy/', label: 'Кейсы' },
    { href: '/blog/', label: 'Блог' },
    { href: '/kontakty/', label: 'Контакты' },
  ],
  situations: [
    {
      number: '01',
      title: 'Купил участок',
      text: 'Нужно понять, что под слоем почвы: торф, насыпной грунт, вода или надёжное основание.',
      href: '/geologiya-uchastka/',
    },
    {
      number: '02',
      title: 'Проектируется дом',
      text: 'Архитектору и конструктору нужны характеристики грунта для фундамента и раздела КР.',
      href: '/dlya-proektirovshchikov/',
    },
    {
      number: '03',
      title: 'Трескается фундамент',
      text: 'Нужно понять причину: просадка, пучение, вода или ошибка в основании.',
      href: '/problemy-gruntov/',
    },
    {
      number: '04',
      title: 'Строится дом',
      text: 'Пора заложить фундамент, но нет уверенности в глубине, типе основания и нагрузке.',
      href: '/grunt-pod-fundament/',
    },
  ],
} as const;

export const leadEndpoint = import.meta.env.PUBLIC_LEAD_ENDPOINT ?? '';
export const imageUrl = (file: string) => `${import.meta.env.BASE_URL}images/${file}`;
export const videoUrl = (file: string) => `${import.meta.env.BASE_URL}video/${file}`;
