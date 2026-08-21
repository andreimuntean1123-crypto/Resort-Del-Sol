/* =============================================================
   Resort Del Sol — rooms-data.js
   Sursa unică pentru cele 10 unități de cazare.
   Texte în RO / EN / ES. Datele factuale neconfirmate (suprafață,
   preț real, capacitate exactă) rămân `null` -> „— de confirmat —".
   `demoPrice` este ORIENTATIV, folosit doar pentru fluxul demo
   de rezervare/comparație (etichetat ca demonstrativ).
   ============================================================= */

window.RDS_ROOMS = [
  {
    slug: "brisa-del-mar", name: "Brisa del Mar", img: "camera-brisa-del-mar.jpg",
    category: { ro: "Cameră dublă", en: "Double room", es: "Habitación doble", ru: "Двухместный номер" },
    group: "camere", persons: 2, size: null, demoPrice: 180,
    beds: { ro: "1 pat king-size", en: "1 king bed", es: "1 cama king", ru: "1 кровать king-size" },
    view: { ro: "Vedere laterală la mare", en: "Side sea view", es: "Vista lateral al mar", ru: "Боковой вид на море" },
    short: {
      ro: "Cameră luminoasă pentru două persoane, cu balcon privat și vedere laterală la Marea Mediterană.",
      en: "Bright room for two, with a private balcony and side view of the Mediterranean Sea.",
      es: "Habitación luminosa para dos, con balcón privado y vista lateral al mar Mediterráneo.",
      ru: "Светлый номер для двоих с собственным балконом и боковым видом на Средиземное море."
    },
    facilities: {
      ro: ["Pat king-size", "Balcon mobilat", "Vedere laterală la mare", "Zonă de relaxare", "Baie premium", "Wi-Fi și climatizare"],
      en: ["King-size bed", "Furnished balcony", "Side sea view", "Relaxation area", "Premium bathroom", "Wi-Fi & air conditioning"],
      es: ["Cama king-size", "Balcón amueblado", "Vista lateral al mar", "Zona de relax", "Baño premium", "Wi-Fi y climatización"],
      ru: ["Кровать king-size", "Меблированный балкон", "Боковой вид на море", "Зона отдыха", "Премиальная ванная комната", "Wi-Fi и кондиционер"]
    }
  },
  {
    slug: "sol-dorado", name: "Sol Dorado", img: "camera-sol-dorado.jpg",
    category: { ro: "Cameră superioară", en: "Superior room", es: "Habitación superior", ru: "Улучшенный номер" },
    group: "camere", persons: 2, size: null, demoPrice: 220,
    beds: { ro: "1 pat king-size", en: "1 king bed", es: "1 cama king", ru: "1 кровать king-size" },
    view: { ro: "Grădină sau piscină", en: "Garden or pool", es: "Jardín o piscina", ru: "Сад или бассейн" },
    short: {
      ro: "Cameră superioară cu terasă, zonă de relaxare și vedere spre grădinile resortului sau piscina principală.",
      en: "Superior room with a terrace, lounge area and views over the resort gardens or the main pool.",
      es: "Habitación superior con terraza, zona de relax y vistas a los jardines del resort o a la piscina principal.",
      ru: "Улучшенный номер с террасой, зоной отдыха и видом на сады курорта или на главный бассейн."
    },
    facilities: {
      ro: ["Pat king-size", "Terasă privată", "Vedere la grădină sau piscină", "Fotoliu lounge", "Finisaje naturale", "Minibar"],
      en: ["King-size bed", "Private terrace", "Garden or pool view", "Lounge armchair", "Natural finishes", "Minibar"],
      es: ["Cama king-size", "Terraza privada", "Vista al jardín o piscina", "Sillón lounge", "Acabados naturales", "Minibar"],
      ru: ["Кровать king-size", "Собственная терраса", "Вид на сад или бассейн", "Кресло-лаунж", "Натуральная отделка", "Мини-бар"]
    }
  },
  {
    slug: "horizonte-azul", name: "Horizonte Azul", img: "camera-horizonte-azul.jpg",
    category: { ro: "Cameră premium", en: "Premium room", es: "Habitación premium", ru: "Премиальный номер" },
    group: "camere", persons: 2, size: null, demoPrice: 260, badge: { ro: "Vedere la mare", en: "Sea view", es: "Vista al mar", ru: "Вид на море" },
    beds: { ro: "1 pat king-size", en: "1 king bed", es: "1 cama king", ru: "1 кровать king-size" },
    view: { ro: "Panoramă la mare", en: "Panoramic sea view", es: "Vista panorámica al mar", ru: "Панорамный вид на море" },
    short: {
      ro: "Cameră premium cu ferestre arcuite ample și vedere panoramică neîntreruptă spre mare.",
      en: "Premium room with wide arched windows and uninterrupted panoramic views of the sea.",
      es: "Habitación premium con amplios ventanales en arco y vistas panorámicas ininterrumpidas al mar.",
      ru: "Премиальный номер с широкими арочными окнами и непрерывной панорамой моря."
    },
    facilities: {
      ro: ["Pat king-size orientat spre mare", "Balcon panoramic", "Zonă lounge", "Baie premium", "Textile albastru marin", "Serviciu de seară"],
      en: ["King bed facing the sea", "Panoramic balcony", "Lounge area", "Premium bathroom", "Marine-blue textiles", "Evening turndown service"],
      es: ["Cama king orientada al mar", "Balcón panorámico", "Zona lounge", "Baño premium", "Textiles azul marino", "Servicio de tarde"],
      ru: ["Кровать king-size с видом на море", "Панорамный балкон", "Зона лаунж", "Премиальная ванная комната", "Текстиль цвета морской волны", "Вечернее обслуживание номера"]
    }
  },
  {
    slug: "jardin-andaluz", name: "Jardín Andaluz", img: "camera-jardin-andaluz.jpg",
    category: { ro: "Cameră cu patio", en: "Patio room", es: "Habitación con patio", ru: "Номер с патио" },
    group: "camere", persons: 2, size: null, demoPrice: 240,
    beds: { ro: "1 pat king-size", en: "1 king bed", es: "1 cama king", ru: "1 кровать king-size" },
    view: { ro: "Patio și grădină", en: "Patio & garden", es: "Patio y jardín", ru: "Патио и сад" },
    short: {
      ro: "Cameră liniștită și romantică, inspirată de grădinile andaluze, cu patio privat și vegetație mediteraneeană.",
      en: "A calm, romantic room inspired by Andalusian gardens, with a private patio and Mediterranean greenery.",
      es: "Habitación tranquila y romántica, inspirada en los jardines andaluces, con patio privado y vegetación mediterránea.",
      ru: "Спокойный и романтичный номер, вдохновлённый андалузскими садами, с собственным патио и средиземноморской зеленью."
    },
    facilities: {
      ro: ["Pat king-size", "Patio privat", "Portocali și bougainvillea", "Mică fântână decorativă", "Ceramică andaluză discretă", "Zonă de lectură"],
      en: ["King-size bed", "Private patio", "Orange trees & bougainvillea", "Small decorative fountain", "Discreet Andalusian ceramics", "Reading nook"],
      es: ["Cama king-size", "Patio privado", "Naranjos y buganvilla", "Pequeña fuente decorativa", "Cerámica andaluza discreta", "Rincón de lectura"],
      ru: ["Кровать king-size", "Собственное патио", "Апельсиновые деревья и бугенвиллея", "Небольшой декоративный фонтан", "Сдержанная андалузская керамика", "Уголок для чтения"]
    }
  },
  {
    slug: "familia-costa-del-sol", name: "Familia Costa del Sol", img: "camera-familia-costa-del-sol.jpg",
    category: { ro: "Cameră familială", en: "Family room", es: "Habitación familiar", ru: "Семейный номер" },
    group: "camere", persons: 4, size: null, demoPrice: 320, badge: { ro: "Pentru familii", en: "Family", es: "Familias", ru: "Для семей" },
    beds: { ro: "1 king + 2 twin", en: "1 king + 2 twin", es: "1 king + 2 individuales", ru: "1 king-size + 2 отдельные кровати" },
    view: { ro: "Grădină / resort", en: "Garden / resort", es: "Jardín / resort", ru: "Сад / территория курорта" },
    short: {
      ro: "Cazare spațioasă pentru familii, cu două zone de dormit, living și balcon sigur.",
      en: "Spacious family accommodation with two sleeping areas, a living space and a safe balcony.",
      es: "Alojamiento amplio para familias, con dos zonas de descanso, sala de estar y balcón seguro.",
      ru: "Просторное размещение для семей с двумя спальными зонами, гостиной и безопасным балконом."
    },
    facilities: {
      ro: ["Pat king-size", "Două paturi twin", "Zonă de zi", "Balcon mobilat", "Spații de depozitare", "Opțiune pătuț pentru copil"],
      en: ["King-size bed", "Two twin beds", "Living area", "Furnished balcony", "Storage space", "Optional baby cot"],
      es: ["Cama king-size", "Dos camas individuales", "Zona de estar", "Balcón amueblado", "Espacios de almacenaje", "Cuna opcional"],
      ru: ["Кровать king-size", "Две отдельные кровати", "Зона отдыха", "Меблированный балкон", "Места для хранения", "Детская кроватка по запросу"]
    }
  },
  {
    slug: "junior-suite-malaga", name: "Junior Suite Málaga", img: "junior-suite-malaga.jpg",
    category: { ro: "Junior Suite", en: "Junior Suite", es: "Junior Suite", ru: "Джуниор сюит" },
    group: "suite", persons: 2, size: null, demoPrice: 360,
    beds: { ro: "1 pat king-size", en: "1 king bed", es: "1 cama king", ru: "1 кровать king-size" },
    view: { ro: "Vedere la mare", en: "Sea view", es: "Vista al mar", ru: "Вид на море" },
    short: {
      ro: "Suită open-space cu dormitor, living coborât și balcon privat cu vedere la mare.",
      en: "Open-plan suite with bedroom, sunken living area and a private balcony with sea view.",
      es: "Suite de planta abierta con dormitorio, salón hundido y balcón privado con vista al mar.",
      ru: "Апартаменты открытой планировки со спальней, углублённой гостиной зоной и собственным балконом с видом на море."
    },
    facilities: {
      ro: ["Pat king-size", "Living separat vizual", "Canapea curbată", "Balcon cu vedere la mare", "Baie spațioasă", "Servicii premium"],
      en: ["King-size bed", "Visually separated living area", "Curved sofa", "Balcony with sea view", "Spacious bathroom", "Premium services"],
      es: ["Cama king-size", "Salón separado visualmente", "Sofá curvo", "Balcón con vista al mar", "Baño amplio", "Servicios premium"],
      ru: ["Кровать king-size", "Визуально отделённая гостиная зона", "Изогнутый диван", "Балкон с видом на море", "Просторная ванная комната", "Премиальный сервис"]
    }
  },
  {
    slug: "suite-mediterranea", name: "Suite Mediterránea", img: "suite-mediterranea.jpg",
    category: { ro: "Suită", en: "Suite", es: "Suite", ru: "Сюит" },
    group: "suite", persons: 2, size: null, demoPrice: 480, badge: { ro: "Premium", en: "Premium", es: "Premium", ru: "Премиум" },
    beds: { ro: "1 pat king-size", en: "1 king bed", es: "1 cama king", ru: "1 кровать king-size" },
    view: { ro: "Vedere frontală la mare", en: "Front sea view", es: "Vista frontal al mar", ru: "Фронтальный вид на море" },
    short: {
      ro: "Suită luxoasă cu dormitor, living generos, terasă mare și cadă independentă din piatră.",
      en: "Luxurious suite with bedroom, generous living room, large terrace and a freestanding stone bathtub.",
      es: "Suite de lujo con dormitorio, amplio salón, gran terraza y bañera exenta de piedra.",
      ru: "Роскошный сюит со спальней, просторной гостиной, большой террасой и отдельно стоящей каменной ванной."
    },
    facilities: {
      ro: ["Dormitor king-size", "Living separat", "Cadă independentă", "Terasă cu vedere frontală", "Zonă de dining", "Serviciu concierge"],
      en: ["King-size bedroom", "Separate living room", "Freestanding bathtub", "Terrace with front view", "Dining area", "Concierge service"],
      es: ["Dormitorio king-size", "Salón separado", "Bañera exenta", "Terraza con vista frontal", "Zona de comedor", "Servicio de conserjería"],
      ru: ["Спальня king-size", "Отдельная гостиная", "Отдельно стоящая ванна", "Терраса с фронтальным видом", "Обеденная зона", "Услуги консьержа"]
    }
  },
  {
    slug: "suite-luna-de-malaga", name: "Suite Luna de Málaga", img: "suite-luna-de-malaga.jpg",
    category: { ro: "Suită romantică", en: "Romantic suite", es: "Suite romántica", ru: "Романтический сюит" },
    group: "suite", persons: 2, size: null, demoPrice: 520, badge: { ro: "Romantic", en: "Romantic", es: "Romántica", ru: "Романтика" },
    beds: { ro: "1 pat king-size", en: "1 king bed", es: "1 cama king", ru: "1 кровать king-size" },
    view: { ro: "Terasă intimă", en: "Intimate terrace", es: "Terraza íntima", ru: "Уединённая терраса" },
    short: {
      ro: "Suită romantică pentru cupluri, cu jacuzzi privat și cină opțională pe terasă.",
      en: "Romantic suite for couples, with a private jacuzzi and optional dinner on the terrace.",
      es: "Suite romántica para parejas, con jacuzzi privado y cena opcional en la terraza.",
      ru: "Романтический сюит для пар с собственным джакузи и опциональным ужином на террасе."
    },
    facilities: {
      ro: ["Pat king-size", "Jacuzzi privat", "Terasă intimă", "Masă pentru două persoane", "Iluminat ambiental", "Pachet romantic opțional"],
      en: ["King-size bed", "Private jacuzzi", "Intimate terrace", "Table for two", "Ambient lighting", "Optional romantic package"],
      es: ["Cama king-size", "Jacuzzi privado", "Terraza íntima", "Mesa para dos", "Iluminación ambiental", "Paquete romántico opcional"],
      ru: ["Кровать king-size", "Собственное джакузи", "Уединённая терраса", "Стол на двоих", "Атмосферное освещение", "Романтический пакет по желанию"]
    }
  },
  {
    slug: "villa-del-sol", name: "Villa del Sol", img: "villa-del-sol.jpg",
    category: { ro: "Vilă privată", en: "Private villa", es: "Villa privada", ru: "Частная вилла" },
    group: "vile", persons: 4, size: null, demoPrice: 890, badge: { ro: "Piscină privată", en: "Private pool", es: "Piscina privada", ru: "Частный бассейн" },
    beds: { ro: "Dormitor principal", en: "Master bedroom", es: "Dormitorio principal", ru: "Главная спальня" },
    view: { ro: "Acces la plajă", en: "Beach access", es: "Acceso a la playa", ru: "Выход к пляжу" },
    short: {
      ro: "Vilă exclusivistă cu piscină infinity privată, living, terasă și acces rapid la plajă.",
      en: "Exclusive villa with a private infinity pool, living room, terrace and quick access to the beach.",
      es: "Villa exclusiva con piscina infinita privada, salón, terraza y acceso rápido a la playa.",
      ru: "Эксклюзивная вилла с собственным бассейном-инфинити, гостиной, террасой и быстрым выходом к пляжу."
    },
    facilities: {
      ro: ["Dormitor principal", "Living și dining", "Piscină privată", "Pergolă exterioară", "Acces la plajă", "Servicii personalizate"],
      en: ["Master bedroom", "Living & dining", "Private pool", "Outdoor pergola", "Beach access", "Personalised services"],
      es: ["Dormitorio principal", "Salón y comedor", "Piscina privada", "Pérgola exterior", "Acceso a la playa", "Servicios personalizados"],
      ru: ["Главная спальня", "Гостиная и столовая", "Частный бассейн", "Наружная пергола", "Выход к пляжу", "Персонализированный сервис"]
    }
  },
  {
    slug: "penthouse-costa-azul", name: "Penthouse Costa Azul", img: "penthouse-costa-azul.jpg",
    category: { ro: "Penthouse", en: "Penthouse", es: "Ático", ru: "Пентхаус" },
    group: "vile", persons: 6, size: null, demoPrice: 1200, badge: { ro: "Cea mai luxoasă", en: "Signature", es: "El más lujoso", ru: "Самый роскошный" },
    beds: { ro: "Mai multe dormitoare", en: "Multiple bedrooms", es: "Varios dormitorios", ru: "Несколько спален" },
    view: { ro: "Terasă panoramică", en: "Panoramic terrace", es: "Terraza panorámica", ru: "Панорамная терраса" },
    short: {
      ro: "Cea mai luxoasă unitate a resortului, cu spații ample, terasă panoramică, plunge pool și lounge exterior.",
      en: "The resort's most luxurious unit, with ample spaces, a panoramic terrace, plunge pool and outdoor lounge.",
      es: "La unidad más lujosa del resort, con amplios espacios, terraza panorámica, piscina de inmersión y lounge exterior.",
      ru: "Самый роскошный номер курорта с просторными помещениями, панорамной террасой, плунж-бассейном и открытой лаунж-зоной."
    },
    facilities: {
      ro: ["Mai multe dormitoare", "Living și dining panoramic", "Terasă circulară", "Piscină privată", "Lounge exterior coborât", "Concierge dedicat"],
      en: ["Multiple bedrooms", "Panoramic living & dining", "Circular terrace", "Private pool", "Sunken outdoor lounge", "Dedicated concierge"],
      es: ["Varios dormitorios", "Salón-comedor panorámico", "Terraza circular", "Piscina privada", "Lounge exterior hundido", "Conserje dedicado"],
      ru: ["Несколько спален", "Панорамная гостиная-столовая", "Круговая терраса", "Частный бассейн", "Углублённая открытая лаунж-зона", "Персональный консьерж"]
    }
  }
];

window.RDS_getRoom = function (slug) {
  return (window.RDS_ROOMS || []).find(function (r) { return r.slug === slug; });
};
