const DEFAULT_IMAGE = new URL('x20max_bg.jpg', import.meta.url).pathname;
const P = 'sensor.xiaomi_d109gl_8a3e_';
const DEFAULTS = {
  vacuum: 'vacuum.xiaomi_d109gl_8a3e_robot_cleaner',
  charging: P + 'charging_state', battery: P + 'battery_level',
  filter: P + 'filter_life_level', brush: P + 'brush_life_level',
  side_brush: P + 'brush_life_level_2', dust_bag: P + 'dust_bag_life_level',
};
const LABELS = {
  image: 'Obrázek pozadí', vacuum: 'Vysavač', charging: 'Stav nabíjení', battery: 'Baterie',
  filter: 'Filtr', brush: 'Hlavní kartáč', side_brush: 'Boční kartáč', dust_bag: 'Sáček',
};
const BUTTONS = [
  ['start', 'mdi:play', 'Spustit', 12], ['pause', 'mdi:pause', 'Pozastavit', 25],
  ['stop', 'mdi:stop', 'Zastavit', 75], ['return_to_base', 'mdi:home-import-outline', 'Do stanice', 88],
];

class XiaomiVacuumCard extends HTMLElement {
  static getConfigElement() { return document.createElement('xiaomi-x20max-card-editor'); }
  static getStubConfig() { return {}; }
  getCardSize() { return 4; }

  setConfig(config) {
    this.config = config;
    this.e = { ...DEFAULTS, ...(config.entities || {}) };
    this.shadowRoot || this.attachShadow({ mode: 'open' });
    this.build(config.image || DEFAULT_IMAGE);
    if (config.image) {
      const img = new Image();
      img.onerror = () => { if (this.config === config) this.build(DEFAULT_IMAGE); };
      img.src = config.image;
    }
    if (this._hass) this.hass = this._hass;
  }

