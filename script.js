
/* ══════════════════════════════════════════════
   CLEARCOVER — Merged Script
══════════════════════════════════════════════ */

/* ── NAV / SCROLL ──────────────────────────── */
const navbar   = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));

/* ── REVEAL ON SCROLL ──────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-right');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const delay = e.target.dataset.delay || 0;
      setTimeout(() => e.target.classList.add('visible'), +delay);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

/* ── COVERAGE DATA ─────────────────────────── */
const coverageData = [
  { icon:'<i class="fa-solid fa-hospital"></i>', name:'Hospitalisation', color:'green', pct:95, limit:'Up to ₹10L', desc:'In-patient hospital stays, surgeries, and ICU charges are fully covered. Cashless treatment available at 6,000+ network hospitals.', meta:['Cashless','Network Hospitals','Daycare included'] },
  { icon:'<i class="fa-solid fa-ambulance"></i>', name:'Ambulance', color:'green', pct:100, limit:'Up to ₹2,000', desc:'Emergency ambulance charges are reimbursed for each hospitalisation event.', meta:['Emergency only','Per event basis'] },
  { icon:'<i class="fa-solid fa-stethoscope"></i>', name:'Pre / Post Hospitalisation', color:'green', pct:80, limit:'30 / 60 days', desc:'Expenses 30 days before and 60 days after hospitalisation are covered, including diagnostic tests and follow-up consultations.', meta:['Pre: 30 days','Post: 60 days'] },
  { icon:'<i class="fa-solid fa-brain"></i>', name:'Mental Health', color:'yellow', pct:40, limit:'₹25,000/yr cap', desc:'Mental health and psychiatric treatment is covered with a sub-limit per IRDAI guidelines. Residential / inpatient therapy may require pre-authorisation.', meta:['IRDAI mandated','Sub-limit applies','Pre-auth may be needed'] },
  { icon:'<i class="fa-solid fa-baby"></i>', name:'Maternity', color:'yellow', pct:50, limit:'After 36 months', desc:'Maternity expenses are covered only after a 36-month waiting period. Newborn cover is included from day one.', meta:['Waiting period: 36 months','Newborn covered Day 1'] },
  { icon:'<i class="fa-solid fa-tooth"></i>', name:'Dental Treatment', color:'red', pct:0, limit:'Not covered', desc:'Routine dental procedures and surgeries are excluded from coverage unless directly resulting from an accidental injury.', meta:['Excluded','Accident exception applies'] },
  { icon:'<i class="fa-solid fa-spa"></i>', name:'Cosmetic Surgery', color:'red', pct:0, limit:'Not covered', desc:'All cosmetic, aesthetic, and plastic surgery procedures are strictly excluded regardless of the reason.', meta:['Strictly excluded','No exceptions'] },
  { icon:'<i class="fa-solid fa-eye"></i>', name:'Vision Correction', color:'red', pct:0, limit:'Not covered', desc:'Spectacles, contact lenses, and procedures like LASIK are excluded unless the vision loss is caused by an accident.', meta:['Excluded','Accident exception applies'] },
  { icon:'<i class="fa-solid fa-weight-scale"></i>', name:'Obesity / Bariatric', color:'red', pct:0, limit:'Not covered', desc:'Weight-loss procedures and bariatric surgery are excluded regardless of medical necessity.', meta:['Excluded','No exceptions'] },
  { icon:'<i class="fa-solid fa-pills"></i>', name:'Pre-Existing Diseases', color:'yellow', pct:30, limit:'After 24 months', desc:'Pre-existing conditions have a mandatory 24-month waiting period before any claims are accepted.', meta:['Waiting period: 24 months','PED disclosure required'] },
];

