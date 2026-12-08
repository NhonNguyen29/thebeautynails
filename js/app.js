/* ==========================================================================
   THE BEAUTY NAILS RAPPERSWIL — INTERAKTIVE STOREFRONT ENGINE (100% DEUTSCH)
   ========================================================================== */

(function (global) {
  'use strict';

  let appData = null;
  let activeGalleryCat = 'Alle';
  let activeMenuCat = 'Alle';
  let selectedSlot = '';
  let lightboxIndex = 0;
  let currentGalleryList = [];

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function formatDateDE(iso) {
    if (!iso || !iso.includes('-')) return '—';
    const [y, m, d] = iso.split('-');
    return `${d}.${m}.${y}`;
  }

  function isSalonOpenNow(site) {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday
    if (day === 0) return false;
    const hour = now.getHours();
    const openH = Number(site.openHour ?? 9);
    const closeH = day === 6 ? 17 : Number(site.closeHour ?? 19);
    return hour >= openH && hour < closeH;
  }

  function showToast(message, type = 'info') {
    let wrap = $('#toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toast-container';
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3600);
  }

  function safeImg(src) {
    return esc(src || global.TBN_FALLBACK_IMG);
  }

  function buildShellHTML() {
    return `
      <div id="offline-banner" class="offline-banner" role="alert">
        Sie sind aktuell offline. Es werden zwischengespeicherte Studio-Daten angezeigt.
      </div>

      <div class="announcement-bar" id="el-announcement"></div>

      <header class="site-header">
        <div class="container header-inner">
          <a href="#home" class="brand-logo">
            <span class="brand-name" id="el-brand-name"></span>
            <span class="brand-tag" id="el-brand-tag"></span>
          </a>

          <nav aria-label="Hauptnavigation">
            <ul class="nav-links" id="nav-links">
              <li><a href="#home">Startseite</a></li>
              <li><a href="#gallery">Galerie</a></li>
              <li><a href="#menu">Preise &amp; Menü</a></li>
              <li><a href="#booking">Termin buchen</a></li>
              <li><a href="#contact">Kontakt</a></li>
            </ul>
          </nav>

          <div class="header-actions">
            <button type="button" class="btn btn-outline btn-sm js-open-call">📞 Anrufen</button>
            <a href="#booking" class="btn btn-primary btn-sm btn-book-nav">Termin buchen</a>
            <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menü öffnen">☰</button>
          </div>
        </div>
      </header>

      <main>
        <!-- STARTSEITE -->
        <section id="home" class="hero">
          <div class="container hero-grid">
            <div class="hero-content">
              <span class="hero-eyebrow" id="el-hero-eyebrow"></span>
              <h1 class="hero-title" id="el-hero-title"></h1>
              <p class="hero-subtitle" id="el-hero-subtitle"></p>
              <div class="hero-cta">
                <a href="#booking" class="btn btn-primary">Termin vereinbaren</a>
                <a href="#menu" class="btn btn-outline">Preisliste ansehen</a>
                <button type="button" class="btn btn-outline js-open-call">📞 Jetzt anrufen</button>
              </div>
              <div class="hero-stats">
                <div class="stat-item">
                  <strong>100%</strong>
                  <span>Geprüfte Hygiene &amp; Sterilisation</span>
                </div>
                <div class="stat-item">
                  <strong>4.9 ★</strong>
                  <span>Top-Bewertungen in Rapperswil</span>
                </div>
                <div class="stat-item">
                  <strong>Premium</strong>
                  <span>Schonende Gel- &amp; Shellac-Marken</span>
                </div>
              </div>
            </div>

            <div class="hero-media">
              <div class="hero-img-wrap">
                <img id="el-hero-img" alt="The Beauty Nails Rapperswil Nail Art" />
              </div>
              <div class="hero-float-badge">
                <span class="status-dot" id="el-status-dot"></span>
                <div>
                  <strong id="el-status-text" style="display:block;font-size:0.9rem;">Jetzt geöffnet</strong>
                  <small id="el-status-phone" style="color:var(--text-muted);font-size:0.78rem;"></small>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ÜBER UNS -->
        <section class="section section-alt" id="about">
          <div class="container about-grid">
            <div class="about-media">
              <img id="el-about-img" alt="Studio Ambiente Rapperswil" />
            </div>
            <div>
              <span class="section-eyebrow">UNSERE PHILOSOPHIE</span>
              <h2 class="section-title" id="el-about-title"></h2>
              <p class="section-desc" id="el-about-text" style="margin-bottom:16px;"></p>
              <div class="about-highlights">
                <div class="highlight-pill">✦ Zertifizierte Nageldesignerinnen</div>
                <div class="highlight-pill">✦ Zentrale Lage in Rapperswil</div>
                <div class="highlight-pill">✦ Individuelle Farb- &amp; Formberatung</div>
                <div class="highlight-pill">✦ Entspannte Spa-Atmosphäre</div>
              </div>
            </div>
          </div>
        </section>

        <!-- GALERIE -->
        <section id="gallery" class="section">
          <div class="container">
            <div class="section-head">
              <span class="section-eyebrow">INSPIRATION</span>
              <h2 class="section-title">Unsere Nagel-Galerie</h2>
              <p class="section-desc">Entdecken Sie aktuelle Arbeiten aus unserem Studio in Rapperswil. Tippen Sie auf ein Foto zum Vergrössern.</p>
            </div>
            <div class="filter-tabs" id="gallery-filters"></div>
            <div class="gallery-grid" id="gallery-grid"></div>
          </div>
        </section>

        <!-- PREISE & MENÜ -->
        <section id="menu" class="section section-alt">
          <div class="container">
            <div class="section-head">
              <span class="section-eyebrow">BEHANDLUNGEN &amp; PREISE</span>
              <h2 class="section-title">Service-Menü</h2>
              <p class="section-desc">Preise in CHF inkl. MWST — Hand- &amp; Fusspflege, Nagelmodellage, Shellac &amp; Design. Auch ohne Voranmeldung willkommen.</p>
            </div>
            <div class="filter-tabs" id="menu-filters"></div>
            <div class="menu-grid" id="menu-grid"></div>
          </div>
        </section>

        <!-- TERMIN NACH DATUM -->
        <section id="booking" class="section">
          <div class="container">
            <div class="section-head">
              <span class="section-eyebrow">ONLINE-RESERVIERUNG</span>
              <h2 class="section-title">Termin nach Datum buchen</h2>
              <p class="section-desc">Wählen Sie Ihr Wunschdatum, sehen Sie sofort freie Uhrzeiten und reservieren Sie Ihren Termin in Sekunden.</p>
            </div>

            <div class="booking-shell">
              <form id="booking-form" novalidate>
                <div class="form-grid">
                  <div class="form-field">
                    <label for="bk-date">1. Datum wählen *</label>
                    <input type="date" id="bk-date" required />
                  </div>
                  <div class="form-field">
                    <label for="bk-service">2. Behandlung wählen *</label>
                    <select id="bk-service" required></select>
                  </div>
                  <div class="form-field full">
                    <label>3. Freie Uhrzeit für das gewählte Datum *</label>
                    <div class="time-slots-grid" id="bk-slots"></div>
                  </div>
                  <div class="form-field full">
                    <label for="bk-tech">4. Gewünschte Stylistin</label>
                    <select id="bk-tech"></select>
                  </div>
                  <div class="form-field">
                    <label for="bk-name">Vor- &amp; Nachname *</label>
                    <input type="text" id="bk-name" placeholder="z. B. Laura Meier" required />
                  </div>
                  <div class="form-field">
                    <label for="bk-phone">Telefonnummer *</label>
                    <input type="tel" id="bk-phone" placeholder="+41 79 000 00 00" required />
                  </div>
                  <div class="form-field full">
                    <label for="bk-email">E-Mail-Adresse</label>
                    <input type="email" id="bk-email" placeholder="ihre.email@beispiel.ch" />
                  </div>
                  <div class="form-field full">
                    <label for="bk-notes">Wünsche / Hinweise</label>
                    <textarea id="bk-notes" rows="2" placeholder="Nagelform, Farbe, Altmaterial entfernen..."></textarea>
                  </div>
                </div>

                <div style="margin-top:20px;display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
                  <button type="submit" class="btn btn-primary" id="bk-submit-btn">Termin verbindlich anfragen</button>
                  <button type="button" class="btn btn-outline js-open-call">Fragen? Jetzt anrufen</button>
                </div>
                <div id="bk-feedback" class="alert-box" role="status"></div>
              </form>

              <aside class="booking-summary-card">
                <div>
                  <span class="section-eyebrow">IHRE ÜBERSICHT</span>
                  <h3 style="font-family:var(--font-display);margin:4px 0 16px;font-size:1.5rem;font-weight:400;">Termindetails</h3>
                  <div class="summary-row"><span>Datum</span><strong id="sum-date">—</strong></div>
                  <div class="summary-row"><span>Uhrzeit</span><strong id="sum-time">Bitte wählen</strong></div>
                  <div class="summary-row"><span>Behandlung</span><strong id="sum-service">—</strong></div>
                  <div class="summary-row"><span>Stylistin</span><strong id="sum-tech">Nächste freie Stylistin</strong></div>
                  <div class="summary-row"><span>Gesamtpreis</span><strong id="sum-price" style="color:var(--accent);font-size:1.15rem;">CHF 0</strong></div>
                </div>
                <div style="font-size:0.84rem;color:var(--text-muted);line-height:1.55;">
                  <strong>Hinweis:</strong> Kostenlose Terminverschiebung bis 24 Stunden vor dem Termin. Bei kurzfristigen Wünschen rufen Sie uns gerne direkt an.
                </div>
              </aside>
            </div>
          </div>
        </section>

        <!-- KONTAKT -->
        <section id="contact" class="section section-alt">
          <div class="container">
            <div class="section-head">
              <span class="section-eyebrow">BESUCHEN SIE UNS</span>
              <h2 class="section-title">Kontakt &amp; Anfahrt</h2>
              <p class="section-desc">Wir freuen uns auf Ihren Besuch mitten in Rapperswil – nur wenige Gehminuten vom Bahnhof entfernt.</p>
            </div>

            <div class="contact-grid">
              <div class="contact-info-card">
                <h3 style="font-family:var(--font-display);margin-top:0;font-size:1.5rem;font-weight:400;">Studio-Informationen</h3>
                <div class="contact-item">
                  <div class="contact-icon">📍</div>
                  <div>
                    <strong>Adresse &amp; Standort</strong>
                    <div id="el-address" style="color:var(--text-muted);font-size:0.92rem;"></div>
                    <a id="el-maps-link" href="https://share.google/z8XyknT9qRrcsu4xT" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="margin-top:8px;">🗺️ Auf Google öffnen (The Beauty Nails)</a>
                  </div>
                </div>
                <div class="contact-item">
                  <div class="contact-icon">📞</div>
                  <div>
                    <strong>Telefon &amp; Mobile</strong>
                    <div id="el-phone" style="color:var(--text-muted);font-size:0.92rem;"></div>
                    <div id="el-phone-mobile" style="color:var(--text-muted);font-size:0.92rem;"></div>
                    <button type="button" class="btn btn-outline btn-sm js-open-call" style="margin-top:8px;">Anruf-Optionen öffnen</button>
                  </div>
                </div>
                <div class="contact-item">
                  <div class="contact-icon">✉️</div>
                  <div>
                    <strong>E-Mail</strong>
                    <div id="el-email" style="color:var(--text-muted);font-size:0.92rem;"></div>
                  </div>
                </div>
                <div class="contact-item">
                  <div class="contact-icon">📸</div>
                  <div>
                    <strong>Instagram</strong>
                    <div>
                      <a id="el-instagram" href="#" target="_blank" rel="noopener noreferrer" style="color:var(--accent);font-weight:700;font-size:0.92rem;"></a>
                    </div>
                  </div>
                </div>
                <div class="contact-item">
                  <div class="contact-icon">🕒</div>
                  <div style="width:100%;">
                    <strong>Öffnungszeiten</strong>
                    <ul class="hours-list" id="el-hours"></ul>
                  </div>
                </div>
              </div>

              <div class="contact-form-card">
                <h3 style="font-family:var(--font-display);margin-top:0;font-size:1.5rem;font-weight:400;">Nachricht senden</h3>
                <form id="contact-form" novalidate>
                  <div class="form-grid">
                    <div class="form-field">
                      <label for="ct-name">Ihr Name *</label>
                      <input type="text" id="ct-name" placeholder="Vor- &amp; Nachname" required />
                    </div>
                    <div class="form-field">
                      <label for="ct-phone">Telefon</label>
                      <input type="tel" id="ct-phone" placeholder="+41 79 000 00 00" />
                    </div>
                    <div class="form-field full">
                      <label for="ct-email">E-Mail-Adresse *</label>
                      <input type="email" id="ct-email" placeholder="ihre.email@beispiel.ch" required />
                    </div>
                    <div class="form-field full">
                      <label for="ct-subject">Betreff</label>
                      <input type="text" id="ct-subject" placeholder="Gutschein, Hochzeits-Nägel, Anfrage..." />
                    </div>
                    <div class="form-field full">
                      <label for="ct-message">Nachricht *</label>
                      <textarea id="ct-message" rows="4" placeholder="Wie können wir Ihnen weiterhelfen?" required></textarea>
                    </div>
                  </div>
                  <button type="submit" class="btn btn-primary" style="margin-top:16px;">Nachricht absenden</button>
                  <div id="ct-feedback" class="alert-box" role="status"></div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <div class="container footer-inner">
          <div>
            <strong id="el-footer-brand"></strong> &middot; Rapperswilerstrasse 5, 8630 Rüti
          </div>
          <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;">
            <a id="el-footer-maps" href="https://share.google/z8XyknT9qRrcsu4xT" target="_blank" rel="noopener noreferrer">Google Standort</a>
            <a id="el-footer-ig" href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="admin.html">Team-Login</a>
            <button type="button" class="btn btn-outline btn-sm js-open-call">📞 Anrufen</button>
          </div>
        </div>
      </footer>

      <!-- SCHWEBENDER JS-ANRUF-BUTTON -->
      <button type="button" class="floating-call-btn js-open-call" aria-label="Jetzt anrufen">
        <span>📞</span>
        <span>Anrufen</span>
      </button>

      <!-- JAVASCRIPT CALL US MODAL (DEUTSCH) -->
      <div class="modal-backdrop" id="call-modal" role="dialog" aria-modal="true" aria-labelledby="call-modal-title">
        <div class="modal-box">
          <button type="button" class="modal-close" id="call-modal-close" aria-label="Schliessen">×</button>
          <span class="section-eyebrow">DIREKTER KONTAKT</span>
          <h3 id="call-modal-title" style="font-family:var(--font-display);font-size:1.75rem;margin:4px 0 8px;font-weight:400;">Studio anrufen</h3>
          <p style="color:var(--text-muted);margin:0 0 18px;font-size:0.92rem;">
            Sprechen Sie direkt mit unserem Team in Rapperswil für spontane Termine oder persönliche Beratung.
          </p>

          <div style="background:var(--bg-alt);border:1px solid var(--border);border-radius:var(--radius-md);padding:18px;margin-bottom:20px;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="status-dot" id="call-status-dot"></span>
              <strong id="call-status-label" style="font-size:0.9rem;"></strong>
            </div>
            <div id="call-phone-display" style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:6px;"></div>
            <div id="call-mobile-display" style="font-size:1.05rem;font-weight:700;color:var(--accent);margin-bottom:14px;"></div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <a id="call-tel-link" href="#" class="btn btn-primary" style="flex:1;">📞 Festnetz anrufen</a>
              <a id="call-mobile-link" href="#" class="btn btn-outline" style="flex:1;">📱 Mobile anrufen</a>
              <button type="button" id="call-copy-btn" class="btn btn-outline" style="width:100%;">📋 Nummer kopieren</button>
            </div>
          </div>

          <div style="border-top:1px solid var(--border);padding-top:18px;">
            <h4 style="margin:0 0 10px;font-size:1rem;">Oder kostenlosen Rückruf anfordern</h4>
            <form id="callback-form" novalidate>
              <div class="form-grid">
                <div class="form-field">
                  <label for="cb-name">Ihr Name *</label>
                  <input type="text" id="cb-name" placeholder="Vor- &amp; Nachname" required />
                </div>
                <div class="form-field">
                  <label for="cb-phone">Ihre Telefonnummer *</label>
                  <input type="tel" id="cb-phone" placeholder="+41 79 000 00 00" required />
                </div>
                <div class="form-field full">
                  <label for="cb-time">Wunschzeit für Rückruf</label>
                  <select id="cb-time">
                    <option>So bald wie möglich</option>
                    <option>Heute Vormittag</option>
                    <option>Heute Nachmittag</option>
                    <option>Morgen</option>
                  </select>
                </div>
                <div class="form-field full">
                  <label for="cb-note">Kurzer Hinweis</label>
                  <input type="text" id="cb-note" placeholder="z. B. Gel-Auffüllen für 2 Personen" />
                </div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;margin-top:14px;">Rückruf anfordern</button>
              <div id="cb-feedback" class="alert-box" role="status"></div>
            </form>
          </div>
        </div>
      </div>

      <!-- GALERIE LIGHTBOX -->
      <div class="modal-backdrop" id="lightbox-modal" role="dialog" aria-modal="true" aria-label="Bildvorschau">
        <div class="modal-box lightbox-box">
          <button type="button" class="modal-close" id="lightbox-close" aria-label="Schliessen">×</button>
          <img id="lightbox-img" class="lightbox-img" alt="Nail Art Vorschau" />
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;flex-wrap:wrap;">
            <div>
              <strong id="lightbox-title" style="font-family:var(--font-display);font-size:1.25rem;display:block;font-weight:400;"></strong>
              <span id="lightbox-caption" style="color:var(--text-muted);font-size:0.9rem;"></span>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-outline btn-sm" id="lightbox-prev">← Zurück</button>
              <button type="button" class="btn btn-outline btn-sm" id="lightbox-next">Weiter →</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSiteContent() {
    const { site } = appData;
    const openNow = isSalonOpenNow(site);

    document.title = `${site.brandName} — ${site.tagline}`;
    $('#el-announcement').textContent = site.announcement || '';
    $('#el-announcement').style.display = site.announcement ? 'block' : 'none';
    $('#el-brand-name').textContent = site.brandName;
    $('#el-brand-tag').textContent = site.tagline;
    $('#el-hero-eyebrow').textContent = site.heroEyebrow;
    $('#el-hero-title').textContent = site.heroTitle;
    $('#el-hero-subtitle').textContent = site.heroSubtitle;

    const heroImg = $('#el-hero-img');
    heroImg.src = site.heroImage || global.TBN_FALLBACK_IMG;
    heroImg.onerror = () => { heroImg.src = global.TBN_FALLBACK_IMG; };

    const aboutImg = $('#el-about-img');
    aboutImg.src = site.aboutImage || global.TBN_FALLBACK_IMG;
    aboutImg.onerror = () => { aboutImg.src = global.TBN_FALLBACK_IMG; };

    $('#el-about-title').textContent = site.aboutTitle;
    $('#el-about-text').textContent = site.aboutText;

    $('#el-status-dot').className = `status-dot ${openNow ? '' : 'closed'}`;
    $('#el-status-text').textContent = openNow ? 'Jetzt geöffnet — Auch ohne Voranmeldung' : 'Aktuell geschlossen — Online buchbar';
    $('#el-status-phone').textContent = site.phoneMobileDisplay
      ? `${site.phoneDisplay} · ${site.phoneMobileDisplay}`
      : site.phoneDisplay;

    $('#el-address').textContent = site.address;
    const mapsUrl = site.googleMapsUrl || 'https://share.google/z8XyknT9qRrcsu4xT';
    const mapsLink = $('#el-maps-link');
    if (mapsLink) mapsLink.href = mapsUrl;
    const footerMaps = $('#el-footer-maps');
    if (footerMaps) footerMaps.href = mapsUrl;
    $('#el-phone').textContent = `Festnetz: ${site.phoneDisplay}`;
    const mobEl = $('#el-phone-mobile');
    if (mobEl) mobEl.textContent = site.phoneMobileDisplay ? `Mobile: ${site.phoneMobileDisplay}` : '';
    $('#el-email').textContent = site.email;
    $('#el-footer-brand').textContent = site.brandName;

    const igLink = $('#el-instagram');
    igLink.textContent = site.instagramHandle || '@thebeautynails_rapperswil';
    igLink.href = site.instagramUrl || 'https://www.instagram.com/thebeautynails_rapperswil/';
    $('#el-footer-ig').href = igLink.href;

    $('#el-hours').innerHTML = (site.hours || [])
      .map((h) => `<li><span>${esc(h.day)}</span><strong>${esc(h.time)}</strong></li>`)
      .join('');

    $('#call-status-dot').className = `status-dot ${openNow ? '' : 'closed'}`;
    $('#call-status-label').textContent = openNow
      ? 'Unser Studio ist jetzt geöffnet — Auch ohne Voranmeldung'
      : 'Aktuell geschlossen — Fordern Sie einen Rückruf an';
    $('#call-phone-display').textContent = site.phoneDisplay;
    $('#call-tel-link').href = `tel:${site.phoneRaw}`;
    const mobDisp = $('#call-mobile-display');
    const mobLink = $('#call-mobile-link');
    if (mobDisp && mobLink) {
      if (site.phoneMobileDisplay) {
        mobDisp.textContent = `Mobile: ${site.phoneMobileDisplay}`;
        mobLink.href = `tel:${site.phoneMobileRaw || site.phoneMobileDisplay}`;
        mobLink.style.display = 'inline-flex';
      } else {
        mobDisp.textContent = '';
        mobLink.style.display = 'none';
      }
    }
  }

  function renderGallery() {
    const cats = ['Alle', ...new Set(appData.gallery.map((g) => g.category))];
    if (!cats.includes(activeGalleryCat)) activeGalleryCat = 'Alle';

    $('#gallery-filters').innerHTML = cats
      .map((c) => `<button type="button" class="filter-tab ${c === activeGalleryCat ? 'active' : ''}" data-gcat="${esc(c)}">${esc(c)}</button>`)
      .join('');

    currentGalleryList =
      activeGalleryCat === 'Alle'
        ? appData.gallery
        : appData.gallery.filter((g) => g.category === activeGalleryCat);

    const grid = $('#gallery-grid');
    if (!currentGalleryList.length) {
      grid.innerHTML = `<div class="empty-state">Noch keine Fotos in dieser Kategorie vorhanden.</div>`;
      return;
    }

    grid.innerHTML = currentGalleryList
      .map(
        (item, idx) => `
        <article class="gallery-card" data-gidx="${idx}" tabindex="0" role="button" aria-label="${esc(item.title)} ansehen">
          <img src="${safeImg(item.image)}" alt="${esc(item.title)}" loading="lazy" onerror="this.src=window.TBN_FALLBACK_IMG" />
          <div class="gallery-overlay">
            <small>${esc(item.category)}</small>
            <strong>${esc(item.title)}</strong>
          </div>
        </article>`
      )
      .join('');
  }

  function renderMenu() {
    const cats = ['Alle', ...new Set(appData.menu.map((m) => m.category))];
    if (!cats.includes(activeMenuCat)) activeMenuCat = 'Alle';

    $('#menu-filters').innerHTML = cats
      .map((c) => `<button type="button" class="filter-tab ${c === activeMenuCat ? 'active' : ''}" data-mcat="${esc(c)}">${esc(c)}</button>`)
      .join('');

    const list =
      activeMenuCat === 'Alle'
        ? appData.menu
        : appData.menu.filter((m) => m.category === activeMenuCat);

    const grid = $('#menu-grid');
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">Keine Behandlungen in dieser Kategorie.</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (srv) => `
        <article class="menu-card">
          <div class="menu-thumb">
            <img src="${safeImg(srv.image)}" alt="${esc(srv.name)}" loading="lazy" onerror="this.src=window.TBN_FALLBACK_IMG" />
          </div>
          <div>
            <div class="menu-card-top">
              <h3 class="menu-card-title">${esc(srv.name)}</h3>
              <span class="menu-card-price">${global.NailStore.formatMoney(srv.price, srv.pricePrefix)}</span>
            </div>
            <div class="menu-card-meta">${esc(srv.category)} &middot; ${esc(srv.duration)}</div>
            <p class="menu-card-desc">${esc(srv.description)}</p>
            <button type="button" class="btn btn-outline btn-sm js-book-srv" data-srvid="${esc(srv.id)}">Behandlung buchen</button>
          </div>
        </article>`
      )
      .join('');
  }

  function renderBookingSelectors() {
    const dateInput = $('#bk-date');
    const minDate = todayISO();
    dateInput.min = minDate;
    if (!dateInput.value || dateInput.value < minDate) {
      dateInput.value = minDate;
    }

    const srvSelect = $('#bk-service');
    const prevVal = srvSelect.value;
    srvSelect.innerHTML = appData.menu
      .map((s) => `<option value="${esc(s.id)}">${esc(s.name)} — ${global.NailStore.formatMoney(s.price, s.pricePrefix)} (${esc(s.duration)})</option>`)
      .join('');
    if (prevVal && appData.menu.some((s) => s.id === prevVal)) srvSelect.value = prevVal;

    $('#bk-tech').innerHTML = (appData.technicians || ['Nächste freie Stylistin'])
      .map((t) => `<option value="${esc(t)}">${esc(t)}</option>`)
      .join('');

    renderTimeSlots();
    updateBookingSummary();
  }

  function renderTimeSlots() {
    const chosenDate = $('#bk-date').value || todayISO();
    const takenTimes = new Set(
      appData.bookings
        .filter((b) => b.date === chosenDate && b.status !== 'Storniert')
        .map((b) => b.time)
    );

    const slots = appData.timeSlots || [];
    if (takenTimes.has(selectedSlot)) selectedSlot = '';

    $('#bk-slots').innerHTML = slots
      .map((slot) => {
        const isTaken = takenTimes.has(slot);
        const isSel = selectedSlot === slot;
        return `<button type="button" class="slot-btn ${isSel ? 'selected' : ''}" data-slot="${esc(slot)}" ${isTaken ? 'disabled title="Bereits ausgebucht"' : ''}>
          ${esc(slot)} Uhr${isTaken ? ' (Belegt)' : ''}
        </button>`;
      })
      .join('');
  }

  function updateBookingSummary() {
    const chosenDate = $('#bk-date').value;
    const srv = appData.menu.find((s) => s.id === $('#bk-service').value);
    $('#sum-date').textContent = formatDateDE(chosenDate);
    $('#sum-time').textContent = selectedSlot ? `${selectedSlot} Uhr` : 'Bitte wählen';
    $('#sum-service').textContent = srv ? srv.name : '—';
    $('#sum-tech').textContent = $('#bk-tech').value || 'Nächste freie Stylistin';
    $('#sum-price').textContent = srv ? global.NailStore.formatMoney(srv.price, srv.pricePrefix) : 'CHF 0.00';
  }

  function openLightbox(idx) {
    if (!currentGalleryList.length) return;
    lightboxIndex = (idx + currentGalleryList.length) % currentGalleryList.length;
    const item = currentGalleryList[lightboxIndex];
    $('#lightbox-img').src = item.image || global.TBN_FALLBACK_IMG;
    $('#lightbox-title').textContent = item.title;
    $('#lightbox-caption').textContent = `${item.category} — ${item.caption || ''}`;
    $('#lightbox-modal').classList.add('open');
  }

  function bindEvents() {
    $('#mobile-menu-btn').addEventListener('click', () => $('#nav-links').classList.toggle('open'));
    $$('#nav-links a').forEach((a) => a.addEventListener('click', () => $('#nav-links').classList.remove('open')));

    $('#gallery-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gcat]');
      if (!btn) return;
      activeGalleryCat = btn.dataset.gcat;
      renderGallery();
    });

    $('#gallery-grid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-gidx]');
      if (card) openLightbox(Number(card.dataset.gidx));
    });

    $('#lightbox-close').addEventListener('click', () => $('#lightbox-modal').classList.remove('open'));
    $('#lightbox-prev').addEventListener('click', () => openLightbox(lightboxIndex - 1));
    $('#lightbox-next').addEventListener('click', () => openLightbox(lightboxIndex + 1));
    $('#lightbox-modal').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox-modal') $('#lightbox-modal').classList.remove('open');
    });

    $('#menu-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mcat]');
      if (!btn) return;
      activeMenuCat = btn.dataset.mcat;
      renderMenu();
    });

    $('#menu-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('.js-book-srv');
      if (!btn) return;
      $('#bk-service').value = btn.dataset.srvid;
      updateBookingSummary();
      $('#booking').scrollIntoView({ behavior: 'smooth' });
      showToast('Behandlung ausgewählt! Bitte Datum & Uhrzeit wählen.', 'success');
    });

    $('#bk-date').addEventListener('change', () => {
      selectedSlot = '';
      renderTimeSlots();
      updateBookingSummary();
    });
    $('#bk-service').addEventListener('change', updateBookingSummary);
    $('#bk-tech').addEventListener('change', updateBookingSummary);

    $('#bk-slots').addEventListener('click', (e) => {
      const btn = e.target.closest('.slot-btn');
      if (!btn || btn.disabled) return;
      selectedSlot = btn.dataset.slot;
      renderTimeSlots();
      updateBookingSummary();
    });

    $('#booking-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = $('#bk-feedback');
      const date = $('#bk-date').value;
      const srv = appData.menu.find((s) => s.id === $('#bk-service').value);
      const name = $('#bk-name').value.trim();
      const phone = $('#bk-phone').value.trim();
      const email = $('#bk-email').value.trim();
      const notes = $('#bk-notes').value.trim();
      const tech = $('#bk-tech').value;

      if (!date || date < todayISO()) {
        fb.className = 'alert-box error show';
        fb.textContent = 'Bitte wählen Sie heute oder ein zukünftiges Datum.';
        return;
      }
      if (!selectedSlot) {
        fb.className = 'alert-box error show';
        fb.textContent = 'Bitte wählen Sie eine verfügbare Uhrzeit aus.';
        return;
      }
      if (!name || !phone) {
        fb.className = 'alert-box error show';
        fb.textContent = 'Bitte geben Sie Ihren Namen und Ihre Telefonnummer ein.';
        return;
      }

      const submitBtn = $('#bk-submit-btn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Wird reserviert...';

      try {
        const record = await global.NailStore.addBooking({
          date,
          time: selectedSlot,
          serviceId: srv ? srv.id : '',
          serviceName: srv ? srv.name : 'Behandlung',
          price: srv ? srv.price : 0,
          technician: tech,
          customerName: name,
          customerPhone: phone,
          customerEmail: email,
          notes
        });
        appData = await global.NailStore.load();
        selectedSlot = '';
        renderTimeSlots();
        updateBookingSummary();
        $('#bk-name').value = '';
        $('#bk-phone').value = '';
        $('#bk-email').value = '';
        $('#bk-notes').value = '';

        fb.className = 'alert-box success show';
        fb.innerHTML = `<strong>Termin bestätigt (${esc(record.id)})!</strong> Wir freuen uns auf Sie am <strong>${esc(formatDateDE(record.date))}</strong> um <strong>${esc(record.time)} Uhr</strong> (${esc(record.serviceName)}).`;
        showToast(`Termin ${record.id} erfolgreich reserviert!`, 'success');
      } catch (err) {
        fb.className = 'alert-box error show';
        fb.textContent = err.message || 'Reservierung fehlgeschlagen.';
        showToast(err.message || 'Fehler bei der Buchung', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Termin verbindlich anfragen';
      }
    });

    $('#contact-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = $('#ct-feedback');
      const name = $('#ct-name').value.trim();
      const email = $('#ct-email').value.trim();
      const phone = $('#ct-phone').value.trim();
      const subject = $('#ct-subject').value.trim() || 'Allgemeine Anfrage';
      const message = $('#ct-message').value.trim();

      if (!name || !email || !message) {
        fb.className = 'alert-box error show';
        fb.textContent = 'Bitte füllen Sie Name, E-Mail und Nachricht aus.';
        return;
      }

      await global.NailStore.addMessage({ name, email, phone, subject, message });
      e.target.reset();
      fb.className = 'alert-box success show';
      fb.textContent = 'Vielen Dank! Ihre Nachricht wurde erfolgreich an unser Team gesendet.';
      showToast('Nachricht gesendet!', 'success');
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('.js-open-call')) $('#call-modal').classList.add('open');
    });
    $('#call-modal-close').addEventListener('click', () => $('#call-modal').classList.remove('open'));
    $('#call-modal').addEventListener('click', (e) => {
      if (e.target.id === 'call-modal') $('#call-modal').classList.remove('open');
    });

    $('#call-copy-btn').addEventListener('click', async () => {
      const phone = appData.site.phoneDisplay;
      try {
        await navigator.clipboard.writeText(phone);
        showToast(`Nummer ${phone} kopiert!`, 'success');
      } catch {
        showToast(`Telefon: ${phone}`, 'info');
      }
    });

    $('#callback-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fb = $('#cb-feedback');
      const name = $('#cb-name').value.trim();
      const phone = $('#cb-phone').value.trim();
      const preferredTime = $('#cb-time').value;
      const note = $('#cb-note').value.trim();

      if (!name || !phone) {
        fb.className = 'alert-box error show';
        fb.textContent = 'Bitte geben Sie Ihren Namen und Ihre Telefonnummer ein.';
        return;
      }

      await global.NailStore.addCallback({ name, phone, preferredTime, note });
      e.target.reset();
      fb.className = 'alert-box success show';
      fb.textContent = `Rückruf angefordert! Wir melden uns unter ${phone} (${preferredTime}).`;
      showToast('Rückrufwunsch übermittelt!', 'success');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        $('#call-modal').classList.remove('open');
        $('#lightbox-modal').classList.remove('open');
      } else if ($('#lightbox-modal').classList.contains('open')) {
        if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
        if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
      }
    });

    const updateOnline = () => $('#offline-banner').classList.toggle('show', !navigator.onLine);
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    updateOnline();
  }

  async function refreshAll() {
    appData = await global.NailStore.load();
    renderSiteContent();
    renderGallery();
    renderMenu();
    renderBookingSelectors();
  }

  async function init() {
    $('#app-root').innerHTML = buildShellHTML();
    bindEvents();
    await refreshAll();
    global.NailStore.subscribe(async () => {
      await refreshAll();
      showToast('Änderungen live aktualisiert!', 'info');
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
