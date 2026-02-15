// Math4Sale Template Engine v3 (Redesign)
// Typography: Fraunces + IBM Plex Sans
// All emoji icons replaced with inline SVGs
// Scroll reveal via IntersectionObserver

const C = window.M4S_CONFIG || {};
const headline = C.headline || 'Why 8,000+ Schools Trust Math4Sale —<br><span>Get a Quote in Seconds!</span>';
const subtitle = C.subtitle || 'Best Price Guarantee';
const priceRange = C.priceRange || '';
const calcColor = C.calcColor || 'dark';
const calcModel = C.calcModel || 'TI-84 PLUS';
const calcScreenText = C.calcScreenText || '84+';
const currentSku = C.sku || '';

const skuLinks = [
  { href: 'index.html', label: 'All Models', sku: '' },
  { href: 'ti-83-plus-10-pack.html', label: 'TI-83 Plus', sku: 'ti83' },
  { href: 'ti-84-plus-10-pack.html', label: 'TI-84 Plus', sku: 'ti84' },
  { href: 'ti-84-plus-school-property-10-pack.html', label: 'TI-84 Plus SP', sku: 'ti84sp' },
  { href: 'ti-84-ce-10-pack.html', label: 'TI-84 CE', sku: 'ti84ce' },
  { href: 'ti-84-ce-school-property-10-pack.html', label: 'TI-84 CE SP', sku: 'ti84cesp' },
];

// ---- SVG ICON LIBRARY ----
// All icons: 24x24, stroke-based, 2px stroke, currentColor
const SVG = {
  // Trophy / award
  trophy: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,

  // Dollar / money
  dollar: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,

  // Truck / shipping
  truck: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,

  // Clipboard / PO
  clipboard: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`,

  // Building / institution / tax exempt
  building: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>`,

  // Refresh / returns
  refresh: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,

  // Shield / warranty
  shield: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,

  // Phone
  phone: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,

  // Check circle
  checkCircle: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,

  // Star
  star: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,

  // File / document / W-9
  file: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13h4"/><path d="M10 17h4"/><path d="M10 9h1"/></svg>`,

  // Package / box
  package: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,

  // Lightbulb / idea
  lightbulb: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`,

  // Flag / US
  flag: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,

  // School / graduation
  school: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5"/></svg>`,

  // Book / education
  book: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>`,

  // Microscope / science
  microscope: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>`,

  // Graduation cap
  graduationCap: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.1 2.7 3 6 3s6-1.9 6-3v-5"/></svg>`,

  // Rocket
  rocket: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,

  // Check (inline for lists)
  check: `<svg class="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,

  // Dollar circle (price match)
  dollarCircle: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="6" x2="12" y2="18"/><path d="M15.5 9.5c0-1.38-1.57-2.5-3.5-2.5S8.5 8.12 8.5 9.5 10.07 12 12 12s3.5 1.12 3.5 2.5-1.57 2.5-3.5 2.5-3.5-1.12-3.5-2.5"/></svg>`,

  // Tag / price tiers
  tag: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`,

  // Verified / test approved
  verified: `<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 L14.4 4.8 L18 4 L18.2 7.8 L21.4 9.6 L19.8 12 L21.4 14.4 L18.2 16.2 L18 20 L14.4 19.2 L12 22 L9.6 19.2 L6 20 L5.8 16.2 L2.6 14.4 L4.2 12 L2.6 9.6 L5.8 7.8 L6 4 L9.6 4.8 Z"/><path d="m9 12 2 2 4-4"/></svg>`,
};

function calcButtons() {
  const labels = ['y=','win','zoom','trace','graph','2nd','mode','del','\u2B06','clear',
    'alpha','x,t','stat','\u2B05','\u27A1','math','apps','prgm','vars','\u2B07',
    'sin','cos','tan','^','\u03C0','x\u00B2','log','ln','sto\u2192','on',
    '(',')',',','\u00F7','7','8','9','\u00D7','4','5',
    '6','-','1','2','3','+','0','.','\u207B','enter'];
  return labels.map(l => `<div class="calc-btn">${l}</div>`).join('');
}

