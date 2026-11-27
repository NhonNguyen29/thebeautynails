/* ==========================================================================
   THE BEAUTY NAILS — OFFIZIELLE PREISLISTE & ECHTE STUDIO-FOTOS (CHF INKL. MWST)
   Nails • Wimpern • Augenbrauen | Rapperswilerstrasse 5, 8630 Rüti
   ========================================================================== */

(function (global) {
  'use strict';

  const FALLBACK_SVG =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e0eff5"/>
            <stop offset="100%" stop-color="#f1f8fa"/>
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#g)"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#1f7a8c" font-family="Georgia,serif" font-size="28">THE BEAUTY NAILS</text>
      </svg>`
    );

  // Echte Kunden- & Studiofotos aus dem eigenen Portfolio
  const IMG = {
    nailsBlossom: 'assets/images/nails-3d-blossom.jpg',
    nailsBordeaux: 'assets/images/nails-bordeaux-french.jpg',
    nailsMilkyPink: 'assets/images/nails-milky-pink.jpg',
    nailsStilettoArt: 'assets/images/nails-stiletto-art.jpg',
    pediFrench1: 'assets/images/pedi-french-1.jpg',
    pediFrench2: 'assets/images/pedi-french-2.jpg',
    pediMilkyFrench: 'assets/images/pedi-milky-french.jpg',
    pediMilkyWhite: 'assets/images/pedi-milky-white.jpg',
    pediWhiteGloss: 'assets/images/pedi-white-gloss.jpg',
    lashes: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?auto=format&fit=crop&w=800&q=80',
    brows: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
  };

  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const tomorrowISO = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const DEFAULT_DATA = {
    version: 3,
    updatedAt: new Date().toISOString(),
    site: {
      brandName: 'The Beauty Nails',
      tagline: 'Nails • Wimpern • Augenbrauen',
      announcement: 'Schönheit • Qualität • Preiswert — Wir freuen uns über Ihren Besuch! Auch ohne Voranmeldung.',
      heroEyebrow: 'SCHÖNHEIT · QUALITÄT · PREISWERT',
      heroTitle: 'Nails, Wimpern & Augenbrauen in Perfektion',
      heroSubtitle:
        'Willkommen bei The Beauty Nails an der Rapperswilerstrasse 5 in 8630 Rüti. Erstklassige Nagelmodellage, Shellac, Hand- & Fusspflege, Wimpernverlängerung sowie Microblading — auch ohne Voranmeldung.',
      heroImage: IMG.nailsBlossom,
      aboutTitle: 'Schönheit, Qualität & Preiswert in Rüti',
      aboutText:
        'Bei The Beauty Nails stehen Ihre Zufriedenheit, höchste Hygiene und faire Preise (CHF inkl. MWST) an erster Stelle. Ob Neu Set, Auffüllen, entspannende Pediküre, Volumen-Wimpern oder präzises Microblading – wir freuen uns über Ihren Besuch, gerne mit Termin oder auch spontan ohne Voranmeldung!',
      aboutImage: IMG.nailsBordeaux,
      phoneDisplay: '044 506 99 90',
      phoneRaw: '+41445069990',
      phoneMobileDisplay: '076 246 88 89',
      phoneMobileRaw: '+41762468889',
      email: 'thebeautynailslevu@gmail.com',
      address: 'Rapperswilerstrasse 5, 8630 Rüti ZH, Schweiz',
      openHour: 9,
      closeHour: 19,
      hours: [
        { day: 'Montag – Freitag', time: '09:00 – 19:00 Uhr' },
        { day: 'Samstag', time: '09:00 – 17:00 Uhr' },
        { day: 'Sonntag', time: 'Geschlossen' }
      ],
      instagramHandle: '@thebeautynails_rapperswil',
      instagramUrl: 'https://www.instagram.com/thebeautynails_rapperswil/',
      priceListPdf: 'assets/Preise-in-CHF-inkl.-MWST.pdf'
    },
    menuCategories: [
      'Neu Set & Auffüllen',
      'Ablösen & Handpflege',
      'Shellac & Design',
      'Fusspflege',
      'Wimpernverlängerung',
      'Augenbrauen & PMU'
    ],
    menu: [
      /* --- NEU SET (PDF Seite 1) --- */
      { id: 'srv-1', name: 'Neu Set — Natur', category: 'Neu Set & Auffüllen', price: 65, duration: '60 Min.', description: 'Natürliche Neumodellage für gepflegte, stabile Nägel.', image: IMG.nailsMilkyPink, featured: true },
      { id: 'srv-2', name: 'Neu Set — Natur mit Make-Up', category: 'Neu Set & Auffüllen', price: 75, duration: '65 Min.', description: 'Neumodellage mit kaschierendem Make-Up-Gel für ein ebenmässiges Nagelbett.', image: IMG.nailsBlossom, featured: true },
      { id: 'srv-3', name: 'Neu Set — French, Farbe oder Glitzer', category: 'Neu Set & Auffüllen', price: 80, duration: '75 Min.', description: 'Neumodellage inklusive French, Wunschfarbe oder feinem Glitzer-Finish.', image: IMG.nailsBordeaux, featured: true },

      /* --- AUFFÜLLEN (PDF Seite 1) --- */
      { id: 'srv-4', name: 'Auffüllen — Natur', category: 'Neu Set & Auffüllen', price: 60, duration: '50 Min.', description: 'Professionelles Auffüllen Ihrer bestehenden Natur-Modellage.', image: IMG.nailsMilkyPink, featured: false },
      { id: 'srv-5', name: 'Auffüllen — Natur mit Make-Up', category: 'Neu Set & Auffüllen', price: 65, duration: '55 Min.', description: 'Auffüllen mit natürlichem Make-Up-Gel Ton.', image: IMG.nailsBlossom, featured: false },
      { id: 'srv-6', name: 'Auffüllen — Farbe oder Glitzer', category: 'Neu Set & Auffüllen', price: 75, duration: '60 Min.', description: 'Auffüllen inklusive Vollfarbe oder Glitzer nach Wahl.', image: IMG.nailsBordeaux, featured: true },
      { id: 'srv-7', name: 'Auffüllen — French oder Ombré', category: 'Neu Set & Auffüllen', price: 80, duration: '65 Min.', description: 'Auffüllen mit klassischem French oder sanftem Ombré / Babyboomer.', image: IMG.nailsStilettoArt, featured: true },

      /* --- ABLÖSEN, HANDPFLEGE & NAGELBEISSER (PDF Seite 1) --- */
      { id: 'srv-8', name: 'Ablösen — Gel oder Acryl', category: 'Ablösen & Handpflege', price: 30, duration: '30 Min.', description: 'Schonendes Entfernen von Gel- oder Acryl-Modellagen.', image: IMG.nailsMilkyPink, featured: false },
      { id: 'srv-9', name: 'Ablösen — Shellac', category: 'Ablösen & Handpflege', price: 20, duration: '20 Min.', description: 'Sanftes Ablösen von Shellac inklusive Nagelpflege.', image: IMG.nailsMilkyPink, featured: false },
      { id: 'srv-10', name: 'Reparatur (pro Nagel)', category: 'Ablösen & Handpflege', price: 5, pricePrefix: 'ab ', duration: '15 Min.', description: 'Schnelle und unauffällige Reparatur eines abgebrochenen Nagels.', image: IMG.nailsStilettoArt, featured: false },
      { id: 'srv-11', name: 'Maniküre inkl. Massage (Damen & Herren)', category: 'Ablösen & Handpflege', price: 30, duration: '30 Min.', description: 'Handpflege für Damen & Herren mit Formen, Nagelhautpflege und entspannender Massage.', image: IMG.nailsMilkyPink, featured: true },
      { id: 'srv-12', name: 'Maniküre mit Nagellack (Damen & Herren)', category: 'Ablösen & Handpflege', price: 50, duration: '45 Min.', description: 'Komplette Handpflege inklusive Nagellack nach Wahl.', image: IMG.nailsBordeaux, featured: false },
      { id: 'srv-13', name: 'Fingernägel kauen (Nagelbeisser) Behandlung', category: 'Ablösen & Handpflege', price: 60, pricePrefix: 'ab ', duration: '60 Min.', description: 'Spezielle Aufbau- und Schutzbehandlung für abgekaute Nägel.', image: IMG.nailsMilkyPink, featured: false },

      /* --- SHELLAC & DESIGN (PDF Seite 1) --- */
      { id: 'srv-14', name: 'Shellac mit Farbe', category: 'Shellac & Design', price: 50, duration: '40 Min.', description: 'Langanhaltender Shellac in Ihrer Wunschfarbe mit intensivem Glanz.', image: IMG.nailsBordeaux, featured: true },
      { id: 'srv-15', name: 'Shellac mit French', category: 'Shellac & Design', price: 60, duration: '45 Min.', description: 'Gepflegter Shellac-Look mit präzisen French-Spitzen.', image: IMG.nailsStilettoArt, featured: false },
      { id: 'srv-16', name: 'Handdesign (pro Nagel)', category: 'Shellac & Design', price: 5, pricePrefix: 'ab ', duration: '10 Min.', description: 'Individuelles, handgemaltes Nageldesign oder 3D-Blüten pro Nagel.', image: IMG.nailsBlossom, featured: false },
      { id: 'srv-17', name: 'Strassstein (pro Stein)', category: 'Shellac & Design', price: 1, duration: '5 Min.', description: 'Funkelnde Strassstein-Akzente pro Stein.', image: IMG.nailsStilettoArt, featured: false },

      /* --- FUSSPFLEGE DAMEN UND HERREN (PDF Seite 1) --- */
      { id: 'srv-18', name: 'Pediküre inkl. Massage (Damen & Herren)', category: 'Fusspflege', price: 50, duration: '45 Min.', description: 'Wohltuende Fusspflege für Damen und Herren inklusive entspannender Fussmassage.', image: IMG.pediMilkyWhite, featured: true },
      { id: 'srv-19', name: 'Pediküre mit Nagellack', category: 'Fusspflege', price: 70, duration: '55 Min.', description: 'Komplette Pediküre mit Massage und klassischem Nagellack.', image: IMG.pediWhiteGloss, featured: false },
      { id: 'srv-20', name: 'Pediküre mit Farbgel / Shellac inkl. Massage', category: 'Fusspflege', price: 80, duration: '60 Min.', description: 'Verwöhnende Pediküre mit langanhaltendem Farbgel oder Shellac und Massage.', image: IMG.pediFrench2, featured: true },
      { id: 'srv-21', name: 'Pediküre mit Shellac French inkl. Massage', category: 'Fusspflege', price: 90, duration: '65 Min.', description: 'Luxuriöse Pediküre mit präzisem Shellac French und entspannender Massage.', image: IMG.pediFrench1, featured: true },

      /* --- WIMPERNVERLÄNGERUNG (PDF Seite 2) --- */
      { id: 'srv-22', name: 'Wimpernverlängerung Neu Set — Natural Look', category: 'Wimpernverlängerung', price: 80, duration: '75 Min.', description: 'Dezente, natürlich wirkende Wimpernverlängerung für den Alltag.', image: IMG.lashes, featured: true },
      { id: 'srv-23', name: 'Wimpernverlängerung Neu Set — Natural Plus', category: 'Wimpernverlängerung', price: 90, duration: '80 Min.', description: 'Etwas dichterer, fein betonter Wimpernkranz.', image: IMG.lashes, featured: false },
      { id: 'srv-24', name: 'Wimpernverlängerung Neu Set — Charming Look', category: 'Wimpernverlängerung', price: 100, duration: '90 Min.', description: 'Ausdrucksstarker, geschwungener Augenaufschlag.', image: IMG.lashes, featured: true },
      { id: 'srv-25', name: 'Wimpernverlängerung Neu Set — Mascara Look', category: 'Wimpernverlängerung', price: 110, duration: '95 Min.', description: 'Intensiver Mascara-Effekt ganz ohne tägliches Tuschen.', image: IMG.lashes, featured: false },
      { id: 'srv-26', name: 'Wimpern Auffüllen — Nach 2 Wochen', category: 'Wimpernverlängerung', price: 60, duration: '45 Min.', description: 'Refill-Termin nach 2 Wochen für dauerhaft volle Wimpern.', image: IMG.lashes, featured: false },
      { id: 'srv-27', name: 'Wimpern Auffüllen — Nach 3 – 4 Wochen', category: 'Wimpernverlängerung', price: 70, duration: '60 Min.', description: 'Umfassendes Auffüllen nach 3 bis 4 Wochen.', image: IMG.lashes, featured: false },
      { id: 'srv-28', name: 'Volumen Technik Neu Set (Volumen 3D, 4D)', category: 'Wimpernverlängerung', price: 150, duration: '105 Min.', description: 'Federleichte 3D- bis 4D-Fächer für luxuriöses Volumen.', image: IMG.lashes, featured: true },
      { id: 'srv-29', name: 'Volumen Technik Auffüllen', category: 'Wimpernverlängerung', price: 100, pricePrefix: 'ab ', duration: '65 Min.', description: 'Professionelles Auffüllen Ihrer 3D/4D Volumen-Wimpern.', image: IMG.lashes, featured: false },
      { id: 'srv-30', name: 'Wimpernlifting', category: 'Wimpernverlängerung', price: 50, duration: '45 Min.', description: 'Schwungvolles Lifting der eigenen Naturwimpern für mehrere Wochen.', image: IMG.lashes, featured: false },

      /* --- AUGENBRAUEN & PERMANENT MAKE UP (PDF Seite 2) --- */
      { id: 'srv-31', name: 'Microblading', category: 'Augenbrauen & PMU', price: 400, duration: '120 Min.', description: 'Feinste Härchenzeichnung für natürlich definierte, symmetrische Augenbrauen.', image: IMG.brows, featured: true },
      { id: 'srv-32', name: 'Microblading auffrischen', category: 'Augenbrauen & PMU', price: 200, pricePrefix: 'ab ', duration: '75 Min.', description: 'Farb- und Formauffrischung für bestehendes Microblading.', image: IMG.brows, featured: false },
      { id: 'srv-33', name: 'Augenbrauenkorrekturen', category: 'Augenbrauen & PMU', price: 200, pricePrefix: 'ab ', duration: '90 Min.', description: 'Professionelle Korrektur und Neugestaltung Ihrer Augenbrauen.', image: IMG.brows, featured: false },
      { id: 'srv-34', name: 'Augenbrauen zupfen', category: 'Augenbrauen & PMU', price: 30, duration: '20 Min.', description: 'Präzises Formen und Zupfen passend zu Ihrer Gesichtsform.', image: IMG.brows, featured: false },
      { id: 'srv-35', name: 'Augenbrauenfarbe', category: 'Augenbrauen & PMU', price: 30, duration: '20 Min.', description: 'Typgerechtes Färben für vollere, harmonische Brauen.', image: IMG.brows, featured: false }
    ],
    gallery: [
      { id: 'gal-1', title: 'Rosé Stiletto & 3D-Blüte', category: 'Nails & Design', caption: 'Zartes Make-Up-Rosé mit handmodellierter 3D-Blüte und Gold-Perlen.', image: IMG.nailsBlossom },
      { id: 'gal-2', title: 'Bordeaux French & Zebra Art', category: 'Nails & Design', caption: 'Square-Modellage mit tiefrotem French, Zebra-Akzent und Blumenmotiv.', image: IMG.nailsBordeaux },
      { id: 'gal-3', title: 'Stiletto French, Zebra & 3D', category: 'Nails & Design', caption: 'Extravagantes Studio-Design mit weissem French, Animal-Print und 3D-Kunst.', image: IMG.nailsStilettoArt },
      { id: 'gal-4', title: 'Milky Pink Natur mit Make-Up', category: 'Nails & Design', caption: 'Clean-Look Stiletto-Set in glänzendem Milch-Rosé.', image: IMG.nailsMilkyPink },
      { id: 'gal-5', title: 'Pediküre Shellac French Rosé', category: 'Fusspflege', caption: 'Perfekt geformte Fussnägel mit zartem Rosé und feiner weisser French-Linie.', image: IMG.pediFrench1 },
      { id: 'gal-6', title: 'Klassische French Pediküre', category: 'Fusspflege', caption: 'Gepflegtes Studio-Finish mit Hochglanz-Shellac.', image: IMG.pediFrench2 },
      { id: 'gal-7', title: 'Milky French Fusspflege', category: 'Fusspflege', caption: 'Natürliches Milch-Weiss mit präziser French-Spitze.', image: IMG.pediMilkyFrench },
      { id: 'gal-8', title: 'Pure White Gloss Pediküre', category: 'Fusspflege', caption: 'Strahlendes Sommer-Weiss mit langanhaltendem Farbgel.', image: IMG.pediWhiteGloss },
      { id: 'gal-9', title: 'Milky White Clean Pediküre', category: 'Fusspflege', caption: 'Zeitlos schlichter Milky-White Look für gepflegte Füsse.', image: IMG.pediMilkyWhite }
    ],
    technicians: [
      'Nächste freie Stylistin',
      'Nails Spezialistin',
      'Wimpern & Lifting Spezialistin',
      'Microblading & Augenbrauen Expertin'
    ],
    timeSlots: ['09:00', '10:00', '11:00', '12:00', '13:30', '14:30', '15:30', '16:30', '17:30'],
    bookings: [
      {
        id: 'TB-3011',
        date: todayISO(),
        time: '11:00',
        serviceId: 'srv-7',
        serviceName: 'Auffüllen — French oder Ombré',
        price: 80,
        technician: 'Nails Spezialistin',
        customerName: 'Laura Meier',
        customerPhone: '079 555 01 22',
        customerEmail: 'laura.meier@example.ch',
        notes: 'Bitte feines Ombré.',
        status: 'Bestätigt',
        createdAt: new Date().toISOString()
      },
      {
        id: 'TB-3012',
        date: tomorrowISO(),
        time: '14:30',
        serviceId: 'srv-28',
        serviceName: 'Volumen Technik Neu Set (Volumen 3D, 4D)',
        price: 150,
        technician: 'Wimpern & Lifting Spezialistin',
        customerName: 'Sarah Keller',
        customerPhone: '078 555 01 84',
        customerEmail: 'sarah.k@example.ch',
        notes: '3D Natural Volumen.',
        status: 'Ausstehend',
        createdAt: new Date().toISOString()
      }
    ],
    callbacks: [
      {
        id: 'RR-101',
        name: 'Melanie Weber',
        phone: '076 555 01 49',
        preferredTime: 'Heute Nachmittag',
        note: 'Frage zu Microblading Beratung.',
        status: 'Neu',
        createdAt: new Date().toISOString()
      }
    ],
    messages: [
      {
        id: 'MSG-201',
        name: 'Céline Brunner',
        email: 'celine.b@example.ch',
        phone: '079 555 01 73',
        subject: 'Ohne Voranmeldung',
        message: 'Kann ich am Samstagvormittag auch spontan für Shellac vorbeikommen?',
        createdAt: new Date().toISOString()
      }
    ]
  };

  global.TBN_DEFAULTS = DEFAULT_DATA;
  global.TBN_FALLBACK_IMG = FALLBACK_SVG;
})(window);