const grid = document.getElementById('coverageGrid');
coverageData.forEach((item, idx) => {
  const tile = document.createElement('div');
  tile.className = `cov-tile ${item.color}`;
  tile.innerHTML = `
    <div class="cov-icon">${item.icon}</div>
    <div class="cov-name">${item.name}</div>
    <div class="cov-limit">${item.limit}</div>
    <div class="cov-bar-wrap"><div class="cov-bar" style="width:0%" data-width="${item.pct}%"></div></div>
    <div class="cov-pct">${item.pct}%</div>`;
  tile.addEventListener('click', () => openModal(item));
  grid.appendChild(tile);
});

// Animate coverage bars on scroll
const barObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.cov-bar').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
    }
  });
}, { threshold: 0.1 });
barObs.observe(grid);

/* ── MODAL ─────────────────────────────────── */
const modal = document.getElementById('coverageModal');
const modalClose = document.getElementById('modalClose');

function openModal(item) {
  document.getElementById('modalIcon').innerHTML = item.icon;
  document.getElementById('modalTitle').textContent = item.name;
  const badge = document.getElementById('modalBadge');
  badge.className = `modal-badge ${item.color}`;
  badge.textContent = item.pct === 0 ? 'Not Covered' : item.pct >= 75 ? 'High Coverage' : 'Partial Coverage';
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalMeta').innerHTML = item.meta.map(m => `<span class="meta-chip"><i class="fa-solid fa-circle-check"></i>${m}</span>`).join('');
  modal.classList.add('open');
}
modalClose.addEventListener('click', () => modal.classList.remove('open'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });

/* ── EXCLUSIONS DATA ───────────────────────── */
const exclusionsData = [
  { icon:'fa-face-smile', type:'full-red', title:'Cosmetic & Plastic Surgery', desc:'All aesthetic and cosmetic procedures, regardless of medical recommendation.', chip:'Fully Excluded' },
  { icon:'fa-tooth', type:'full-red', title:'Dental Treatment', desc:'All dental work unless directly caused by an accident resulting in hospitalisation.', chip:'Fully Excluded' },
  { icon:'fa-virus', type:'full-red', title:'HIV/AIDS & STDs', desc:'HIV, AIDS, sexually transmitted infections and related complications.', chip:'Fully Excluded' },
  { icon:'fa-flask', type:'full-red', title:'Experimental Treatments', desc:'Treatments that are not approved or are still in clinical trial phases.', chip:'Fully Excluded' },
  { icon:'fa-weight-scale', type:'full-red', title:'Obesity & Weight-Loss Surgery', desc:'Bariatric surgery and weight-management procedures.', chip:'Fully Excluded' },
  { icon:'fa-bomb', type:'full-red', title:'War & Nuclear Events', desc:'Losses arising from war, terrorism, nuclear hazards, or civil unrest.', chip:'Fully Excluded' },
  { icon:'fa-clock', type:'partial-yellow', title:'Pre-Existing Diseases', desc:'Covered only after a 24-month waiting period from policy commencement.', chip:'Waiting Period' },
  { icon:'fa-baby', type:'partial-yellow', title:'Maternity (Waiting Period)', desc:'Maternity benefits become active only after 36 months of continuous coverage.', chip:'Waiting Period' },
];

const exGrid = document.getElementById('exclusionsGrid');
exclusionsData.forEach(item => {
  const card = document.createElement('div');
  card.className = 'excl-card';
  card.innerHTML = `
    <div class="excl-icon ${item.type}"><i class="fa-solid ${item.icon}"></i></div>
    <div class="excl-body">
      <div class="excl-title">${item.title}</div>
      <div class="excl-desc">${item.desc}</div>
      <span class="excl-chip ${item.type}">${item.chip}</span>
    </div>`;
  exGrid.appendChild(card);
});

