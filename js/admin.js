/* ==========================================================================
   THE BEAUTY NAILS RAPPERSWIL — ADMIN & MITARBEITER CONTROLLER (100% DEUTSCH)
   ========================================================================== */

(function (global) {
  'use strict';

  let session = null;
  let data = null;

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg, type = 'info') {
    const wrap = $('#toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  function isAdmin() {
    return session && session.role === 'admin';
  }

  function render403(featureName) {
    return `
      <div class="forbidden-box">
        <div style="font-size:2.8rem;">🔒</div>
        <h2>403 Zugriff verweigert — Nur für Admin</h2>
        <p>
          Ihre Rolle (<strong>Mitarbeiter</strong>) hat keine Berechtigung für <strong>${esc(featureName)}</strong>.
          Mitarbeiter dürfen ausschliesslich <strong>Bilder</strong> und <strong>Preise (CHF)</strong> ändern.
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" data-jump="tab-menu">Zu Menü &amp; Preisen</button>
          <button type="button" class="btn btn-outline" data-jump="tab-gallery">Zu den Galerie-Fotos</button>
        </div>
      </div>
    `;
  }

  function renderOverviewTab() {
    const container = $('#tab-overview');
    if (!isAdmin()) {
      container.innerHTML = render403('Termine, Rückrufe & Nachrichten');
      return;
    }

    const bookingsRows = data.bookings.length
      ? data.bookings
          .map(
            (b) => `
          <tr>
            <td><strong>${esc(b.id)}</strong><br><small class="muted">${esc(b.date)} &middot; ${esc(b.time)} Uhr</small></td>
            <td><strong>${esc(b.customerName)}</strong><br><small class="muted">${esc(b.customerPhone)}</small></td>
            <td>${esc(b.serviceName)}<br><small class="muted">${esc(b.technician)}</small></td>
            <td><strong>${global.NailStore.formatMoney(b.price)}</strong></td>
            <td><span class="status-pill ${esc(b.status)}">${esc(b.status)}</span></td>
            <td style="white-space:nowrap;">
              <select class="js-bk-status" data-id="${esc(b.id)}" style="padding:6px 10px;font-size:0.82rem;">
                ${['Ausstehend', 'Bestätigt', 'Abgeschlossen', 'Storniert']
                  .map((st) => `<option value="${st}" ${b.status === st ? 'selected' : ''}>${st}</option>`)
                  .join('')}
              </select>
              <button type="button" class="btn btn-danger-outline btn-sm js-bk-del" data-id="${esc(b.id)}">Löschen</button>
            </td>
          </tr>`
          )
          .join('')
      : `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:24px;">Noch keine Termine gebucht.</td></tr>`;

    const cbRows = data.callbacks.length
      ? data.callbacks
          .map(
            (c) => `
          <tr>
            <td><strong>${esc(c.name)}</strong><br><small class="muted">${esc(c.phone)}</small></td>
            <td>${esc(c.preferredTime)}</td>
            <td>${esc(c.note || '—')}</td>
            <td><span class="status-pill ${esc(c.status)}">${esc(c.status)}</span></td>
            <td>
              <button type="button" class="btn btn-outline btn-sm js-cb-done" data-id="${esc(c.id)}">Erledigt</button>
              <button type="button" class="btn btn-danger-outline btn-sm js-cb-del" data-id="${esc(c.id)}">Löschen</button>
            </td>
          </tr>`
          )
          .join('')
      : `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:20px;">Keine Rückrufwünsche vorhanden.</td></tr>`;

    const msgRows = data.messages.length
      ? data.messages
          .map(
            (m) => `
          <tr>
            <td><strong>${esc(m.name)}</strong><br><small class="muted">${esc(m.email)}</small></td>
            <td><strong>${esc(m.subject)}</strong><br><span class="muted">${esc(m.message)}</span></td>
            <td><button type="button" class="btn btn-danger-outline btn-sm js-msg-del" data-id="${esc(m.id)}">Löschen</button></td>
          </tr>`
          )
          .join('')
      : `<tr><td colspan="3" style="text-align:center;color:var(--muted);padding:20px;">Keine Kontaktnachrichten vorhanden.</td></tr>`;

    container.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><small>Termine gesamt</small><strong>${data.bookings.length}</strong></div>
        <div class="stat-card"><small>Rückrufwünsche</small><strong>${data.callbacks.length}</strong></div>
        <div class="stat-card"><small>Behandlungen</small><strong>${data.menu.length}</strong></div>
        <div class="stat-card"><small>Galerie-Fotos</small><strong>${data.gallery.length}</strong></div>
      </div>

      <div class="panel-card">
        <h3>📅 Online-Termine (nach Datum)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Termin / Datum</th><th>Kundin</th><th>Behandlung</th><th>Preis</th><th>Status</th><th>Aktion</th></tr></thead>
            <tbody>${bookingsRows}</tbody>
          </table>
        </div>
      </div>

      <div class="panel-card">
        <h3>📞 Rückrufwünsche (Anrufen-Widget)</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Name / Telefon</th><th>Wunschzeit</th><th>Notiz</th><th>Status</th><th>Aktion</th></tr></thead>
            <tbody>${cbRows}</tbody>
          </table>
        </div>
      </div>

      <div class="panel-card">
        <h3>✉️ Kontakt-Nachrichten</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Absender</th><th>Nachricht</th><th>Aktion</th></tr></thead>
            <tbody>${msgRows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderSiteTab() {
    const container = $('#tab-site');
    const s = data.site;
    const admin = isAdmin();
    const dis = admin ? '' : 'disabled';

    container.innerHTML = `
      <div class="panel-card">
        <h3>
          <span>🖼️ Titelbild &amp; Über-uns-Foto</span>
          <span class="pill">${admin ? 'Admin: Vollzugriff' : 'Mitarbeiter: Bild-Upload erlaubt'}</span>
        </h3>
        <div class="grid-2">
          <div class="item-card">
            <div class="item-img-box"><img id="prev-hero-img" src="${esc(s.heroImage)}" alt="Titelbild" /></div>
            <div class="item-body">
              <strong>Startseite Titelbild</strong>
              <input type="url" id="site-hero-url" value="${esc(s.heroImage)}" placeholder="Bild-URL einfügen..." />
              <div class="upload-row">
                <label class="upload-label">📤 Hochladen <input type="file" accept="image/*" id="site-hero-file" /></label>
                <button type="button" class="btn btn-primary btn-sm" id="save-hero-img-btn">Bild speichern</button>
              </div>
            </div>
          </div>

          <div class="item-card">
            <div class="item-img-box"><img id="prev-about-img" src="${esc(s.aboutImage)}" alt="Über uns" /></div>
            <div class="item-body">
              <strong>Studio-Foto (Über uns)</strong>
              <input type="url" id="site-about-url" value="${esc(s.aboutImage)}" placeholder="Bild-URL einfügen..." />
              <div class="upload-row">
                <label class="upload-label">📤 Hochladen <input type="file" accept="image/*" id="site-about-file" /></label>
                <button type="button" class="btn btn-primary btn-sm" id="save-about-img-btn">Bild speichern</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-card">
        <h3>
          <span>📝 Studio-Texte, Überschriften &amp; Kontaktdaten</span>
          ${admin ? '' : '<span class="lock-tag">🔒 Nur Admin — Schreibgeschützt</span>'}
        </h3>
        <form id="site-text-form">
          <div class="grid-2">
            <div class="field"><label>Studio-Name</label><input type="text" id="st-brand" value="${esc(s.brandName)}" ${dis} /></div>
            <div class="field"><label>Untertitel</label><input type="text" id="st-tagline" value="${esc(s.tagline)}" ${dis} /></div>
            <div class="field" style="grid-column:1/-1;"><label>Ankündigungsleiste oben</label><input type="text" id="st-announce" value="${esc(s.announcement)}" ${dis} /></div>
            <div class="field"><label>Hero-Dachzeile</label><input type="text" id="st-eyebrow" value="${esc(s.heroEyebrow)}" ${dis} /></div>
            <div class="field"><label>Hero-Haupttitel</label><input type="text" id="st-hero-title" value="${esc(s.heroTitle)}" ${dis} /></div>
            <div class="field" style="grid-column:1/-1;"><label>Hero-Beschreibung</label><textarea id="st-hero-sub" rows="2" ${dis}>${esc(s.heroSubtitle)}</textarea></div>
            <div class="field"><label>Über-uns Titel</label><input type="text" id="st-about-title" value="${esc(s.aboutTitle)}" ${dis} /></div>
            <div class="field"><label>Telefonnummer (Anzeige)</label><input type="text" id="st-phone-disp" value="${esc(s.phoneDisplay)}" ${dis} /></div>
            <div class="field"><label>Telefon-Link (z. B. +41555254666)</label><input type="text" id="st-phone-raw" value="${esc(s.phoneRaw)}" ${dis} /></div>
            <div class="field"><label>E-Mail-Adresse</label><input type="email" id="st-email" value="${esc(s.email)}" ${dis} /></div>
            <div class="field" style="grid-column:1/-1;"><label>Adresse</label><input type="text" id="st-address" value="${esc(s.address)}" ${dis} /></div>
            <div class="field" style="grid-column:1/-1;"><label>Über-uns Text</label><textarea id="st-about-text" rows="3" ${dis}>${esc(s.aboutText)}</textarea></div>
          </div>
          ${
            admin
              ? `<button type="submit" class="btn btn-primary" style="margin-top:10px;">💾 Alle Texte &amp; Infos speichern</button>`
              : `<button type="button" class="btn btn-outline" disabled style="margin-top:10px;">🔒 Nur Admin darf Texte ändern</button>`
          }
        </form>
      </div>
    `;
  }

  function renderMenuTab() {
    const container = $('#tab-menu');
    const admin = isAdmin();
    const disText = admin ? '' : 'disabled';

    const addFormHTML = admin
      ? `
      <div class="panel-card">
        <h3>➕ Neue Behandlung hinzufügen (Admin)</h3>
        <form id="add-menu-form">
          <div class="grid-2">
            <div class="field"><label>Name der Behandlung *</label><input type="text" id="nm-name" placeholder="z. B. Cat-Eye Gel Set" required /></div>
            <div class="field">
              <label>Kategorie *</label>
              <select id="nm-cat">
                ${data.menuCategories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
              </select>
            </div>
            <div class="field"><label>Preis (CHF) *</label><input type="number" step="0.5" min="0" id="nm-price" placeholder="75" required /></div>
            <div class="field"><label>Dauer</label><input type="text" id="nm-dur" placeholder="50 Min." value="50 Min." /></div>
            <div class="field" style="grid-column:1/-1;"><label>Beschreibung</label><input type="text" id="nm-desc" placeholder="Kurze Beschreibung..." /></div>
            <div class="field" style="grid-column:1/-1;">
              <label>Foto (Hochladen oder URL)</label>
              <div class="upload-row">
                <input type="url" id="nm-img" placeholder="https://..." style="flex:1;" />
                <label class="upload-label">📤 Foto wählen <input type="file" accept="image/*" id="nm-file" /></label>
              </div>
            </div>
          </div>
          <button type="submit" class="btn btn-primary" style="margin-top:8px;">+ Behandlung hinzufügen</button>
        </form>
      </div>`
      : '';

    const cardsHTML = data.menu
      .map(
        (srv) => `
      <article class="item-card" data-srvid="${esc(srv.id)}">
        <div class="item-img-box">
          <img src="${esc(srv.image || global.TBN_FALLBACK_IMG)}" alt="${esc(srv.name)}" class="js-srv-prev" />
        </div>
        <div class="item-body">
          <div class="field" style="margin:0;">
            <label>Behandlung ${admin ? '' : '<span class="lock-tag">🔒 Gesperrt</span>'}</label>
            <input type="text" class="js-srv-name" value="${esc(srv.name)}" ${disText} />
          </div>
          <div class="grid-2" style="gap:10px;">
            <div class="field" style="margin:0;">
              <label style="color:#86efac;">💰 Preis (CHF) ✏️</label>
              <input type="number" step="0.5" min="0" class="js-srv-price" value="${esc(srv.price)}" />
            </div>
            <div class="field" style="margin:0;">
              <label>Dauer</label>
              <input type="text" class="js-srv-dur" value="${esc(srv.duration)}" ${disText} />
            </div>
          </div>
          <div class="field" style="margin:0;">
            <label>Kategorie</label>
            <select class="js-srv-cat" ${disText}>
              ${data.menuCategories
                .map((c) => `<option value="${esc(c)}" ${c === srv.category ? 'selected' : ''}>${esc(c)}</option>`)
                .join('')}
            </select>
          </div>
          <div class="field" style="margin:0;">
            <label>Beschreibung</label>
            <textarea rows="2" class="js-srv-desc" ${disText}>${esc(srv.description)}</textarea>
          </div>
          <div class="field" style="margin:0;">
            <label style="color:#86efac;">🖼️ Bild-URL / Upload ✏️</label>
            <input type="url" class="js-srv-img" value="${esc(srv.image)}" />
          </div>
          <div class="upload-row" style="justify-content:space-between;flex-wrap:wrap;">
            <label class="upload-label">📤 Bild ändern <input type="file" accept="image/*" class="js-srv-file" /></label>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-primary btn-sm js-srv-save">💾 Speichern</button>
              ${admin ? `<button type="button" class="btn btn-danger-outline btn-sm js-srv-del">Löschen</button>` : ''}
            </div>
          </div>
        </div>
      </article>`
      )
      .join('');

    container.innerHTML = `
      ${addFormHTML}
      <div class="panel-card">
        <h3>
          <span>💅 Preisliste &amp; Menü (${data.menu.length} Einträge)</span>
          <span class="pill">${admin ? 'Admin: Vollzugriff' : 'Mitarbeiter: Nur Preis & Bild'}</span>
        </h3>
        <div class="grid-3">${cardsHTML}</div>
      </div>
    `;
  }

  function renderGalleryTab() {
    const container = $('#tab-gallery');
    const admin = isAdmin();
    const disText = admin ? '' : 'disabled';

    const addFormHTML = admin
      ? `
      <div class="panel-card">
        <h3>➕ Neues Galerie-Foto hinzufügen (Admin)</h3>
        <form id="add-gal-form">
          <div class="grid-2">
            <div class="field"><label>Titel *</label><input type="text" id="ng-title" placeholder="z. B. Pearl Chrome Almond" required /></div>
            <div class="field">
              <label>Kategorie</label>
              <select id="ng-cat">
                <option>Maniküre</option><option>Gel &amp; Acryl</option><option>Pediküre</option><option>Nail Art</option>
              </select>
            </div>
            <div class="field" style="grid-column:1/-1;"><label>Kurzbeschreibung</label><input type="text" id="ng-caption" placeholder="Kurze Beschreibung..." /></div>
            <div class="field" style="grid-column:1/-1;">
              <label>Foto hochladen oder URL einfügen *</label>
              <div class="upload-row">
                <input type="url" id="ng-img" placeholder="https://..." style="flex:1;" />
                <label class="upload-label">📤 Foto wählen <input type="file" accept="image/*" id="ng-file" /></label>
              </div>
            </div>
          </div>
          <button type="submit" class="btn btn-primary" style="margin-top:8px;">+ Zur Galerie hinzufügen</button>
        </form>
      </div>`
      : '';

    const cardsHTML = data.gallery
      .map(
        (g) => `
      <article class="item-card" data-galid="${esc(g.id)}">
        <div class="item-img-box">
          <img src="${esc(g.image || global.TBN_FALLBACK_IMG)}" alt="${esc(g.title)}" class="js-gal-prev" />
        </div>
        <div class="item-body">
          <div class="field" style="margin:0;">
            <label>Titel ${admin ? '' : '<span class="lock-tag">🔒 Gesperrt</span>'}</label>
            <input type="text" class="js-gal-title" value="${esc(g.title)}" ${disText} />
          </div>
          <div class="field" style="margin:0;">
            <label>Kategorie</label>
            <select class="js-gal-cat" ${disText}>
              ${['Maniküre', 'Gel & Acryl', 'Pediküre', 'Nail Art']
                .map((c) => `<option value="${c}" ${c === g.category ? 'selected' : ''}>${c}</option>`)
                .join('')}
            </select>
          </div>
          <div class="field" style="margin:0;">
            <label>Beschreibung</label>
            <input type="text" class="js-gal-caption" value="${esc(g.caption)}" ${disText} />
          </div>
          <div class="field" style="margin:0;">
            <label style="color:#86efac;">🖼️ Bild-URL / Upload ✏️</label>
            <input type="url" class="js-gal-img" value="${esc(g.image)}" />
          </div>
          <div class="upload-row" style="justify-content:space-between;flex-wrap:wrap;">
            <label class="upload-label">📤 Bild ersetzen <input type="file" accept="image/*" class="js-gal-file" /></label>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn btn-primary btn-sm js-gal-save">💾 Speichern</button>
              ${admin ? `<button type="button" class="btn btn-danger-outline btn-sm js-gal-del">Löschen</button>` : ''}
            </div>
          </div>
        </div>
      </article>`
      )
      .join('');

    container.innerHTML = `
      ${addFormHTML}
      <div class="panel-card">
        <h3>
          <span>🖼️ Galerie (${data.gallery.length} Fotos)</span>
          <span class="pill">${admin ? 'Admin: Vollzugriff' : 'Mitarbeiter: Nur Foto ersetzen'}</span>
        </h3>
        <div class="grid-3">${cardsHTML}</div>
      </div>
    `;
  }

  function renderAllTabs() {
    $('#sb-brand').textContent = data.site.brandName;
    renderOverviewTab();
    renderSiteTab();
    renderMenuTab();
    renderGalleryTab();
  }

  function switchTab(tabId) {
    $$('.nav-item').forEach((b) => b.classList.toggle('active', b.dataset.tab === tabId));
    $$('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === tabId));
    const titles = {
      'tab-overview': 'Termine & Postfach',
      'tab-site': 'Studio-Texte & Banner',
      'tab-menu': 'Menü & Preise (CHF)',
      'tab-gallery': 'Galerie-Fotos'
    };
    $('#page-title').textContent = titles[tabId] || 'Verwaltung';
  }

  async function enterPortal(sess) {
    session = sess;
    data = await global.NailStore.load();

    $('#login-view').style.display = 'none';
    $('#portal-view').style.display = 'grid';

    const badge = $('#role-badge');
    badge.textContent = isAdmin() ? '👑 ADMIN — VOLLZUGRIFF' : '👩‍🎨 MITARBEITER — BILDER & PREISE';
    badge.className = `role-badge ${session.role}`;
    $('#sb-user-name').textContent = session.name;
    $('#staff-notice').style.display = isAdmin() ? 'none' : 'block';
    $$('.admin-only').forEach((el) => { el.style.display = isAdmin() ? '' : 'none'; });

    renderAllTabs();
    switchTab(isAdmin() ? 'tab-overview' : 'tab-menu');
  }

  function bindPortalEvents() {
    $('#sidebar-nav').addEventListener('click', (e) => {
      const btn = e.target.closest('.nav-item');
      if (btn) switchTab(btn.dataset.tab);
    });

    document.addEventListener('click', (e) => {
      const jump = e.target.closest('[data-jump]');
      if (jump) switchTab(jump.dataset.jump);
    });

    $('#logout-btn').addEventListener('click', () => {
      global.NailStore.logout();
      session = null;
      $('#portal-view').style.display = 'none';
      $('#login-view').style.display = 'grid';
      toast('Erfolgreich abgemeldet.', 'info');
    });

    $('#reset-data-btn').addEventListener('click', async () => {
      try {
        global.NailStore.assertPermission(session.role, 'reset:data');
        if (!confirm('Alle Daten auf Standardwerte zurücksetzen?')) return;
        data = await global.NailStore.reset(session.role);
        renderAllTabs();
        toast('Standarddaten wiederhergestellt!', 'success');
      } catch (err) {
        toast(err.message, 'error');
      }
    });

    const main = $('.main-content');

    main.addEventListener('change', async (e) => {
      const target = e.target;

      if (target.classList.contains('js-bk-status')) {
        try {
          global.NailStore.assertPermission(session.role, 'manage:bookings');
          const bk = data.bookings.find((b) => b.id === target.dataset.id);
          if (bk) {
            bk.status = target.value;
            await global.NailStore.save(data, true);
            renderOverviewTab();
            toast(`Termin ${bk.id}: ${bk.status}`, 'success');
          }
        } catch (err) {
          toast(err.message, 'error');
        }
        return;
      }

      if (target.type !== 'file' || !target.files || !target.files[0]) return;
      try {
        toast('Bild wird optimiert...', 'info');
        const dataUrl = await global.NailStore.compressImageFile(target.files[0]);

        if (target.id === 'site-hero-file') {
          global.NailStore.assertPermission(session.role, 'edit:hero_image');
          $('#site-hero-url').value = dataUrl;
          $('#prev-hero-img').src = dataUrl;
          data.site.heroImage = dataUrl;
          await global.NailStore.save(data, true);
          toast('Titelbild gespeichert!', 'success');
        } else if (target.id === 'site-about-file') {
          global.NailStore.assertPermission(session.role, 'edit:about_image');
          $('#site-about-url').value = dataUrl;
          $('#prev-about-img').src = dataUrl;
          data.site.aboutImage = dataUrl;
          await global.NailStore.save(data, true);
          toast('Studio-Foto gespeichert!', 'success');
        } else if (target.id === 'nm-file') {
          global.NailStore.assertPermission(session.role, 'add:menu');
          $('#nm-img').value = dataUrl;
          toast('Foto bereit! Klicken Sie auf "+ Behandlung hinzufügen".', 'success');
        } else if (target.id === 'ng-file') {
          global.NailStore.assertPermission(session.role, 'add:gallery');
          $('#ng-img').value = dataUrl;
          toast('Foto bereit! Klicken Sie auf "+ Zur Galerie hinzufügen".', 'success');
        } else if (target.classList.contains('js-srv-file')) {
          global.NailStore.assertPermission(session.role, 'edit:menu_image');
          const card = target.closest('[data-srvid]');
          card.querySelector('.js-srv-img').value = dataUrl;
          card.querySelector('.js-srv-prev').src = dataUrl;
          const srv = data.menu.find((m) => m.id === card.dataset.srvid);
          if (srv) {
            srv.image = dataUrl;
            await global.NailStore.save(data, true);
            toast(`Foto für "${srv.name}" aktualisiert!`, 'success');
          }
        } else if (target.classList.contains('js-gal-file')) {
          global.NailStore.assertPermission(session.role, 'edit:gallery_image');
          const card = target.closest('[data-galid]');
          card.querySelector('.js-gal-img').value = dataUrl;
          card.querySelector('.js-gal-prev').src = dataUrl;
          const g = data.gallery.find((x) => x.id === card.dataset.galid);
          if (g) {
            g.image = dataUrl;
            await global.NailStore.save(data, true);
            toast(`Galerie-Foto "${g.title}" ersetzt!`, 'success');
          }
        }
      } catch (err) {
        toast(err.message || 'Upload fehlgeschlagen.', 'error');
      }
    });

    main.addEventListener('click', async (e) => {
      const t = e.target;

      if (t.id === 'save-hero-img-btn') {
        try {
          global.NailStore.assertPermission(session.role, 'edit:hero_image');
          const url = $('#site-hero-url').value.trim();
          if (!url) return toast('Bitte Bild-URL angeben.', 'error');
          data.site.heroImage = url;
          $('#prev-hero-img').src = url;
          await global.NailStore.save(data, true);
          toast('Titelbild gespeichert!', 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.id === 'save-about-img-btn') {
        try {
          global.NailStore.assertPermission(session.role, 'edit:about_image');
          const url = $('#site-about-url').value.trim();
          if (!url) return toast('Bitte Bild-URL angeben.', 'error');
          data.site.aboutImage = url;
          $('#prev-about-img').src = url;
          await global.NailStore.save(data, true);
          toast('Studio-Foto gespeichert!', 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.classList.contains('js-srv-save')) {
        try {
          const card = t.closest('[data-srvid]');
          const srv = data.menu.find((m) => m.id === card.dataset.srvid);
          if (!srv) return;
          const newPrice = Number(card.querySelector('.js-srv-price').value);
          const newImg = card.querySelector('.js-srv-img').value.trim();
          if (Number.isNaN(newPrice) || newPrice < 0) return toast('Ungültiger Preis.', 'error');

          global.NailStore.assertPermission(session.role, 'edit:menu_price');
          global.NailStore.assertPermission(session.role, 'edit:menu_image');
          srv.price = newPrice;
          if (newImg) {
            srv.image = newImg;
            card.querySelector('.js-srv-prev').src = newImg;
          }
          if (isAdmin()) {
            global.NailStore.assertPermission(session.role, 'edit:menu_text');
            srv.name = card.querySelector('.js-srv-name').value.trim() || srv.name;
            srv.duration = card.querySelector('.js-srv-dur').value.trim() || srv.duration;
            srv.category = card.querySelector('.js-srv-cat').value;
            srv.description = card.querySelector('.js-srv-desc').value.trim();
          }
          await global.NailStore.save(data, true);
          toast(`Gespeichert: ${srv.name} (${global.NailStore.formatMoney(srv.price)})`, 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.classList.contains('js-srv-del')) {
        try {
          global.NailStore.assertPermission(session.role, 'delete:menu');
          const card = t.closest('[data-srvid]');
          data.menu = data.menu.filter((m) => m.id !== card.dataset.srvid);
          await global.NailStore.save(data, true);
          renderMenuTab();
          toast('Behandlung gelöscht.', 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.classList.contains('js-gal-save')) {
        try {
          const card = t.closest('[data-galid]');
          const g = data.gallery.find((x) => x.id === card.dataset.galid);
          if (!g) return;
          global.NailStore.assertPermission(session.role, 'edit:gallery_image');
          const newImg = card.querySelector('.js-gal-img').value.trim();
          if (newImg) {
            g.image = newImg;
            card.querySelector('.js-gal-prev').src = newImg;
          }
          if (isAdmin()) {
            global.NailStore.assertPermission(session.role, 'edit:gallery_text');
            g.title = card.querySelector('.js-gal-title').value.trim() || g.title;
            g.category = card.querySelector('.js-gal-cat').value;
            g.caption = card.querySelector('.js-gal-caption').value.trim();
          }
          await global.NailStore.save(data, true);
          toast(`Galerie-Foto "${g.title}" gespeichert!`, 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.classList.contains('js-gal-del')) {
        try {
          global.NailStore.assertPermission(session.role, 'delete:gallery');
          const card = t.closest('[data-galid]');
          data.gallery = data.gallery.filter((x) => x.id !== card.dataset.galid);
          await global.NailStore.save(data, true);
          renderGalleryTab();
          toast('Foto gelöscht.', 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.classList.contains('js-bk-del')) {
        try {
          global.NailStore.assertPermission(session.role, 'manage:bookings');
          data.bookings = data.bookings.filter((b) => b.id !== t.dataset.id);
          await global.NailStore.save(data, true);
          renderOverviewTab();
          toast('Termin gelöscht.', 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.classList.contains('js-cb-done')) {
        try {
          global.NailStore.assertPermission(session.role, 'manage:callbacks');
          const cb = data.callbacks.find((c) => c.id === t.dataset.id);
          if (cb) cb.status = 'Angerufen';
          await global.NailStore.save(data, true);
          renderOverviewTab();
          toast('Als angerufen markiert.', 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.classList.contains('js-cb-del')) {
        try {
          global.NailStore.assertPermission(session.role, 'manage:callbacks');
          data.callbacks = data.callbacks.filter((c) => c.id !== t.dataset.id);
          await global.NailStore.save(data, true);
          renderOverviewTab();
          toast('Rückrufwunsch gelöscht.', 'success');
        } catch (err) { toast(err.message, 'error'); }
        return;
      }

      if (t.classList.contains('js-msg-del')) {
        try {
          global.NailStore.assertPermission(session.role, 'manage:messages');
          data.messages = data.messages.filter((m) => m.id !== t.dataset.id);
          await global.NailStore.save(data, true);
          renderOverviewTab();
          toast('Nachricht gelöscht.', 'success');
        } catch (err) { toast(err.message, 'error'); }
      }
    });

    main.addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target;

      if (form.id === 'site-text-form') {
        try {
          global.NailStore.assertPermission(session.role, 'edit:site_info');
          data.site.brandName = $('#st-brand').value.trim() || data.site.brandName;
          data.site.tagline = $('#st-tagline').value.trim();
          data.site.announcement = $('#st-announce').value.trim();
          data.site.heroEyebrow = $('#st-eyebrow').value.trim();
          data.site.heroTitle = $('#st-hero-title').value.trim();
          data.site.heroSubtitle = $('#st-hero-sub').value.trim();
          data.site.aboutTitle = $('#st-about-title').value.trim();
          data.site.aboutText = $('#st-about-text').value.trim();
          data.site.phoneDisplay = $('#st-phone-disp').value.trim();
          data.site.phoneRaw = $('#st-phone-raw').value.trim();
          data.site.email = $('#st-email').value.trim();
          data.site.address = $('#st-address').value.trim();
          await global.NailStore.save(data, true);
          $('#sb-brand').textContent = data.site.brandName;
          toast('Alle Studio-Texte gespeichert!', 'success');
        } catch (err) { toast(err.message, 'error'); }
      } else if (form.id === 'add-menu-form') {
        try {
          global.NailStore.assertPermission(session.role, 'add:menu');
          const name = $('#nm-name').value.trim();
          const price = Number($('#nm-price').value);
          if (!name || Number.isNaN(price)) return toast('Bitte Name & Preis angeben.', 'error');
          data.menu.unshift({
            id: 'srv-' + Date.now(),
            name,
            category: $('#nm-cat').value,
            price,
            duration: $('#nm-dur').value.trim() || '45 Min.',
            description: $('#nm-desc').value.trim(),
            image: $('#nm-img').value.trim() || global.TBN_FALLBACK_IMG,
            featured: false
          });
          await global.NailStore.save(data, true);
          renderMenuTab();
          toast(`"${name}" zum Menü hinzugefügt!`, 'success');
        } catch (err) { toast(err.message, 'error'); }
      } else if (form.id === 'add-gal-form') {
        try {
          global.NailStore.assertPermission(session.role, 'add:gallery');
          const title = $('#ng-title').value.trim();
          const image = $('#ng-img').value.trim();
          if (!title || !image) return toast('Bitte Titel und Bild angeben.', 'error');
          data.gallery.unshift({
            id: 'gal-' + Date.now(),
            title,
            category: $('#ng-cat').value,
            caption: $('#ng-caption').value.trim(),
            image
          });
          await global.NailStore.save(data, true);
          renderGalleryTab();
          toast(`"${title}" zur Galerie hinzugefügt!`, 'success');
        } catch (err) { toast(err.message, 'error'); }
      }
    });
  }

  function init() {
    const updateOnline = () => $('#offline-banner').classList.toggle('show', !navigator.onLine);
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    updateOnline();

    $('#login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = $('#login-error');
      errBox.className = 'alert error';
      try {
        const sess = global.NailStore.login($('#login-user').value, $('#login-pass').value);
        await enterPortal(sess);
        toast(`Willkommen, ${sess.name}!`, 'success');
      } catch (err) {
        errBox.textContent = err.message;
        errBox.className = 'alert error show';
      }
    });

    bindPortalEvents();

    global.NailStore.subscribe(async () => {
      if (!session) return;
      data = await global.NailStore.load();
      renderOverviewTab();
      toast('Neue Buchung oder Änderung eingegangen!', 'info');
    });

    const existing = global.NailStore.getSession();
    if (existing) enterPortal(existing);
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
