import type { Building } from '@utils/types';

export const buildings: Building[] = [
  {
    name: 'Фидель',
    slug: 'fidel',
    class: 'B+',
    address: 'Санкт-Петербург, Пр. Обуховской Обороны д. 70',
    shortAddress: 'Пр. Обуховской Обороны, 70',
    metro: [
      {
        name: 'Елизаровская',
        line: 'Невско-Василеостровская',
        lineColor: '#009A49',
        walkingMinutes: 9,
      },
    ],
    stats: [
      { value: 5, label: 'Этажей' },
      { value: '12 205,5', label: 'Общая площадь, м²' },
      { value: 218, label: 'Машиномест' },
      { value: 'B+', label: 'Класс' },
    ],
    description: 'Бизнес-лофт класса B+ на территории Александро-Невской Мануфактуры. Дизайнерская отделка в стиле лофт, современные инженерные системы, развитая инфраструктура и прогулочная зона на набережной реки Невы.',
    heroImage: '/images/buildings/fidel/facade.jpg',
    galleryImages: [
      '/images/buildings/fidel/facade-aerial.jpg',
      '/images/buildings/fidel/lounge-brick-green.jpg',
      '/images/buildings/fidel/lounge-mountain.jpg',
      '/images/buildings/fidel/lobby-staircase.jpg',
      '/images/buildings/fidel/openspace-loft.jpg',
      '/images/buildings/fidel/office-glass-brick.jpg',
      '/images/buildings/fidel/office-river-view.jpg',
      '/images/buildings/fidel/meeting-colorful.jpg',
      '/images/buildings/fidel/interior-brick-lounge.jpg',
      '/images/buildings/fidel/rooftop-terrace.jpg',
      '/images/buildings/fidel/courtyard-garden.jpg',
      '/images/buildings/fidel/exterior-night.jpg',
    ],
    features: [
      {
        title: 'Архитектура и дизайн',
        description: 'Бизнес-лофт с дизайнерской отделкой: линолеум, окрашенные стены (кирпич и гипсокартон), подвесные светильники, двухкамерные стеклопакеты. Уникальный характер промышленного здания сохранён и подчёркнут современными решениями.',
        image: '/фото бц/web (119).jpg',
        imageAlt: 'Лофт-офис с кирпичными стенами и видом на Неву в бизнес-центре Фидель',
      },
      {
        title: 'Инженерное оснащение',
        description: 'Электроснабжение II категории надежности, централизованное кондиционирование Ciat, приточно-вытяжная вентиляция, собственная газовая котельная, пожарная сигнализация, 4 лифта, 6 телеком-операторов.',
        image: '/фото бц/SME_6636.JPG',
        imageAlt: 'Фасад бизнес-центра Фидель с современной надстройкой',
      },
      {
        title: 'Сервис и управление',
        description: 'Профессиональная управляющая компания с 20-летним опытом. Круглосуточный доступ, служба эксплуатации, клининг, охрана территории.',
        image: '/fidel/photo_2026-03-16 19.41.01.jpeg',
        imageAlt: 'Ресепшн бизнес-центра Фидель с дизайнерским оформлением',
      },
    ],
    parameters: [
      { label: 'Класс', value: 'B+' },
      { label: 'Этажей', value: '5' },
      { label: 'Общая площадь', value: '12 205,5 м²' },
      { label: 'Площадь типового этажа', value: '2 200 м²' },
      { label: 'Год реконструкции', value: '2008' },
      { label: 'Электроснабжение', value: 'II категория надежности' },
      { label: 'Кондиционирование', value: 'Центральное (Ciat)' },
      { label: 'Вентиляция', value: 'Приточно-вытяжная' },
      { label: 'Отопление', value: 'Автономное, газовая котельная' },
      { label: 'Высота потолков', value: '3–4,2 м' },
      { label: 'Нагрузка на перекрытия', value: '200 кг/м²' },
      { label: 'Лифты', value: '4 лифта OTIS, грузоподъёмность до 1000 кг' },
      { label: 'Пожарная сигнализация', value: 'Система «умный дом»' },
      { label: 'Телеком-операторы', value: '6 операторов' },
      { label: 'Паркинг', value: 'Охраняемый, освещённый, 218 мест' },
    ],
    infrastructure: [
      {
        name: 'Кафе и столовая',
        description: 'Уютное кафе с широким меню на территории бизнес-центра. Горячие обеды, бизнес-ланчи, выпечка и напитки.',
        image: '/abk/cafe-interior.jpg',
        imageAlt: 'Кафе бизнес-лофта Фидель: роспись на стене, мягкие банкетки и столы у окна',
      },
      {
        name: 'Набережная Невы',
        description: 'Прогулочная зона на набережной Невы — уникальная особенность территории для отдыха сотрудников.',
        image: '/images/infrastructure/neva-embankment.jpg',
        imageAlt: 'Вид на Неву с территории бизнес-центра',
      },
      {
        name: 'Зона отдыха',
        description: 'Благоустроенная зона отдыха на территории для комфортного времяпрепровождения сотрудников.',
        image: '/fidel/dsc00480.jpg',
        imageAlt: 'Зона отдыха на территории бизнес-центра Фидель',
      },
    ],
    faq: [
      {
        question: 'Каковы условия аренды?',
        answer: 'Условия аренды обсуждаются индивидуально. Свяжитесь с коммерческим отделом по телефону +7 (812) 336-55-64 для получения актуального предложения.',
      },
      {
        question: 'Какой минимальный срок аренды?',
        answer: 'Минимальный срок аренды — 11 месяцев. Возможны индивидуальные условия при долгосрочной аренде.',
      },
      {
        question: 'Включены ли коммунальные услуги в стоимость?',
        answer: 'Базовая арендная ставка включает эксплуатационные расходы. Коммунальные услуги (электричество, вода) оплачиваются отдельно по счётчикам.',
      },
      {
        question: 'Есть ли возможность перепланировки?',
        answer: 'Возможность перепланировки обсуждается индивидуально с управляющей компанией. Мы готовы адаптировать помещение под ваши потребности.',
      },
      {
        question: 'Как работает паркинг?',
        answer: 'Охраняемый освещённый паркинг на 218 мест. Парковочное место можно арендовать дополнительно.',
      },
    ],
    presentationUrl: '/documents/presentations/fidel-presentation.pdf',
    coordinates: { lat: 59.90165, lng: 30.429376 },
    order: 1,
  },
  {
    name: 'АНМ',
    slug: 'anm',
    class: 'B',
    address: 'Санкт-Петербург, Пр. Обуховской Обороны д. 70, корпус 2',
    shortAddress: 'Пр. Обуховской Обороны, 70к2',
    metro: [
      {
        name: 'Елизаровская',
        line: 'Невско-Василеостровская',
        lineColor: '#009A49',
        walkingMinutes: 9,
      },
    ],
    stats: [
      { value: 6, label: 'Этажей' },
      { value: '9 170,7', label: 'Общая площадь, м²' },
      { value: 110, label: 'Машиномест' },
      { value: 'B', label: 'Класс' },
    ],
    description: 'Бизнес-центр на территории Александро-Невской Мануфактуры. Современные офисные помещения с качественной отделкой, удобная транспортная доступность и полная инфраструктура для бизнеса.',
    heroImage: '/images/buildings/anm/exterior-2.jpg',
    galleryImages: [
      '/images/buildings/anm/group-9.png',
      '/abk/photo_2026-04-15 11.56.33.jpeg',
      '/images/buildings/anm/sme-6510.png',
      '/abk/3D_Isometric_Map_In_a_modern_office_style_this_scene_features_a.jpg',
      '/images/buildings/anm/corridor-green.jpg',
      '/abk/3D_Isometric_Map_The_scene_depicts_a_modern_conference_room_pNryGLWH.png',
    ],
    features: [
      {
        title: 'Расположение',
        description: 'Бизнес-центр расположен на территории исторической Александро-Невской Мануфактуры, на набережной Невы, всего в 9 минутах пешком от станции м. Елизаровская.',
        image: '/New photos/DJI_20260915071350_0007_D-HDR.jpg',
        imageAlt: 'Территория Александро-Невской Мануфактуры на набережной Невы с высоты',
      },
      {
        title: 'Современные офисы',
        description: 'Готовая отделка, стеклопакеты, современные инженерные системы, гибкие планировки для компаний любого размера.',
        image: '/abk/3D_Isometric_Map_The_scene_depicts_a_modern_conference_room_pNryGLWH.png',
        imageAlt: 'Современный конференц-зал в Бизнес-Центре АНМ',
      },
      {
        title: 'Инженерное оснащение',
        description: 'Электроснабжение II категории надежности, собственная газовая котельная, пожарная сигнализация, система безопасности, 2 лифта, 6 телеком-операторов.',
        image: '/фото бц/SME_6636.JPG',
        imageAlt: 'Инженерное оснащение территории Александро-Невской Мануфактуры',
      },
    ],
    parameters: [
      { label: 'Класс', value: 'B' },
      { label: 'Этажей', value: '6' },
      { label: 'Общая площадь', value: '9 170,7 м²' },
      { label: 'Электроснабжение', value: 'II категория надежности' },
      { label: 'Лифты', value: '2 лифта' },
      { label: 'Система безопасности', value: 'Камеры наблюдения' },
      { label: 'Паркинг', value: 'Охраняемый, 110 мест' },
    ],
    infrastructure: [
      {
        name: 'Кафе и столовая',
        description: 'Уютные точки питания с широким меню на территории бизнес-центра. Горячие обеды, бизнес-ланчи, выпечка и напитки.',
        image: '/abk/anm-cafe-right.jpg',
        imageAlt: 'Кафе на территории БЦ АНМ: стойка с витриной у кирпичной стены',
      },
      {
        name: 'Ресепшн и банкомат',
        description: 'Профессиональная служба ресепшн и просторный вестибюль с банкоматом для арендаторов и посетителей.',
        image: '/abk/abk_reception.jpg',
        imageAlt: 'Ресепшн и вестибюль Бизнес-Центра АНМ',
      },
      {
        name: 'Зона отдыха',
        description: 'Благоустроенная зона отдыха на территории для комфортного времяпрепровождения сотрудников.',
        image: '/abk/3D_Isometric_Map_YuoiDpz-.png',
        imageAlt: 'Зона отдыха на территории Бизнес-Центра АНМ',
      },
    ],
    faq: [
      {
        question: 'Как связаться с коммерческим отделом?',
        answer: 'Позвоните по телефону +7 (812) 336-55-64 или напишите на arenda@ukanm.ru.',
      },
    ],
    coordinates: { lat: 59.900591, lng: 30.429583 },
    order: 2,
  },
];

export function getBuildingBySlug(slug: string): Building | undefined {
  return buildings.find((b) => b.slug === slug);
}