/* ── SCENARIO SIMULATOR ────────────────────── */
const scenariosData = [
  { icon:'fa-hospital', label:'Planned Surgery', status:'covered', title:'Covered — Planned Surgery', desc:'Your policy fully covers planned hospitalisation and surgery at network hospitals. Cashless facility available. Submit bills within 30 days of discharge.', payout:'₹1.5L – ₹5L', notes:['Cashless at network hospitals','Pre-authorisation required','Discharge summary needed'] },
  { icon:'fa-truck-medical', label:'Emergency Room', status:'covered', title:'Covered — Emergency Treatment', desc:'Emergency room visits and ambulance charges are covered. Cashless is available at network hospitals; file reimbursement for non-network within 30 days.', payout:'₹50K – ₹2L', notes:['Ambulance up to ₹2,000','30-day claim window','Non-network: reimbursement route'] },
  { icon:'fa-car-burst', label:'Road Accident', status:'covered', title:'Covered — Accidental Injury', desc:'Injuries sustained in a road accident are covered under hospitalisation benefits. Dental and vision damage from the accident may also be eligible.', payout:'₹80K – ₹3L', notes:['Accident-dental may be eligible','Police FIR may be required','Alcohol-related claims excluded'] },
  { icon:'fa-brain', label:'Mental Health', status:'partial', title:'Partial — Mental Health Treatment', desc:'Mental health treatment is covered with a sub-limit as per IRDAI guidelines. Inpatient psychiatric care requires pre-authorisation.', payout:'Up to ₹25,000/yr', notes:['Sub-limit applies','IRDAI-mandated coverage','Pre-auth required for inpatient'] },
  { icon:'fa-baby', label:'Maternity', status:'partial', title:'Partial — Maternity (Waiting Period)', desc:'Maternity benefits are active only after 36 months. If your policy is older than 36 months, your claim is likely eligible. Newborns are covered from day one.', payout:'₹30K – ₹80K', notes:['36-month waiting period','Newborn cover from Day 1','Normal & C-section covered'] },
  { icon:'fa-tooth', label:'Dental Treatment', status:'not-covered', title:'Not Covered — Dental', desc:'Routine dental procedures are excluded. Only dental injuries directly resulting from an accident during hospitalisation may be eligible for a claim.', payout:'₹0', notes:['Excluded unless from accident','Routine care not covered'] },
  { icon:'fa-spa', label:'Cosmetic Surgery', status:'not-covered', title:'Not Covered — Cosmetic', desc:'All cosmetic and aesthetic procedures are strictly excluded. This applies regardless of any medical recommendation.', payout:'₹0', notes:['Strictly excluded','No exceptions in this policy'] },
  { icon:'fa-pills', label:'Pre-existing Illness', status:'partial', title:'Partial — Pre-existing Disease', desc:'If your policy is less than 24 months old, pre-existing conditions are currently in the waiting period and claims will be rejected. After 24 months, full coverage applies.', payout:'Varies after waiting period', notes:['24-month waiting period','Full disclosure required at purchase'] },
];

const simScenarios = document.getElementById('simScenarios');
const simResult = document.getElementById('simResult');

