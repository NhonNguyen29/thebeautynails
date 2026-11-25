/* ==========================================================================
   THE BEAUTY NAILS RAPPERSWIL — STANDARDDATEN (100% DEUTSCH / CHF)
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
    version: 1,
    updatedAt: new Date().toISOString(),
    site: {
      brandName: 'The Beauty Nails',
      tagline: 'Nagelstudio & Spa · Rapperswil',
      announcement: 'Willkommen bei The Beauty Nails Rapperswil — Jetzt bequem online Ihren Wunschtermin buchen!',
      heroEyebrow: 'EXKLUSIVES NAGELSTUDIO IN RAPPERSWIL SG',
      heroTitle: 'Gepflegte Nägel & zeitlose Eleganz am Zürichsee',
      heroSubtitle:
        'Erleben Sie erstklassige Maniküre, schonende Gel- & Acryl-Modellagen, verwöhnende Spa-Pediküre und individuelle Nail Art in entspannter Atmosphäre an der Unteren Bahnhofstrasse 19.',
      heroImage:
        'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=85',
      aboutTitle: 'Präzision, Hygiene & pure Entspannung',
      aboutText:
        'Bei The Beauty Nails in Rapperswil verbinden wir Schweizer Qualitätsstandards mit kreativer Nagelkunst. Ob dezenter Natural-Look, Babyboomer, Chrome-Glaze oder edle Verlängerung – wir nehmen uns Zeit für ein perfektes, langanhaltendes Ergebnis.',
      aboutImage:
        'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1000&q=85',
      phoneDisplay: '+41 55 525 46 66',
      phoneRaw: '+41555254666',
      email: 'info@thebeautynails-rapperswil.ch',
      address: 'Untere Bahnhofstrasse 19, 8640 Rapperswil SG, Schweiz',
      openHour: 9,
      closeHour: 19,
      hours: [
        { day: 'Montag – Freitag', time: '09:00 – 19:00 Uhr' },
        { day: 'Samstag', time: '09:00 – 17:00 Uhr' },
        { day: 'Sonntag', time: 'Geschlossen' }
      ],
      instagramHandle: '@thebeautynails_rapperswil',
      instagramUrl: 'https://www.instagram.com/thebeautynails_rapperswil/'
    },
    menuCategories: ['Maniküre', 'Gel & Acryl', 'Pediküre', 'Nail Art', 'Extras'],
    menu: [
      {
        id: 'srv-1',
        name: 'Klassische Maniküre mit Shellac',
        category: 'Maniküre',
        price: 58,
        duration: '45 Min.',
        description: 'Sanfte Nagelhautpflege, Formen der Naturnägel, Shellac-Farblackierung und pflegendes Nagelöl.',
        image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=80',
        featured: true
      },
      {
        id: 'srv-2',
        name: 'Russische Maniküre & BIAB Aufbau',
        category: 'Maniküre',
        price: 75,
        duration: '60 Min.',
        description: 'Präzise Trockenmaniküre mit stärkender Builder-Base für extra lange Haltbarkeit und perfekten Glanz.',
        image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=700&q=80',
        featured: true
      },
      {
        id: 'srv-3',
        name: 'Naturnagel Maniküre Classic',
        category: 'Maniküre',
        price: 42,
        duration: '35 Min.',
        description: 'In-Form-Feilen, Nagelhautpflege, Handmassage und wahlweise Klarlack oder Farblack.',
        image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=700&q=80',
        featured: false
      },
      {
        id: 'srv-4',
        name: 'Neumodellage Gel / Acryl (Natur oder Farbe)',
        category: 'Gel & Acryl',
        price: 95,
        duration: '75 Min.',
        description: 'Typgerechte Nagelverlängerung in Mandel-, Ballerina- oder Square-Form inklusive Wunschfarbe.',
        image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=700&q=80',
        featured: true
      },
      {
        id: 'srv-5',
        name: 'Auffüllen Gel / Acryl (Refill)',
        category: 'Gel & Acryl',
        price: 78,
        duration: '60 Min.',
        description: 'Professionelles Auffüllen nach 3–4 Wochen inklusive Formkorrektur und neuer Farbschicht.',
        image: 'https://images.unsplash.com/photo-1583255448430-17c5eda08e5c?auto=format&fit=crop&w=700&q=80',
        featured: true
      },
      {
        id: 'srv-6',
        name: 'Babyboomer / French Verlängerung',
        category: 'Gel & Acryl',
        price: 105,
        duration: '80 Min.',
        description: 'Zarter Milchglas-Farbverlauf (Babyboomer) oder klassisches French für einen eleganten Auftritt.',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80',
        featured: false
      },
      {
        id: 'srv-7',
        name: 'Luxus Spa Pediküre mit Shellac',
        category: 'Pediküre',
        price: 82,
        duration: '60 Min.',
        description: 'Wohltuendes Fussbad, Hornhautentfernung, Peeling, entspannende Fussmassage und Shellac.',
        image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=700&q=80',
        featured: true
      },
      {
        id: 'srv-8',
        name: 'Klassische Kosmetische Pediküre',
        category: 'Pediküre',
        price: 65,
        duration: '45 Min.',
        description: 'Rundum-Pflege für samtweiche Füsse inklusive Nagelhautpflege und klassischem Lack.',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80',
        featured: false
      },
      {
        id: 'srv-9',
        name: 'Pearl Chrome / Glazed Donut Finish',
        category: 'Nail Art',
        price: 18,
        duration: '15 Min.',
        description: 'Seidiger Perlen- oder Spiegel-Chrome-Schimmer als Veredelung für jedes Gel- oder Shellac-Set.',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80',
        featured: true
      },
      {
        id: 'srv-10',
        name: 'Individuelle Handgemalte Nail Art',
        category: 'Nail Art',
        price: 28,
        duration: '25 Min.',
        description: 'Micro-French, Cat-Eye, 3D-Akzente, feine Linien oder zarte Blumenmotive nach Wunsch.',
        image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=80',
        featured: false
      },
      {
        id: 'srv-11',
        name: 'Schonende Gel- / Shellac-Entfernung',
        category: 'Extras',
        price: 25,
        duration: '25 Min.',
        description: 'Sanftes Entfernen von Altmaterial inklusive Politur und pflegendem Vitamin-Öl.',
        image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=700&q=80',
        featured: false
      }
    ],
    gallery: [
      {
        id: 'gal-1',
        title: 'Pearl Glazed Almond',
        category: 'Maniküre',
        caption: 'Milchiges Rosé veredelt mit zartem Perlmutt-Chrome.',
        image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'gal-2',
        title: 'Feines Micro-French',
        category: 'Nail Art',
        caption: 'Handgemalte, ultrafeine French-Spitzen auf gepflegtem Aufbau.',
        image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'gal-3',
        title: 'Cashmere Gel-Modellage',
        category: 'Gel & Acryl',
        caption: 'Elegante Ballerina-Form in warmem Kaschmir-Nude.',
        image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'gal-4',
        title: 'Soft Blush Aura',
        category: 'Nail Art',
        caption: 'Sanfter Rosé-Farbverlauf mit dezenten Gold-Highlights.',
        image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'gal-5',
        title: 'Zürichsee Spa Pediküre',
        category: 'Pediküre',
        caption: 'Entspannende Fussbehandlung mit hochglänzendem Shellac.',
        image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'gal-6',
        title: 'Clean Sheer Nude',
        category: 'Maniküre',
        caption: 'Natürlicher Clean-Girl-Look in transparentem Rosé.',
        image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'gal-7',
        title: 'Elegantes Abend-Set',
        category: 'Gel & Acryl',
        caption: 'Hochglanz-Mandelform für besondere Anlässe.',
        image: 'https://images.unsplash.com/photo-1583255448430-17c5eda08e5c?auto=format&fit=crop&w=900&q=80'
      },
      {
        id: 'gal-8',
        title: 'Klassisches Rubinrot',
        category: 'Maniküre',
        caption: 'Zeitloses Tiefrot mit spiegelglattem Topcoat.',
        image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80'
      }
    ],
    technicians: [
      'Nächste freie Stylistin',
      'Linh — Master Nail Artist',
      'Anna — Gel & Babyboomer Spezialistin',
      'Mai — Nail Art & Chrome',
      'Tina — Spa Pediküre'
    ],
    timeSlots: [
      '09:30',
      '10:30',
      '11:30',
      '13:00',
      '14:00',
      '15:00',
      '16:00',
      '17:00',
      '18:00'
    ],
    bookings: [
      {
        id: 'TB-3011',
        date: todayISO(),
        time: '11:30',
        serviceId: 'srv-1',
        serviceName: 'Klassische Maniküre mit Shellac',
        price: 58,
        technician: 'Linh — Master Nail Artist',
        customerName: 'Laura Meier',
        customerPhone: '+41 79 555 01 22',
        customerEmail: 'laura.meier@example.ch',
        notes: 'Bitte zartes Milch-Rosé.',
        status: 'Bestätigt',
        createdAt: new Date().toISOString()
      },
      {
        id: 'TB-3012',
        date: tomorrowISO(),
        time: '14:00',
        serviceId: 'srv-4',
        serviceName: 'Neumodellage Gel / Acryl (Natur oder Farbe)',
        price: 95,
        technician: 'Anna — Gel & Babyboomer Spezialistin',
        customerName: 'Sarah Keller',
        customerPhone: '+41 78 555 01 84',
        customerEmail: 'sarah.k@example.ch',
        notes: 'Kurze Mandelform + Pearl Chrome.',
        status: 'Ausstehend',
        createdAt: new Date().toISOString()
      }
    ],
    callbacks: [
      {
        id: 'RR-101',
        name: 'Melanie Weber',
        phone: '+41 76 555 01 49',
        preferredTime: 'Heute Nachmittag',
        note: 'Frage zu Braut-Termin für 3 Personen.',
        status: 'Neu',
        createdAt: new Date().toISOString()
      }
    ],
    messages: [
      {
        id: 'MSG-201',
        name: 'Céline Brunner',
        email: 'celine.b@example.ch',
        phone: '+41 79 555 01 73',
        subject: 'Geschenkgutschein',
        message: 'Bieten Sie Geschenkgutscheine direkt im Studio an?',
        createdAt: new Date().toISOString()
      }
    ]
  };

  global.TBN_DEFAULTS = DEFAULT_DATA;
  global.TBN_FALLBACK_IMG = FALLBACK_SVG;
})(window);