function renderPage() {
  document.getElementById('app').innerHTML = `
  <!-- HEADER -->
  <header class="header">
    <div class="header-inner">
      <a href="index.html" class="logo">
        <span class="logo-math">Math</span><span class="logo-4">4</span><span class="logo-sale">Sale</span><span class="logo-dot">.</span><span class="logo-com">com</span>
      </a>
      <a href="#quote-form" class="header-cta">Get a Quote</a>
    </div>
  </header>

  <!-- SKU NAV -->
  <nav class="sku-nav">
    <div class="sku-nav-inner">
      <span class="sku-nav-label">Browse by model:</span>
      ${skuLinks.map(s => `<a href="${s.href}" class="${s.sku === currentSku ? 'active' : ''}">${s.label}</a>`).join('')}
    </div>
  </nav>

  <!-- HERO -->
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-text">
        <h1>${headline}</h1>
        <div class="hero-subtitle">${SVG.trophy}${subtitle}</div>
        ${priceRange ? `<p class="hero-price-range">${priceRange}</p>` : ''}
      </div>
      <div class="hero-visual">
        <div class="calculator-display ${calcColor === 'yellow' ? 'yellow-calc' : ''}">
          <div class="calc-brand">TEXAS INSTRUMENTS</div>
          <div class="calc-model">${calcModel}</div>
          <div class="calc-screen">${calcScreenText}</div>
          <div class="calc-buttons">${calcButtons()}</div>
        </div>
        <div class="hero-badge">#1 for Schools</div>
      </div>
    </div>
  </section>

  <!-- SOCIAL PROOF BAR (animated counters) -->
  <section class="social-proof">
    <div class="social-proof-inner">
      <div class="proof-item">
        <span class="proof-number"><span class="counter" data-target="8000">0</span>+</span>
        <span class="proof-label">Schools Served</span>
      </div>
      <div class="proof-item">
        <span class="proof-number"><span class="counter" data-target="20">0</span></span>
        <span class="proof-label">Years in Business</span>
      </div>
      <div class="proof-item">
        <span class="proof-number"><span class="counter" data-target="40000">0</span>+ <span class="proof-stars">\u2605\u2605\u2605\u2605\u2605</span></span>
        <span class="proof-label">5-Star Reviews</span>
      </div>
      <div class="proof-item">
        <span class="proof-number"><span class="counter" data-target="1000000">0</span>+</span>
        <span class="proof-label">Calculators Sold</span>
      </div>
    </div>
  </section>

  <!-- QUOTE FORM -->
  <section class="quote-section" id="quote-form">
    <div class="quote-inner">
      <form class="quote-form" onsubmit="handleSubmit(event)">
        <h3 class="form-title">Get Your Personalized Quote</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="you@school.edu" required>
          </div>
          <div class="form-group">
            <label>Phone Number <span class="optional">(Optional)</span></label>
            <input type="tel" placeholder="(555) 123-4567">
          </div>
        </div>
        <div class="form-group">
          <label>What calculators do you need?</label>
          <textarea placeholder="e.g. I need 100 TI-84 Plus calculators for our math department">${C.defaultMessage || ''}</textarea>
        </div>
        <button type="submit" class="submit-btn">${SVG.rocket} GET MY QUOTE IN SECONDS</button>
        <div class="trust-badges">
          <div class="trust-badge">
            <span class="trust-badge-icon">${SVG.dollar}</span>
            <span class="trust-badge-text">Price Match Guarantee</span>
          </div>
          <div class="trust-badge">
            <span class="trust-badge-icon">${SVG.truck}</span>
            <span class="trust-badge-text">Free Shipping over $4,500</span>
          </div>
          <div class="trust-badge">
            <span class="trust-badge-icon">${SVG.clipboard}</span>
            <span class="trust-badge-text">POs Accepted</span>
          </div>
          <div class="trust-badge">
            <span class="trust-badge-icon">${SVG.building}</span>
            <span class="trust-badge-text">Tax Exempt</span>
          </div>
          <div class="trust-badge">
            <span class="trust-badge-icon">${SVG.refresh}</span>
            <span class="trust-badge-text">90-Day Returns</span>
          </div>
          <div class="trust-badge">
            <span class="trust-badge-icon">${SVG.shield}</span>
            <span class="trust-badge-text">1-Year Warranty</span>
          </div>
        </div>
      </form>
    </div>
  </section>

  <!-- BENEFITS ICONS BAR -->
  <section class="benefits-bar reveal">
    <div class="benefits-bar-inner">
      <div class="benefit-item"><span class="benefit-icon">${SVG.truck}</span><span class="benefit-text">Free Shipping over $4,500</span></div>
      <div class="benefit-item"><span class="benefit-icon">${SVG.clipboard}</span><span class="benefit-text">POs Accepted</span></div>
      <div class="benefit-item"><span class="benefit-icon">${SVG.building}</span><span class="benefit-text">Tax Exempt</span></div>
      <div class="benefit-item"><span class="benefit-icon">${SVG.refresh}</span><span class="benefit-text">90-Day Returns</span></div>
      <div class="benefit-item"><span class="benefit-icon">${SVG.shield}</span><span class="benefit-text">1-Year Warranty</span></div>
      <div class="benefit-item"><span class="benefit-icon">${SVG.tag}</span><span class="benefit-text">3 Price Tiers</span></div>
      <div class="benefit-item"><span class="benefit-icon">${SVG.verified}</span><span class="benefit-text">Test Approved</span></div>
      <div class="benefit-item"><span class="benefit-icon">${SVG.dollar}</span><span class="benefit-text">Price Match</span></div>
    </div>
  </section>

  <!-- VALUE PROPS -->
  <section class="value-props reveal">
    <div class="value-props-inner">
      <div class="value-props-top">
        <span class="tag">${SVG.tag} 3 Price Tiers (For ANY Budget)</span>
        <span class="tag">${SVG.verified} Test Approved</span>
      </div>
      <div class="value-props-grid">
        <div class="value-prop-card">
          <h4>#1 Trusted Source</h4>
          <p>The most trusted calculator supplier for K-12 schools nationwide</p>
        </div>
        <div class="value-prop-card">
          <h4>No Commitment Required</h4>
          <p>Get a free quote with zero obligation — compare at your own pace</p>
        </div>
        <div class="value-prop-card">
          <h4>Up to 30% OFF</h4>
          <p>Choose New, Institutional, or Factory Renewed to fit your budget</p>
        </div>
        <div class="value-prop-card">
          <h4>Owner Follow-Up Call</h4>
          <p>Dan Kariv personally calls every school to ensure the best deal</p>
        </div>
      </div>
    </div>
  </section>

  <!-- THREE PRICING TIERS -->
  <section class="pricing-section noise-bg reveal">
    <div class="pricing-inner">
      <h2 class="section-title" style="text-align:center">Three Pricing Tiers — For ANY Budget</h2>
      <p class="section-subtitle" style="text-align:center">Tell us your budget. We'll maximize your value.</p>
      <p class="pricing-all-included">Every quote includes all three tiers. You decide what works for your budget.</p>
      <div class="pricing-grid">
        <div class="pricing-card">
          <div class="pricing-header">
            <h3>NEW</h3>
            <div class="pricing-discount">5-10% OFF</div>
            <div class="pricing-vs">vs. retail price</div>
          </div>
          <div class="pricing-body">
            <ul>
              <li>${SVG.check}Factory sealed, brand new</li>
              <li>${SVG.check}Full manufacturer warranty</li>
              <li>${SVG.check}Latest hardware revision</li>
              <li>${SVG.check}Original packaging &amp; accessories</li>
            </ul>
            <div class="pricing-best-for">Best for: <span>New programs &amp; grants</span></div>
          </div>
        </div>
        <div class="pricing-card featured">
          <span class="pricing-popular">MOST POPULAR</span>
          <div class="pricing-header">
            <h3>INSTITUTIONAL</h3>
            <div class="pricing-discount">10-20% OFF</div>
            <div class="pricing-vs">vs. retail price</div>
          </div>
          <div class="pricing-body">
            <ul>
              <li>${SVG.check}New, open-box repackaged</li>
              <li>${SVG.check}Full manufacturer warranty</li>
              <li>${SVG.check}Functionally identical to new</li>
              <li>${SVG.check}Bulk-optimized packaging</li>
            </ul>
            <div class="pricing-best-for">Best for: <span>Budget-conscious districts</span></div>
          </div>
        </div>
        <div class="pricing-card">
          <div class="pricing-header">
            <h3>FACTORY RENEWED</h3>
            <div class="pricing-discount">20-30% OFF</div>
            <div class="pricing-vs">vs. retail price</div>
          </div>
          <div class="pricing-body">
            <ul>
              <li>${SVG.check}Professionally refurbished</li>
              <li>${SVG.check}1-year Math4Sale warranty</li>
              <li>${SVG.check}Tested &amp; quality inspected</li>
              <li>${SVG.check}Maximum value per unit</li>
            </ul>
            <div class="pricing-best-for">Best for: <span>Maximum savings</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- THE PERSONAL TOUCH -->
  <section class="personal-touch noise-bg reveal">
    <div class="personal-touch-inner">
      <div class="personal-touch-text">
        <h2>The Owner Calls You Personally</h2>
        <p>When you request a quote from Math4Sale, something unusual happens: you get a call from the actual owner. Not a sales rep. Not an automated email. A real conversation to make sure you get exactly what you need at the best price for your budget.</p>
        <p style="margin-top:16px">That's how we've built relationships with over 8,000 schools — one conversation at a time.</p>
      </div>
      <div class="personal-touch-visual">
        <div class="phone-illustration">${SVG.phone}</div>
      </div>
    </div>
  </section>

  <!-- TESTING COMPLIANCE -->
  <section class="testing-section noise-bg reveal">
    <div class="testing-inner">
      <h2 class="section-title">Approved for Every Major Test</h2>
      <p class="section-subtitle">Every calculator we sell meets testing requirements — guaranteed</p>
      <div class="test-badges">
        <div class="test-badge">
          <span class="test-badge-icon">${SVG.checkCircle}</span>
          <span class="test-badge-name">SAT\u00AE</span>
          <span class="test-badge-sub">&amp; PSAT/NMSQT\u00AE</span>
        </div>
        <div class="test-badge">
          <span class="test-badge-icon">${SVG.checkCircle}</span>
          <span class="test-badge-name">ACT\u00AE</span>
          <span class="test-badge-sub">All sections</span>
        </div>
        <div class="test-badge">
          <span class="test-badge-icon">${SVG.checkCircle}</span>
          <span class="test-badge-name">AP\u00AE Exams</span>
          <span class="test-badge-sub">All AP Math &amp; Science</span>
        </div>
        <div class="test-badge">
          <span class="test-badge-icon">${SVG.checkCircle}</span>
          <span class="test-badge-name">IB\u00AE Diploma</span>
          <span class="test-badge-sub">Programme</span>
        </div>
        <div class="test-badge">
          <span class="test-badge-icon">${SVG.checkCircle}</span>
          <span class="test-badge-name">State Tests</span>
          <span class="test-badge-sub">Standardized Exams</span>
        </div>
      </div>
      <p class="testing-subcopy">Not sure which model your state requires? We'll verify before shipping.</p>
    </div>
  </section>

  <!-- PRICE MATCH GUARANTEE -->
  <section class="price-match noise-bg reveal">
    <div class="price-match-inner">
      <div class="price-match-icon">${SVG.dollarCircle}</div>
      <h2 class="section-title">Best Price Guarantee</h2>
      <p class="price-match-copy">Found the same calculator cheaper from another authorized dealer? Send us the quote and we'll match it. Simple as that.</p>
      <a href="#quote-form" class="price-match-btn">Send Us a Competing Quote \u2192</a>
    </div>
  </section>

  <!-- RISK ELIMINATION -->
  <section class="risk-section reveal">
    <div class="risk-inner">
      <h2 class="section-title" style="text-align:center">Zero Risk. Full Protection.</h2>
      <p class="section-subtitle" style="text-align:center">We've eliminated every reason to hesitate.</p>
      <div class="risk-grid">
        <div class="risk-card">
          <span class="risk-card-icon">${SVG.refresh}</span>
          <h4>90-Day Returns</h4>
          <p>Triple the industry standard. No questions asked, no hassle. Full refund or exchange.</p>
        </div>
        <div class="risk-card">
          <span class="risk-card-icon">${SVG.shield}</span>
          <h4>1-Year Exchange Warranty</h4>
          <p>Calculator dies? We send a NEW one immediately. No 5-6 week repair wait like TI.</p>
        </div>
        <div class="risk-card">
          <span class="risk-card-icon">${SVG.star}</span>
          <h4>A+ BBB Rating</h4>
          <p>Two decades of doing right by schools. Accredited and verified.</p>
        </div>
        <div class="risk-card">
          <span class="risk-card-icon">${SVG.file}</span>
          <h4>W-9 Ready</h4>
          <p>No waiting on procurement paperwork. We have it ready to go.</p>
        </div>
        <div class="risk-card">
          <span class="risk-card-icon">${SVG.clipboard}</span>
          <h4>POs Accepted</h4>
          <p>We work the way schools work. Submit your PO — we'll handle the rest.</p>
        </div>
        <div class="risk-card">
          <span class="risk-card-icon">${SVG.building}</span>
          <h4>Tax Exempt</h4>
          <p>Upload your certificate once. We keep it on file for all future orders.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- TRUSTED BY -->
  <section class="trusted-by noise-bg reveal">
    <div class="trusted-by-inner">
      <h2 class="section-title">Trusted by Organizations That Can't Afford Mistakes</h2>
      <p class="section-subtitle">From the Department of Defense to the largest virtual schools in America</p>
      <div class="institution-grid">
        <div class="institution-card">
          <span class="institution-icon">${SVG.flag}</span>
          <span class="institution-name">Department of Defense</span>
          <span class="institution-desc">U.S. Military Education</span>
        </div>
        <div class="institution-card">
          <span class="institution-icon">${SVG.school}</span>
          <span class="institution-name">K12 Inc.</span>
          <span class="institution-desc">Largest Virtual School in the US</span>
          <span class="institution-highlight">12,800 unit order</span>
        </div>
        <div class="institution-card">
          <span class="institution-icon">${SVG.book}</span>
          <span class="institution-name">Epic Charter Schools</span>
          <span class="institution-desc">2nd Largest Virtual School</span>
        </div>
        <div class="institution-card">
          <span class="institution-icon">${SVG.microscope}</span>
          <span class="institution-name">National Math &amp; Science Initiative</span>
          <span class="institution-desc">STEM Education Nonprofit</span>
        </div>
        <div class="institution-card">
          <span class="institution-icon">${SVG.graduationCap}</span>
          <span class="institution-name">Bloomfield College</span>
          <span class="institution-desc">Higher Education</span>
        </div>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="testimonials-section noise-bg reveal">
    <div class="testimonials-inner">
      <h2 class="section-title" style="text-align:center">What Schools Are Saying</h2>
      <p class="section-subtitle" style="text-align:center">Real feedback from real schools</p>
      <div class="testimonials-grid">
        <div class="testimonial-card">
          <div class="testimonial-stars">\u2605\u2605\u2605\u2605\u2605</div>
          <p class="testimonial-quote">"Excellent quality and customer service. We will definitely be repeat customers."</p>
          <div class="testimonial-author">
            <span class="testimonial-name">Scurry-Rosser ISD</span>
            <span class="testimonial-role">Independent School District</span>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-stars">\u2605\u2605\u2605\u2605\u2605</div>
          <p class="testimonial-quote">"Fast shipping, great communication, exactly as described."</p>
          <div class="testimonial-author">
            <span class="testimonial-name">Goochland High School</span>
            <span class="testimonial-role">Public High School</span>
          </div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-stars">\u2605\u2605\u2605\u2605\u2605</div>
          <p class="testimonial-quote">"Professional, reliable, and the best prices we've found for bulk TI-84s."</p>
          <div class="testimonial-author">
            <span class="testimonial-name">Bloomfield College</span>
            <span class="testimonial-role">Higher Education</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- WHY MATH4SALE -->
  <section class="why-section noise-bg reveal">
    <div class="why-inner">
      <h2 class="section-title" style="text-align:center;">Why Math4Sale?</h2>
      <p class="section-subtitle" style="text-align:center;">20 years of putting schools first — here's what sets us apart</p>
      <div class="why-grid">
        <div class="why-card">
          <span class="why-card-icon">${SVG.trophy}</span>
          <h4>20 Years in Business</h4>
          <p>Two decades of serving schools with reliable pricing and fast fulfillment.</p>
        </div>
        <div class="why-card">
          <span class="why-card-icon">${SVG.package}</span>
          <h4>Nearly 1 Million Sold</h4>
          <p>One of the largest calculator distributors in the country — the volume shows.</p>
        </div>
        <div class="why-card">
          <span class="why-card-icon">${SVG.refresh}</span>
          <h4>90-Day Return Policy</h4>
          <p>Industry-leading return window. If you're not happy, we make it right.</p>
        </div>
        <div class="why-card">
          <span class="why-card-icon">${SVG.shield}</span>
          <h4>1-Year Exchange Warranty</h4>
          <p>Instant exchange vs. TI's 5-6 week repair. No downtime for your students.</p>
        </div>
        <div class="why-card">
          <span class="why-card-icon">${SVG.star}</span>
          <h4>A+ BBB Rating</h4>
          <p>Accredited with the Better Business Bureau. Trust verified.</p>
        </div>
        <div class="why-card">
          <span class="why-card-icon">${SVG.lightbulb}</span>
          <h4>Budget Flexibility</h4>
          <p>Tell us your budget — we'll maximize your value with the right tier and quantity.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- BOTTOM CTA -->
  <section class="bottom-cta reveal">
    <h2>Ready to Save on Calculators?</h2>
    <p>Join 8,000+ schools. Get your free, no-commitment quote today.</p>
    <div class="bottom-cta-phone">
      <span class="bottom-cta-phone-icon">${SVG.phone}</span>
      <a href="tel:18005551234" class="bottom-cta-phone-number">1-800-555-1234</a>
    </div>
    <p class="bottom-cta-phone-sub">Questions? Text or call us!</p>
    <div class="bottom-cta-buttons">
      <a href="#quote-form" class="bottom-cta-btn">GET MY QUOTE NOW \u2192</a>
      <a href="#quote-form" class="bottom-cta-btn-secondary">Schedule a Meeting</a>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-inner">
      <span>\u00A9 2026 Math4Sale</span>
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Service</a>
    </div>
  </footer>
  `;

  // Initialize animated counters
  initCounters();

  // Initialize scroll reveal
  initScrollReveal();
}

function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.submit-btn');
  btn.innerHTML = `${SVG.checkCircle} Quote Request Sent!`;
  btn.style.background = '#22C55E';
  setTimeout(() => {
    btn.innerHTML = `${SVG.rocket} GET MY QUOTE IN SECONDS`;
    btn.style.background = '';
  }, 3000);
}

// Animated counter with IntersectionObserver
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const speed = 1500; // ms

  function formatNumber(n) {
    return n.toLocaleString('en-US');
  }

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / speed, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = formatNumber(current);
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = formatNumber(target);
      }
    }

    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// Scroll reveal: sections below the fold fade up when visible
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

document.addEventListener('DOMContentLoaded', renderPage);