scenariosData.forEach((s, idx) => {
  const btn = document.createElement('button');
  btn.className = 'sim-btn';
  btn.innerHTML = `<i class="fa-solid ${s.icon}"></i>${s.label}`;
  btn.addEventListener('click', () => {
    document.querySelectorAll('.sim-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    showSimResult(s);
  });
  simScenarios.appendChild(btn);
});

function showSimResult(s) {
  const statusMap = { covered:'<i class="fa-solid fa-circle-check"></i> Covered', partial:'<i class="fa-solid fa-circle-exclamation"></i> Partial', 'not-covered':'<i class="fa-solid fa-circle-xmark"></i> Not Covered' };
  simResult.innerHTML = `
    <div class="sim-result-inner">
      <div class="sim-status ${s.status}">${statusMap[s.status]}</div>
      <div class="sim-title">${s.title}</div>
      <div class="sim-desc">${s.desc}</div>
      <div class="sim-payout">
        <span class="sim-payout-label">Estimated payout</span>
        <span class="sim-payout-val">${s.payout}</span>
      </div>
      <div class="sim-notes">${s.notes.map(n => `<div class="sim-note"><i class="fa-solid fa-circle-check"></i>${n}</div>`).join('')}</div>
    </div>`;
}

/* ── CLAUSE TRANSLATOR DATA ────────────────── */
const clauses = [
  {
    num:'§ 3.1',
    title:'Waiting Period Clause',
    score:'Readability: 28 / 100',
    readLevel:'low',
    readPct:28,
    original:'The Insurer shall not be liable to make any payment under this Policy in respect of any expenses whatsoever incurred by the Insured Person in connection with or in respect of any Pre-existing Disease until 24 continuous months of uninterrupted coverage have elapsed from the Date of Commencement of the first Policy.',
    plain:'Your insurer will NOT pay for any treatment related to a health condition you had BEFORE buying this policy — for the first 2 years. After 2 full years of continuous coverage, these conditions will be covered.',
    keywords:['Pre-existing Disease','24 months','Waiting Period','Date of Commencement']
  },
  {
    num:'§ 5.4',
    title:'Cashless Treatment Clause',
    score:'Readability: 45 / 100',
    readLevel:'mid',
    readPct:45,
    original:'Cashless facility for In-patient Hospitalisation shall be available only at Network Hospitals empanelled with the Company\'s Third Party Administrator, subject to pre-authorisation by the TPA within the stipulated timeframe as outlined in the Policy Schedule.',
    plain:'You can get treatment without paying upfront, BUT only at hospitals on our approved list, AND only if you get our approval BEFORE the treatment. Going to a non-listed hospital? You\'ll pay first and get reimbursed later.',
    keywords:['Cashless','Network Hospital','Third Party Administrator','Pre-authorisation']
  },
  {
    num:'§ 7.2',
    title:'Sub-Limit on Room Rent',
    score:'Readability: 55 / 100',
    readLevel:'mid',
    readPct:55,
    original:'The reimbursement of room rent charges shall be limited to 1% of the Basic Sum Insured per day of hospitalisation. Any expenses incurred in excess of the eligible room rent shall be borne proportionately by the Insured in respect of all associated medical charges.',
    plain:'You can only claim ₹1,000/day for room rent if your policy covers ₹1 lakh (1% of sum insured). If you pick a more expensive room, ALL your hospital bills — doctor fees, medicines, tests — will be cut down proportionally. This can significantly reduce your total payout.',
    keywords:['Room Rent','Sub-limit','1% of Sum Insured','Proportionate deduction']
  },
  {
    num:'§ 9.1',
    title:'Exclusions — General',
    score:'Readability: 38 / 100',
    readLevel:'low',
    readPct:38,
    original:'The Company shall not be liable to make any payment under this Policy towards any claim arising out of or attributable to intentional self-injury, suicide or attempted suicide, whilst sane or insane; use, abuse or misuse of any substance including but not limited to drugs or alcohol.',
    plain:'Your insurer will refuse to pay for any injury or illness caused by: self-harm (intentional), suicide attempts, or being drunk/on drugs when the incident happened. This applies whether you were in a normal or altered mental state.',
    keywords:['Self-injury','Suicide','Alcohol','Substance abuse','Exclusion']
  },
];

const translatorGrid = document.getElementById('translatorGrid');
clauses.forEach(c => {
  const card = document.createElement('div');
  card.className = 'clause-card';
  card.innerHTML = `
    <div class="clause-header" onclick="this.parentElement.classList.toggle('open')">
      <div class="clause-header-left">
        <span class="clause-num">${c.num}</span>
        <span class="clause-title">${c.title}</span>
      </div>
      <span class="clause-score">${c.score}</span>
      <span class="clause-chevron"><i class="fa-solid fa-chevron-down"></i></span>
    </div>
    <div class="clause-body">
      <div class="clause-row">
        <div class="clause-col">
          <div class="clause-col-label legal"><i class="fa-solid fa-gavel"></i> Legal Text</div>
          <div class="clause-original">${c.original}</div>
        </div>
        <div class="clause-col">
          <div class="clause-col-label plain"><i class="fa-solid fa-comments"></i> Plain English</div>
          <div class="clause-plain">${c.plain}</div>
        </div>
      </div>
      <div class="clause-keywords">${c.keywords.map(k => `<span class="kw-tag">${k}</span>`).join('')}</div>
      <div class="readability-bar">
        <div class="readability-label"><span>Readability score</span><span>${c.readPct}/100</span></div>
        <div class="readability-track"><div class="readability-fill ${c.readLevel}" style="width:${c.readPct}%"></div></div>
      </div>
    </div>`;
  translatorGrid.appendChild(card);
});

/* ══════════════════════════════════════════════
   POLICY ANALYZER (from insurance-made-simple)
══════════════════════════════════════════════ */

const SAMPLE_POLICY = `HEALTH INSURANCE POLICY — INDIVIDUAL PLAN

COVERAGE DETAILS:
This policy covers hospitalization expenses up to ₹5,00,000 per policy year. The insured is covered for in-patient treatment, surgeries, ICU charges, and doctor consultation fees during hospitalization.

Ambulance charges are covered up to ₹2,000 per emergency. Day-care procedures that require less than 24 hours of hospitalization are also covered, subject to conditions.

Pre-existing diseases (PED) are not covered for the first 24 months of the policy. Any claim related to a pre-existing condition during this waiting period will be rejected.

Maternity expenses are covered after a waiting period of 36 months from the date of policy commencement. Newborn baby cover is included from day one.

Mental illness and psychiatric treatment may be covered subject to the guidelines issued by IRDAI. Coverage is limited to ₹25,000 per year.

EXCLUSIONS — WHAT IS NOT COVERED:
1. Cosmetic surgery, plastic surgery, or any treatment for aesthetic purposes is strictly excluded.
2. Dental treatment and surgeries unless arising due to an accident.
3. Self-inflicted injuries, suicide attempts, or injuries caused under the influence of alcohol or drugs.
4. War, nuclear hazard, terrorism, and civil unrest are excluded.
5. HIV/AIDS, STDs, and sexually transmitted infections are not covered.
6. Experimental or unproven treatments are not covered.
7. Obesity treatment, bariatric surgery, or weight-loss procedures are excluded.
8. Vision correction including spectacles, contact lenses, or LASIK surgery is not covered unless due to accident.

CLAIM CONDITIONS:
Claims must be filed within 30 days of discharge. Cashless claims can be availed at network hospitals only. Reimbursement claims may take up to 30 working days to process. The insurer reserves the right to reject claims if full disclosure was not made at the time of policy purchase.

Sub-limits apply to specific treatments: cataract surgery is limited to ₹40,000 per eye; joint replacement is limited to ₹1,50,000.

The premium may increase upon renewal based on claims history and age of the insured.`;

const COVERAGE_RULES = [
  { regex: /hospitali[sz]ation|in.?patient|inpatient/i, label:'Hospitalization', desc:'In-patient hospital stays and surgeries are covered.', icon:'🏥' },
  { regex: /ambulance/i, label:'Ambulance', desc:'Emergency ambulance charges are reimbursed.', icon:'🚑' },
  { regex: /day.?care/i, label:'Day-Care Procedures', desc:'Short procedures that don\'t need overnight stay are covered.', icon:'⏱️' },
  { regex: /maternity|childbirth|newborn/i, label:'Maternity', desc:'Maternity expenses and newborn cover included (waiting period may apply).', icon:'🤱' },
  { regex: /mental.?ill|psychiatr/i, label:'Mental Health', desc:'Mental health treatment may be covered up to a limit.', icon:'🧠' },
  { regex: /accident/i, label:'Accident', desc:'Injuries caused by accidents are covered.', icon:'🚗' },
  { regex: /ICU|intensive care/i, label:'ICU Charges', desc:'Intensive care unit charges are included.', icon:'🩺' },
  { regex: /doctor consultation|consultation fee/i, label:'Doctor Fees', desc:'Doctor consultation fees during hospitalization are covered.', icon:'👨‍⚕️' },
  { regex: /network hospital|cashless/i, label:'Cashless at Network Hospitals', desc:'You can get treatment without paying upfront at partner hospitals.', icon:'💳' },
  { regex: /reimbursement/i, label:'Reimbursement Option', desc:'You can claim money back for treatment at non-network hospitals.', icon:'💸' },
];

const EXCLUSION_RULES = [
  { regex: /cosmetic|aesthetic|plastic surgery/i, label:'Cosmetic Surgery', desc:'Cosmetic or beauty-related procedures are not covered.' },
  { regex: /dental|tooth|teeth/i, label:'Dental Treatment', desc:'Dental procedures are excluded unless caused by an accident.' },
  { regex: /self.?inflicted|suicide|alcohol|drug/i, label:'Self-Inflicted / Substance Abuse', desc:'Injuries due to self-harm or substance abuse are not covered.' },
  { regex: /war|nuclear|terrorism|civil unrest/i, label:'War & Terrorism', desc:'Losses caused by war, terrorism, or nuclear events are excluded.' },
  { regex: /HIV|AIDS|STD|sexually transmitted/i, label:'HIV / AIDS / STDs', desc:'HIV, AIDS, and sexually transmitted diseases are not covered.' },
  { regex: /experimental|unproven/i, label:'Experimental Treatments', desc:'Treatments that are not medically proven are excluded.' },
  { regex: /obesity|bariatric|weight.?loss/i, label:'Obesity & Weight-Loss Surgery', desc:'Weight-loss procedures and bariatric surgery are excluded.' },
  { regex: /vision|spectacles|contact lens|LASIK/i, label:'Vision Correction', desc:'Glasses, contact lenses, and LASIK surgery are excluded.' },
  { regex: /pre.?existing|PED/i, label:'Pre-Existing Diseases (Waiting Period)', desc:'Pre-existing conditions have a waiting period before they\'re covered.' },
  { regex: /not covered|exclud|exclusion/i, label:'General Exclusions', desc:'The policy contains additional exclusion clauses — read carefully.' },
];

const RISKY_WORDS = ['may','might','subject to','conditions apply','at our discretion','where applicable','as applicable','up to','limited to','reserves the right','partial','sub-limit','waiting period'];

const SCENARIO_LOGIC = {
  hospitalization: { name:'Hospitalization', covered_keyword:/hospitali[sz]ation|in.?patient/i, exclusion_keyword:null, payout:'₹1,50,000 – ₹5,00,000', reason_ok:'Planned hospitalization is a core covered benefit. Cashless available at network hospitals.', reason_no:'No hospitalization coverage found in the pasted policy.' },
  emergency:       { name:'Emergency Room', covered_keyword:/hospitali[sz]ation|emergency|ambulance/i, exclusion_keyword:null, payout:'₹50,000 – ₹2,00,000', reason_ok:'Emergency treatment is typically covered under hospitalization benefits.', reason_no:'Emergency room coverage not clearly mentioned in this policy.' },
  accident:        { name:'Road Accident / Injury', covered_keyword:/accident/i, exclusion_keyword:/drunk|alcohol|substance/i, payout:'₹80,000 – ₹3,00,000', reason_ok:'Accidental injuries are covered under the policy.', reason_no:'Accidents may not be covered under this specific plan.' },
  theft:           { name:'Theft', covered_keyword:/theft|stolen|burglary/i, exclusion_keyword:null, payout:'₹20,000 – ₹1,00,000', reason_ok:'Theft is mentioned as a covered event in the policy.', reason_no:'This appears to be a health policy; theft is not a covered peril here.' },
  fire:            { name:'Fire Damage', covered_keyword:/fire|damage|property/i, exclusion_keyword:null, payout:'₹50,000 – ₹5,00,000', reason_ok:'Fire damage is listed as a covered event.', reason_no:'This appears to be a health policy; fire/property damage is not covered.' },
  preexisting:     { name:'Pre-Existing Illness', covered_keyword:/pre.?existing|PED/i, exclusion_keyword:/not covered.*pre.?existing|pre.?existing.*not covered|waiting period|first 2|24 months/i, payout:'₹0 (waiting period active)', reason_ok:'Pre-existing condition has coverage after the waiting period expires.', reason_no:'Pre-existing diseases have a waiting period (typically 24 months) before claims are accepted.', force_partial:true },
  mental:          { name:'Mental Health Treatment', covered_keyword:/mental.?ill|psychiatr/i, exclusion_keyword:/mental.*not covered|excluded.*mental/i, payout:'₹25,000 (capped)', reason_ok:'Mental health treatment is covered with a sub-limit as per IRDAI guidelines.', reason_no:'Mental health coverage not mentioned in this policy.' },
  maternity:       { name:'Maternity / Childbirth', covered_keyword:/maternity|childbirth|newborn/i, exclusion_keyword:/maternity.*not covered|excluded.*maternity/i, payout:'₹30,000 – ₹80,000', reason_ok:'Maternity expenses are covered after the waiting period (typically 36 months).', reason_no:'Maternity coverage not found in this policy.', force_partial:true },
  cosmetic:        { name:'Cosmetic Surgery', covered_keyword:null, exclusion_keyword:/cosmetic|aesthetic|plastic surgery/i, payout:'₹0', reason_ok:'Cosmetic surgery appears to be covered (unusual — verify the policy).', reason_no:'Cosmetic and aesthetic procedures are explicitly excluded from coverage.' },
  dental:          { name:'Dental Treatment', covered_keyword:null, exclusion_keyword:/dental|tooth|teeth/i, payout:'₹0', reason_ok:'Dental treatment covered (check if accident-related clause applies).', reason_no:'Dental treatment is excluded unless it results directly from an accident.' },
};

function highlightRiskyText(text) {
  let out = text;
  RISKY_WORDS.forEach(word => {
    const re = new RegExp(`\\b(${word})\\b`, 'gi');
    out = out.replace(re, `<span class="highlight-risky">$1</span>`);
  });
  return out;
}

function loadSample() {
  document.getElementById('policy-text').value = SAMPLE_POLICY;
}

function clearAll() {
  document.getElementById('policy-text').value = '';
  ['summary-card','exclusions-card','scenario-card'].forEach(id => {
    document.getElementById(id).classList.remove('visible');
  });
  document.getElementById('verdict-box').innerHTML = '';
}

function analyzePolicy() {
  const text = document.getElementById('policy-text').value.trim();
  if (!text) { alert('Please paste your policy text or click "Load Sample Policy" to try it out.'); return; }
  const spinner = document.getElementById('spinner');
  spinner.classList.add('active');
  setTimeout(() => {
    spinner.classList.remove('active');
    buildSummary(text);
    buildExclusions(text);
    showOutputSections();
    document.getElementById('summary-card').scrollIntoView({ behavior:'smooth', block:'start' });
  }, 700);
}

function buildSummary(text) {
  const grid = document.getElementById('summary-grid');
  const statRow = document.getElementById('stat-row');
  const riskySection = document.getElementById('risky-words-section');
  grid.innerHTML = ''; statRow.innerHTML = ''; riskySection.innerHTML = '';

  let matched = COVERAGE_RULES.filter(rule => rule.regex.test(text));

  statRow.innerHTML = `
    <div class="stat-pill-2">✅ ${matched.length} benefits detected</div>
    <div class="stat-pill-2">📄 ${text.split(/\s+/).length} words analyzed</div>`;

  if (matched.length === 0) {
    grid.innerHTML = `<div class="empty-state-2"><div class="big">🔍</div><p>No clear coverage keywords found. Try loading the sample policy.</p></div>`;
    return;
  }

  matched.forEach(rule => {
    const div = document.createElement('div');
    div.className = 'summary-item-2';
    div.innerHTML = `<span class="sicon">${rule.icon}</span><div><strong>${rule.label}</strong>${highlightRiskyText(rule.desc)}</div>`;
    grid.appendChild(div);
  });

  const foundRisky = RISKY_WORDS.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(text));
  if (foundRisky.length > 0) {
    riskySection.innerHTML = `<div class="risky-section-2"><p>⚠️ Watch out for these vague / conditional phrases in your policy:</p><div class="tags">${foundRisky.map(w => `<span class="risky-tag-2">${w}</span>`).join('')}</div></div>`;
  }
}