  build(image) {
    const info = (key, icon, y, style = '') =>
      `<button class="row info" data-k="${key}" style="top:${y}%;${style}"><ha-icon icon="${icon}"></ha-icon><span data-v="${key}"></span></button>`;
    this.shadowRoot.innerHTML = `
    <style>
      ha-card { overflow: hidden; border-radius: 12px; }
      .wrap { position: relative; container-type: inline-size; aspect-ratio: 513 / 203; color: #fff; text-shadow: 2px 2px 4px #000; }
      img { width: 100%; height: 100%; object-fit: cover; display: block; }
      button { font: inherit; color: inherit; text-shadow: inherit; border: 0; padding: 0; margin: 0; background: none; cursor: pointer; white-space: nowrap; }
      .panel { position: absolute; top: 12%; height: 62%; background: rgba(0,0,0,.5); border-radius: 12px; }
      .left { left: 3.5%; width: 32.5%; }
      .right { left: 63%; width: 35%; }
      .line { position: absolute; top: 13%; height: 57%; width: max(2px, .8cqw); border-radius: 12px; background: rgb(0,200,255); }
      /* Linka svítí stále, od středu ke krajům se po ní rozlévá jen jas. */
      .line::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: #d6f7ff;
        box-shadow: 0 0 10px 2px rgb(0,200,255); opacity: 0; }
      .cleaning .line::after { animation: glow 2s ease-in-out infinite; }
      @keyframes glow { 0% { clip-path: inset(50% -12px); opacity: 0; } 20% { opacity: 1; }
        70% { clip-path: inset(-12px); opacity: 1; } 100% { clip-path: inset(-12px); opacity: 0; } }
      @media (prefers-reduced-motion: reduce) { .cleaning .line::after { animation: none; } }
      .row { position: absolute; display: flex; align-items: center; transform: translateY(-50%); line-height: 1.2; }
      .info { left: 8.8%; gap: 2.7cqw; font-weight: bold; font-size: 2.75cqw; }
      .info ha-icon { display: flex; --mdc-icon-size: 4.6cqw; }
      .part { right: 7.8%; font-size: 3.1cqw; }
      .status { position: absolute; top: 31%; left: 50%; transform: translate(-50%, -50%); min-width: 13.5cqw; height: 7.4cqw; padding: 0 1.5cqw;
        background: rgba(0,0,0,.6); border: 1px solid #fff3; border-radius: 10px; font-size: 2.55cqw; font-weight: bold; text-transform: uppercase; }
      .act { position: absolute; top: 84%; transform: translate(-50%, -50%); width: 11cqw; height: 11cqw;
        display: grid; place-items: center; border-radius: 50%; background: rgba(0,0,0,.6); border: 1px solid #fff9; }
      .act ha-icon { display: flex; --mdc-icon-size: 5.4cqw; }
      button:focus-visible { outline: 2px solid #00c8ff; }
    </style>
    <ha-card><div class="wrap">
      <img alt="">
      <button class="status" data-k="vacuum" data-v="vacuum"></button>
      <div class="panel left"></div><div class="panel right"></div>
      <div class="line" style="left:4.7%"></div><div class="line" style="right:4.7%"></div>
      ${info('charging', 'mdi:lightning-bolt', 25)}${info('battery', 'mdi:battery', 40)}${info('fan', 'mdi:fan', 55, 'font-size:3.5cqw;font-weight:normal;text-transform:capitalize')}
      ${['filter', 'brush', 'side_brush', 'dust_bag'].map((k, i) =>
        `<button class="row part" data-k="${k}" style="top:${[23.5, 34.5, 46, 57.5][i]}%">${LABELS[k]}:&nbsp;<span data-v="${k}"></span></button>`).join('')}
      ${BUTTONS.map(([s, i, t, x]) => `<button class="act" data-s="${s}" style="left:${x}%" title="${t}" aria-label="${t}"><ha-icon icon="${i}"></ha-icon></button>`).join('')}
    </div></ha-card>`;
    this.shadowRoot.querySelector('img').src = image;
    this.shadowRoot.querySelectorAll('[data-s]').forEach(b => b.onclick = () =>
      this._hass.callService('vacuum', b.dataset.s, { entity_id: this.e.vacuum }));
    this.shadowRoot.querySelectorAll('[data-k]').forEach(b => b.onclick = () =>
      this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true,
        detail: { entityId: this.e[b.dataset.k === 'fan' ? 'vacuum' : b.dataset.k] } })));
  }

  set hass(hass) {
    this._hass = hass;
    this.shadowRoot.querySelectorAll('[data-v]').forEach(el => {
      const k = el.dataset.v;
      const s = hass.states[this.e[k === 'fan' ? 'vacuum' : k]];
      let v = '–';
      if (s) v = k !== 'fan' ? hass.formatEntityState(s)
        : s.attributes.fan_speed ? hass.formatEntityAttributeValue(s, 'fan_speed') : '–';
      el.textContent = v;
    });
    const state = k => hass.states[this.e[k]]?.state;
    this.shadowRoot.querySelector('.wrap').classList.toggle('cleaning', state('vacuum') === 'cleaning');

    // Ikona baterie podle nabití (po 10 %) a podle toho, zda se nabíjí.
    const icon = this.shadowRoot.querySelector('[data-k="battery"] ha-icon');
    const level = parseFloat(state('battery'));
    const charging = String(state('charging')).toLowerCase() === 'charging';
    const step = Math.floor(level / 10) * 10;
    let name = 'mdi:battery-unknown';
    if (!isNaN(level)) {
      if (charging) name = `mdi:battery-charging-${step < 10 ? 'outline' : Math.min(step, 100)}`;
      else name = step >= 100 ? 'mdi:battery' : `mdi:battery-${step < 10 ? 'outline' : step}`;
    }
    icon.setAttribute('icon', name);
    icon.style.color = isNaN(level) ? '' : level <= 20 ? '#f44336' : level <= 50 ? '#ff9800' : '#4caf50';
  }
}

class XiaomiVacuumCardEditor extends HTMLElement {
  setConfig(config) { this.config = config; this.render(); }
  set hass(hass) { this._hass = hass; this.render(); }

  render() {
    if (!this._hass || !this.config) return;
    if (!this.form) {
      this.form = document.createElement('ha-form');
      this.form.computeLabel = s => LABELS[s.name];
      this.form.computeHelper = s => s.name === 'image'
        ? 'Prázdné pole = přibalený obrázek. Cesta pro vlastní obrázek, například /local/moje_pozadi.jpg (soubor v /config/www/).'
        : undefined;
      this.form.addEventListener('value-changed', ev => {
        const { image, ...entities } = ev.detail.value;
        const next = { ...this.config, entities };
        if (image) next.image = image; else delete next.image;
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: next }, bubbles: true, composed: true }));
      });
      this.appendChild(this.form);
    }
    this.form.hass = this._hass;
    this.form.schema = [{ name: 'image', selector: { text: {} } },
      ...Object.keys(DEFAULTS).map(name => ({ name, selector: { entity: {} } }))];
    this.form.data = { image: this.config.image || '', ...DEFAULTS, ...(this.config.entities || {}) };
  }
}

customElements.define('xiaomi-x20max-card', XiaomiVacuumCard);
customElements.define('xiaomi-x20max-card-editor', XiaomiVacuumCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'xiaomi-x20max-card', name: 'Xiaomi X20 Max', description: 'Přehled a ovládání robotického vysavače' });