function buildExclusions(text) {
  const list = document.getElementById('exclusions-list');
  const empty = document.getElementById('exclusions-empty');
  list.innerHTML = '';
  let found = [];
  const seen = new Set();
  EXCLUSION_RULES.forEach(rule => {
    if (rule.regex.test(text) && !seen.has(rule.label)) {
      seen.add(rule.label);
      if (rule.label === 'General Exclusions' && found.length > 0) return;
      found.push(rule);
    }
  });
  if (found.length === 0) { empty.style.display = 'block'; return; }
  empty.style.display = 'none';
  found.forEach(rule => {
    const div = document.createElement('div');
    div.className = 'exclusion-item-2';
    div.innerHTML = `<span class="sicon">❌</span><div><strong>${rule.label}</strong>${highlightRiskyText(rule.desc)}</div>`;
    list.appendChild(div);
  });
}

function showOutputSections() {
  ['summary-card','exclusions-card','scenario-card'].forEach(id => {
    document.getElementById(id).classList.add('visible');
  });
}

function runScenario() {
  const sel = document.getElementById('scenario-select').value;
  if (!sel) { alert('Please choose a scenario first.'); return; }
  const text = document.getElementById('policy-text').value.trim();
  if (!text) { alert('Please analyze a policy first (Step 1).'); return; }

  const s = SCENARIO_LOGIC[sel];
  const box = document.getElementById('verdict-box');

  let covered  = s.covered_keyword  ? s.covered_keyword.test(text)  : false;
  let excluded = s.exclusion_keyword ? s.exclusion_keyword.test(text) : false;

  let status, label, title, detail, payout = '';

  if (s.force_partial && covered) {
    status = 'partial'; label = 'PARTIAL / CONDITIONAL'; title = `${s.name}: Covered with conditions`; detail = s.reason_ok; payout = s.payout;
  } else if (excluded) {
    status = 'rejected'; label = 'NOT COVERED'; title = `${s.name}: Claim would be rejected`; detail = s.reason_no;
  } else if (covered) {
    status = 'approved'; label = 'COVERED'; title = `${s.name}: Claim likely approved`; detail = s.reason_ok; payout = s.payout;
  } else {
    status = 'rejected'; label = 'NOT FOUND'; title = `${s.name}: Cannot confirm coverage`; detail = s.reason_no;
  }

  const payoutHTML = payout ? `<div class="verdict-payout-2"><span>Estimated payout:</span><span class="payout-amount-2">${payout}</span></div>` : '';

  box.innerHTML = `
    <div class="verdict-2 ${status}">
      <div><span class="verdict-badge-2">${label}</span></div>
      <div class="verdict-title-2">${title}</div>
      <div class="verdict-details-2">${highlightRiskyText(detail)}</div>
      ${payoutHTML}
      <div style="font-size:12px; color:var(--text3); margin-top:4px;">* Rule-based simulation for demonstration. Always verify with your insurer.</div>
    </div>`;
}
