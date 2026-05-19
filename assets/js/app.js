
const ZPDF_USERS = [
  {username:'Admin', password:'CIP', role:'Administrator', name:'Platform Administrator', email:'admin@zpdf.example'},
  {username:'Reviewer', password:'CIP', role:'Reviewer', name:'Project Reviewer', email:'reviewer@zpdf.example'},
  {username:'PMgr', password:'CIP', role:'Project Manager', name:'Project Manager', email:'project.manager@zpdf.example'},
  {username:'Insp', password:'CIP', role:'Project Inspector', name:'Project Inspector', email:'project.inspector@zpdf.example'},
  {username:'CIPO', password:'CIP', role:'CIP Organizer', name:'CIP Organizer', email:'cip.organizer@zpdf.example'},
  {username:'CIPM', password:'CIP', role:'CIP Member', name:'CIP Member', email:'cip.member@zpdf.example'},
  {username:'Diam', password:'CIP', role:'Diaspora Member', name:'Diaspora Member', email:'diaspora@zpdf.example'},
  {username:'Appi', password:'CIP', role:'Investor Applicant', name:'Investor Applicant', email:'investor@zpdf.example'},
  {username:'Projs', password:'CIP', role:'Project Sponsor', name:'Project Sponsor', email:'sponsor@zpdf.example'},
  {username:'GADV', password:'CIP', role:'Advisory Council Member', name:'Advisory Council Member', email:'advisor@zpdf.example'},
  {username:'GCOM', password:'CIP', role:'Governance Committee Member', name:'Governance Committee Member', email:'committee@zpdf.example'},
  {username:'Panel', password:'CIP', role:'Project Review Panel Member', name:'Project Review Panel Member', email:'panel@zpdf.example'}
];
const ZPDF_PROJECTS = [{"id": "solar-irrigation-midlands", "title": "Midlands Solar Irrigation Cluster", "sector": "Energy & Agriculture", "province": "Midlands", "stage": "Screening", "status": "Published Summary", "budget": "US$1.8M", "readiness": 78, "risk": "Medium", "impact": "3,500 smallholder farmers reached; reduced diesel pumping costs; climate-smart irrigation.", "sponsor": "Agritech Cooperative Consortium", "summary": "A modular solar-powered irrigation project designed to support high-yield horticulture zones across selected Midlands districts.", "timeline": "18–24 months", "jobs": "420 direct and indirect jobs", "capitalUse": "Solar pumps, borehole rehabilitation, storage tanks, farmer training, monitoring systems.", "documents": ["Concept note received", "Initial budget received", "Land/user-rights evidence pending", "Environmental screening pending"], "updates": ["Sponsor intake complete", "Completeness review passed", "Partner due diligence package being prepared"], "scoreBreakdown": {"Documentation": 82, "Sponsor Capacity": 74, "Impact Logic": 88, "Legal Readiness": 62, "Financial Model": 76}, "manager": "Agriculture Delivery PM pending", "inspector": "Technical Site Inspector pending", "reportingCycle": "Monthly after approval", "lastInspection": "Not yet inspected", "nextReview": "Screening review"}, {"id": "bulawayo-water-resilience", "title": "Bulawayo Water Resilience Initiative", "sector": "Water & Sanitation", "province": "Bulawayo", "stage": "Due Diligence", "status": "Partner Review Required", "budget": "US$3.2M", "readiness": 71, "risk": "Medium-High", "impact": "Improved municipal water resilience, leakage reduction, and community water access.", "sponsor": "Urban Infrastructure Partner Group", "summary": "A staged infrastructure-readiness project focused on non-revenue water reduction, metering support, and community water reliability improvements.", "timeline": "24–36 months", "jobs": "190 technical and community support roles", "capitalUse": "Metering pilots, leak detection equipment, GIS mapping, project management, engineering studies.", "documents": ["Pre-feasibility summary received", "Engineering partner identified", "Municipal approvals required", "Procurement plan pending"], "updates": ["Concept classified as public-benefit infrastructure", "Legal pathway requires authority confirmation", "Technical partner review requested"], "scoreBreakdown": {"Documentation": 75, "Sponsor Capacity": 70, "Impact Logic": 84, "Legal Readiness": 54, "Financial Model": 72}, "manager": "Infrastructure PM pending", "inspector": "Water Systems Inspector pending", "reportingCycle": "Milestone-based", "lastInspection": "Authority confirmation pending", "nextReview": "Partner review"}, {"id": "diaspora-housing-readiness", "title": "Diaspora Housing Readiness Programme", "sector": "Housing & Urban Development", "province": "Harare", "stage": "Concept", "status": "Screening Pending", "budget": "US$5.5M", "readiness": 64, "risk": "High", "impact": "Structured housing delivery pipeline with stronger buyer protection, verified land documents, and phased development controls.", "sponsor": "Diaspora Housing Sponsor Group", "summary": "A governance-first housing project intended to reduce informal risks by requiring land verification, construction milestones, and independent oversight before promotion.", "timeline": "36 months", "jobs": "600 construction and supply-chain roles", "capitalUse": "Land verification, architectural design, site services, phased construction, inspection reporting.", "documents": ["Concept statement received", "Land-title verification required", "Developer track record required", "Buyer protection model required"], "updates": ["High legal scrutiny applied", "Not eligible for funding activity until independent title verification is complete"], "scoreBreakdown": {"Documentation": 58, "Sponsor Capacity": 61, "Impact Logic": 77, "Legal Readiness": 35, "Financial Model": 68}, "manager": "Housing Delivery PM pending", "inspector": "Independent Title/Site Inspector required", "reportingCycle": "Monthly after legal clearance", "lastInspection": "Not eligible yet", "nextReview": "Title verification"}, {"id": "manicaland-avocado-value-chain", "title": "Manicaland Avocado Value Chain Hub", "sector": "Agriculture & Export", "province": "Manicaland", "stage": "Investment Readiness", "status": "Published Summary", "budget": "US$950K", "readiness": 86, "risk": "Medium", "impact": "Export readiness, farmer aggregation, cold-chain improvements, and value-chain jobs.", "sponsor": "Eastern Highlands Grower Network", "summary": "A farmer-led aggregation and cold-chain programme designed to improve quality control and export access for avocado producers.", "timeline": "12–18 months", "jobs": "280 direct and seasonal roles", "capitalUse": "Packhouse upgrades, cold storage, aggregation logistics, certification support, digital traceability.", "documents": ["Sponsor profile received", "Export buyer interest logged", "Budget received", "Certification plan pending"], "updates": ["Readiness score improved after sponsor evidence update", "EOI window open for partner discussions only"], "scoreBreakdown": {"Documentation": 88, "Sponsor Capacity": 86, "Impact Logic": 90, "Legal Readiness": 78, "Financial Model": 87}, "manager": "Export Value Chain PM assigned", "inspector": "Agriculture Inspector assigned", "reportingCycle": "Monthly", "lastInspection": "Initial evidence review complete", "nextReview": "Cold-chain readiness review"}, {"id": "masvingo-rural-health-diagnostics", "title": "Masvingo Rural Health Diagnostics Network", "sector": "Health & Digital Services", "province": "Masvingo", "stage": "Screening", "status": "Completeness Check", "budget": "US$1.2M", "readiness": 69, "risk": "Medium", "impact": "Improved rural diagnostic access, referral speed, and health-data reporting capability.", "sponsor": "Community Health Innovation Partner", "summary": "A hub-and-spoke diagnostic service concept for rural clinics with digital reporting, sample logistics, and clinical governance controls.", "timeline": "18 months", "jobs": "85 clinical, logistics, and data roles", "capitalUse": "Diagnostic equipment, logistics, data platform configuration, training, quality assurance.", "documents": ["Clinical concept received", "Regulatory partner required", "Privacy assessment required", "Budget assumptions under review"], "updates": ["Health-data and patient privacy risks flagged for enhanced review"], "scoreBreakdown": {"Documentation": 70, "Sponsor Capacity": 66, "Impact Logic": 81, "Legal Readiness": 52, "Financial Model": 67}, "manager": "Health Programme PM pending", "inspector": "Clinical/Equipment Inspector pending", "reportingCycle": "Monthly after privacy review", "lastInspection": "Not yet inspected", "nextReview": "Regulatory review"}, {"id": "victoria-falls-tourism-smes", "title": "Victoria Falls Tourism SME Accelerator", "sector": "Tourism & SMEs", "province": "Matabeleland North", "stage": "Partner Review", "status": "Published Summary", "budget": "US$650K", "readiness": 82, "risk": "Medium", "impact": "SME formalization, youth employment, tourism supply-chain strengthening, and service-quality training.", "sponsor": "Tourism Enterprise Development Forum", "summary": "An SME support programme for tourism-linked enterprises including training, digital booking readiness, quality assurance, and market access.", "timeline": "12 months", "jobs": "300 SME-supported roles", "capitalUse": "Training, digital tools, market access events, business coaching, reporting and monitoring.", "documents": ["Programme plan received", "Partner letters received", "Monitoring framework drafted", "Funding partner model pending"], "updates": ["Partner onboarding materials prepared", "Impact reporting dashboard configured"], "scoreBreakdown": {"Documentation": 84, "Sponsor Capacity": 82, "Impact Logic": 89, "Legal Readiness": 74, "Financial Model": 79}, "manager": "SME Programme PM assigned", "inspector": "Impact Verification Inspector pending", "reportingCycle": "Monthly", "lastInspection": "Partner evidence reviewed", "nextReview": "Implementation readiness review"}];
function $(sel, root=document){return root.querySelector(sel)}
function $$(sel, root=document){return [...root.querySelectorAll(sel)]}
function today(){return new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}
function getSession(){try{return JSON.parse(localStorage.getItem('zpdfSession')||'null')}catch(e){return null}}
function setSession(user){localStorage.setItem('zpdfSession', JSON.stringify({...user, loginAt:new Date().toISOString()}))}
function clearSession(){localStorage.removeItem('zpdfSession')}
function showModal(title,message){const modal=$('#zpdfModal'); if(!modal){alert(message);return} $('#modalTitle').textContent=title; $('#modalMessage').innerHTML=message; modal.classList.add('open'); modal.setAttribute('aria-hidden','false')}
function closeModal(){const modal=$('#zpdfModal'); if(modal){modal.classList.remove('open'); modal.setAttribute('aria-hidden','true')}}
function initNav(){
  const submenuCloseTimers=new WeakMap();
  const path=(location.pathname.split('/').pop()||'index.html');
  $$('.nav a').forEach(a=>{
    const href=a.getAttribute('href');
    if(href===path || (href==='governance.html' && /policy|charter|terms|privacy|conduct|responsibilities|risk|complaints|accessibility|cookie|legal-compliance|non-binding|aml|conflict|content-publication|partner-governance|document-control/.test(path))) a.classList.add('active');
  });
  $$('.nav-group').forEach(group=>{
    if(group.querySelector('a.active')){
      const btn=group.querySelector('.nav-group-toggle');
      if(btn) btn.classList.add('active');
    }
    group.addEventListener('mouseenter',()=>{
      const oldTimer=submenuCloseTimers.get(group);
      if(oldTimer) clearTimeout(oldTimer);
      if(window.matchMedia('(min-width:1121px)').matches){
        $$('.nav-group.open').forEach(openGroup=>{ if(openGroup!==group) openGroup.classList.remove('open'); });
        group.classList.add('open');
      }
    });
    group.addEventListener('mouseleave',()=>{
      if(window.matchMedia('(min-width:1121px)').matches){
        const timer=setTimeout(()=>group.classList.remove('open'),220);
        submenuCloseTimers.set(group,timer);
      }
    });
  });
  const toggle=$('.nav-toggle'), nav=$('#primaryNav');
  if(toggle&&nav) toggle.addEventListener('click',()=>nav.classList.toggle('open'));
  $$('.nav-group-toggle').forEach(btn=>{
    btn.addEventListener('click',e=>{
      e.preventDefault();
      const group=btn.closest('.nav-group');
      if(!group) return;
      $$('.nav-group.open').forEach(openGroup=>{ if(openGroup!==group) openGroup.classList.remove('open'); });
      group.classList.toggle('open');
    });
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('.nav')) $$('.nav-group.open').forEach(group=>group.classList.remove('open'));
  });
  const session=getSession();
  const login=$('#loginLink'), logout=$('#logoutLink');
  if(session){ if(login){login.style.display='none'} if(logout){logout.style.display='inline-flex'} }
  else { if(login){login.style.display='flex'; login.textContent='Portal Login'; login.href='login.html'} if(logout){logout.style.display='none'} }
  $$('[data-logout]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault(); clearSession(); showModal('Logged out','You have been logged out of the portal.'); setTimeout(()=>{location.href='index.html'},650)}));
}
function initForms(){
  $$('form[data-form-type]').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const type=form.dataset.formType || 'Form';
      showModal(type+' submitted','Your information has been received for platform workflow review. Identity, privacy, audit and regulated-partner controls apply where relevant.');
      form.reset();
    });
  });
}
function initLogin(){
  const form=$('#loginForm'); if(!form) return;
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const username=$('#username').value.trim();
    const password=$('#password').value.trim();
    const user=ZPDF_USERS.find(u=>u.username.toLowerCase()===username.toLowerCase() && u.password===password);
    if(!user){ showModal('Login failed','Use one of the access profiles shown on this page.'); return; }
    setSession(user); showModal('Login successful',`Welcome, <strong>${user.name}</strong>. Role: <strong>${user.role}</strong>.`); setTimeout(()=>location.href='dashboard.html',750);
  });
  $$('[data-fill-login]').forEach(btn=>btn.addEventListener('click',()=>{const u=btn.dataset.user,p=btn.dataset.pass; $('#username').value=u; $('#password').value=p;}));
}


const PROJECT_IMAGE_MAP = {
  'solar-irrigation-midlands': 'assets/images/projects/project-energy-agriculture.webp',
  'bulawayo-water-resilience': 'assets/images/projects/project-water-sanitation.webp',
  'diaspora-housing-readiness': 'assets/images/projects/project-housing.webp',
  'manicaland-avocado-value-chain': 'assets/images/projects/project-agriculture-export.webp',
  'masvingo-rural-health-diagnostics': 'assets/images/projects/project-health-digital.webp',
  'victoria-falls-tourism-smes': 'assets/images/projects/project-tourism-smes.webp'
};
function projectImage(p){ return PROJECT_IMAGE_MAP[p.id] || 'assets/images/projects/project-default.webp'; }

function oversightHtml(p){return `<div class="card oversight-card"><h2>Oversight & Inspection</h2><p class="muted">Oversight status is shown to support transparency. Full inspection records remain restricted until approved for release.</p><div class="oversight-table"><div><span>Project Manager</span><strong>${p.manager}</strong></div><div><span>Project Inspector</span><strong>${p.inspector}</strong></div><div><span>Reporting Cycle</span><strong>${p.reportingCycle}</strong></div><div><span>Last Inspection</span><strong>${p.lastInspection}</strong></div><div><span>Next Review</span><strong>${p.nextReview}</strong></div></div></div>`}
function statusBadge(status){let cls=''; if(/pending|required|high/i.test(status)) cls='gold'; if(/rejected|high risk/i.test(status)) cls='red'; return `<span class="badge ${cls}">${status}</span>`}
function renderProjects(){
  const grid=$('#projectGrid'); if(!grid) return;
  const search=$('#projectSearch'), sector=$('#sectorFilter'), stage=$('#stageFilter'), risk=$('#riskFilter'), empty=$('#emptyProjects');
  function card(p){return `<article class="card project-card" data-sector="${p.sector}" data-stage="${p.stage}" data-risk="${p.risk}" data-text="${(p.title+' '+p.sector+' '+p.province+' '+p.summary).toLowerCase()}">
    <div class="project-top" style="background-image:linear-gradient(180deg,rgba(7,24,14,.02),rgba(7,24,14,.18)),url('${projectImage(p)}')"></div><div class="body"><div class="badge-row"><span class="badge">${p.sector}</span>${statusBadge(p.status)}<span class="badge black">${p.province}</span></div>
    <h3>${p.title}</h3><p class="muted">${p.summary}</p><div class="project-meta"><div><strong>Budget</strong>${p.budget}</div><div><strong>Stage</strong>${p.stage}</div><div><strong>Risk</strong>${p.risk}</div><div><strong>Readiness</strong>${p.readiness}%</div></div>
    <div><div class="small"><strong>Readiness score</strong></div><div class="readiness"><span style="width:${p.readiness}%"></span></div></div>
    <div class="project-actions"><a class="btn btn-primary" href="project-detail.html?id=${p.id}">View Project</a><a class="btn btn-light" href="eoi.html?project=${encodeURIComponent(p.title)}">Register Interest</a></div></div></article>`}
  const source=grid.dataset.limit ? ZPDF_PROJECTS.slice(0, parseInt(grid.dataset.limit,10)) : ZPDF_PROJECTS;
  grid.innerHTML=source.map(card).join('');
  function apply(){
    const q=(search?.value||'').toLowerCase(); const s=sector?.value||''; const st=stage?.value||''; const r=risk?.value||'';
    let count=0;
    $$('#projectGrid .project-card').forEach(el=>{
      const ok=(!q||el.dataset.text.includes(q))&&(!s||el.dataset.sector===s)&&(!st||el.dataset.stage===st)&&(!r||el.dataset.risk===r);
      el.style.display=ok?'flex':'none'; if(ok) count++;
    });
    if(empty) empty.classList.toggle('show',count===0);
  }
  [search,sector,stage,risk].filter(Boolean).forEach(el=>el.addEventListener('input',apply)); apply();
}
function renderProjectDetail(){
  const root=$('#projectDetail'); if(!root) return;
  const params=new URLSearchParams(location.search); const id=params.get('id') || ZPDF_PROJECTS[0].id; const p=ZPDF_PROJECTS.find(x=>x.id===id)||ZPDF_PROJECTS[0];
  document.title=p.title+' | Zimbabwe Projects & Development Forum';
  root.innerHTML=`<section class="page-hero visual-hero detail-visual-hero" style="--projectHero:url('${projectImage(p)}')"><div class="container"><div class="breadcrumbs"><a href="index.html">Home</a> / <a href="projects.html">Projects</a> / ${p.title}</div><div class="badge-row"><span class="badge">${p.sector}</span>${statusBadge(p.status)}<span class="badge black">${p.province}</span></div><h1>${p.title}</h1><p class="lead">${p.summary}</p></div></section>
  <section class="visual-break page-support-visual compact-visual"><div class="container"><figure class="wide-image-card"><img src="assets/images/site/governance-documents.webp" alt="Project evidence, documents and readiness materials are reviewed before structured participation." loading="lazy"><figcaption>Project evidence, documents and readiness materials are reviewed before structured participation.</figcaption></figure></div></section>
  <section class="section"><div class="container detail-grid"><div class="grid" style="gap:24px"><div class="card"><h2>Project Overview</h2><p>${p.summary}</p><div class="grid grid-3"><div class="stat"><strong>${p.budget}</strong><span>Capital estimate</span></div><div class="stat"><strong>${p.timeline}</strong><span>Indicative timeline</span></div><div class="stat"><strong>${p.readiness}%</strong><span>Readiness score</span></div></div></div><div class="card"><h2>Development Impact</h2><p>${p.impact}</p><p><strong>Expected employment:</strong> ${p.jobs}</p><p><strong>Use of capital:</strong> ${p.capitalUse}</p></div><div class="card"><h2>Documentation & Evidence</h2><div class="timeline">${p.documents.map(d=>`<div class="timeline-item"><strong>${d}</strong></div>`).join('')}</div></div><div class="card"><h2>Project Updates</h2><div class="timeline">${p.updates.map(d=>`<div class="timeline-item">${d}</div>`).join('')}</div></div>${oversightHtml(p)}</div>
  <aside class="sticky-side"><div class="card deep"><h2>Register Interest</h2><p class="muted">Submit a non-binding expression of interest. No payment or investment transaction is processed on this platform.</p><a class="btn btn-gold" href="eoi.html?project=${encodeURIComponent(p.title)}">Start EOI</a></div><div class="card" style="margin-top:18px"><h3>Readiness Breakdown</h3><div class="score-bars">${Object.entries(p.scoreBreakdown).map(([k,v])=>`<div class="score-line"><span>${k}</span><div class="bar"><span style="width:${v}%"></span></div><strong>${v}</strong></div>`).join('')}</div></div><div class="notice warning"><strong>Legal boundary</strong>This project page is a structured information summary only. It is not an offer to sell securities, investment advice, deposit-taking, remittance, escrow, or a guarantee of returns.</div></aside></div></section>`;
}
function renderDashboard(){
  const root=$('#dashboardRoot'); if(!root) return;
  const session=getSession();
  if(!session){root.innerHTML=`<div class="narrow"><div class="notice warning"><strong>Portal access required</strong>Please log in using an access profile to view dashboards.</div><a class="btn btn-primary" href="login.html">Go to Login</a></div>`; return;}
  const role=session.role;
  $('#dashName').textContent=session.name; $('#dashRole').textContent=role;
  $$('.role-card').forEach(card=>card.classList.toggle('show', card.dataset.role===role || card.dataset.role==='all'));
  const roleContent={
    'Administrator': `<div class="grid grid-3"><div class="card"><h3>User controls</h3><p class="muted">Manage platform access, project managers, project inspectors and reviewer assignments.</p><a class="btn btn-primary" href="admin-users.html">Open User Management</a></div><div class="card"><h3>Project controls</h3><p class="muted">Track stages, readiness, risk, oversight assignments and legal gates.</p><a class="btn btn-primary" href="admin-projects.html">Open Project Admin</a></div><div class="card"><h3>Legal gate</h3><p class="muted">Keep funding features disabled until regulated partner approval.</p><a class="btn btn-primary" href="legal.html">Open Legal Page</a></div></div>`,
    'Reviewer': `<div class="grid grid-3"><div class="card"><h3>Review queue</h3><p class="muted">4 projects require completeness checks or partner review.</p></div><div class="card"><h3>Evidence tasks</h3><p class="muted">Land/title, governance, AML and sponsor capacity evidence need verification.</p></div><div class="card"><h3>Oversight triggers</h3><p class="muted">Recommend project manager or inspector assignment for high-risk or pooled-funding projects.</p></div></div>`,
    'Project Manager': `<div class="grid grid-3"><div class="card"><h3>Assigned projects</h3><p class="muted">Coordinate milestones, sponsor updates and reporting cycles for approved projects.</p><a class="btn btn-primary" href="admin-projects.html">View Pipeline</a></div><div class="card"><h3>Milestone reporting</h3><p class="muted">Prepare progress summaries, delay notes, decision logs and escalation items.</p></div><div class="card"><h3>Sponsor coordination</h3><p class="muted">Request missing evidence and align sponsor updates with governance checkpoints.</p></div></div>`,
    'Project Inspector': `<div class="grid grid-3"><div class="card"><h3>Inspection queue</h3><p class="muted">Review site evidence, photos, invoices, permits and completion claims.</p><a class="btn btn-primary" href="admin-projects.html">View Projects</a></div><div class="card"><h3>Independence</h3><p class="muted">Declare conflicts before inspection assignments and keep records restricted.</p></div><div class="card"><h3>Exception reports</h3><p class="muted">Flag missing evidence, safety concerns, delays or possible misuse of funds.</p></div></div>`,
    'Diaspora Member': `<div class="grid grid-3"><div class="card"><h3>Followed projects</h3><p class="muted">Track project updates, impact reporting and approved oversight summaries.</p><a class="btn btn-primary" href="projects.html">Explore Projects</a></div><div class="card"><h3>Community interest</h3><p class="muted">Register non-binding interest in project categories and receive updates.</p><a class="btn btn-primary" href="eoi.html">Submit EOI</a></div><div class="card"><h3>Development themes</h3><p class="muted">Energy, agriculture, water, health, housing, tourism and SME development.</p></div></div>`,
    'Investor Applicant': `<div class="grid grid-3"><div class="card"><h3>Applicant profile</h3><p class="muted">Applicant access is subject to identity, suitability, securities and AML controls.</p></div><div class="card"><h3>EOI status</h3><p class="muted">Expressions of interest remain non-binding and do not create investment rights.</p><a class="btn btn-primary" href="eoi.html">Start EOI</a></div><div class="card"><h3>Oversight summaries</h3><p class="muted">View approved project oversight status when available.</p></div></div>`,
    'Project Sponsor': `<div class="grid grid-3"><div class="card"><h3>Submit project</h3><p class="muted">Create a structured project profile with sponsor evidence, budget, impact, risks and approvals.</p><a class="btn btn-primary" href="submit-project.html">Submit Project</a></div><div class="card"><h3>Readiness checklist</h3><p class="muted">Prepare governance documents, budgets, implementation plan, permits and due diligence evidence.</p></div><div class="card"><h3>Oversight response</h3><p class="muted">Respond to manager requests and inspection findings where assigned.</p></div></div>`,
    'Advisory Council Member': `<div class="grid grid-3"><div class="card"><h3>Strategy advisory</h3><p class="muted">Review development themes, partner opportunities and diaspora engagement priorities.</p><a class="btn btn-primary" href="governance-dashboard.html">Open Governance Dashboard</a></div><div class="card"><h3>Declarations</h3><p class="muted">Maintain annual conflict and confidentiality acknowledgements.</p></div><div class="card"><h3>Non-executive boundary</h3><p class="muted">Advisory participation does not create authority to bind the Forum or approve funds.</p></div></div>`,
    'Governance Committee Member': `<div class="grid grid-3"><div class="card"><h3>Committee assignments</h3><p class="muted">Access assigned committee actions, meeting records and policy work items.</p><a class="btn btn-primary" href="governance-dashboard.html">Open Governance Dashboard</a></div><div class="card"><h3>Policy review</h3><p class="muted">Support governance, legal, finance, technology or diaspora-engagement policy reviews.</p></div><div class="card"><h3>Decision records</h3><p class="muted">Committee recommendations must be documented and escalated for proper approval.</p></div></div>`,
    'Project Review Panel Member': `<div class="grid grid-3"><div class="card"><h3>Review assignments</h3><p class="muted">Assess sponsor submissions, evidence completeness, readiness and risk flags.</p><a class="btn btn-primary" href="governance-dashboard.html">Open Governance Dashboard</a></div><div class="card"><h3>Conflict check</h3><p class="muted">Declare conflicts before reviewing project records.</p></div><div class="card"><h3>Recommendations only</h3><p class="muted">Panel reviews inform decisions; no single reviewer approves projects alone.</p></div></div>`
  };
  $('#roleContent').innerHTML=roleContent[role]||roleContent['Diaspora Member'];
}

function renderGovernanceDashboard(){
  const root=$('#governanceDashboardRoot'); if(!root) return;
  const session=getSession();
  if(!session){root.innerHTML=`<div class="notice warning"><strong>Portal access required</strong>Please log in to view governance assignments, documents, declarations and action items.</div><a class="btn btn-primary" href="login.html">Go to Login</a>`; return;}
  const governanceRoles=['Administrator','Reviewer','Project Manager','Project Inspector','Advisory Council Member','Governance Committee Member','Project Review Panel Member'];
  const allowed=governanceRoles.includes(session.role);
  if(!allowed){root.innerHTML=`<div class="notice warning"><strong>Governance access not assigned</strong>Your current role is <strong>${session.role}</strong>. You may apply for governance participation or continue using your role dashboard.</div><div class="hero-actions"><a class="btn btn-primary" href="governance-application.html">Apply for Governance Participation</a><a class="btn btn-light" href="dashboard.html">Return to Role Dashboard</a></div>`; return;}
  root.innerHTML=`<div class="governance-dashboard-shell"><aside class="portal-side card deep"><span class="doc-label">Signed in</span><h2>${session.name}</h2><p class="muted">${session.role}</p><div class="cip-role-status"><strong>Governance status</strong><br/><span>Active demo access</span></div><div class="hero-actions"><a class="btn btn-gold" href="governance.html">Documents</a><a class="btn btn-light" href="governance-application.html">New Applicant Form</a></div></aside><section class="portal-main"><div class="grid grid-4 governance-kpis"><div class="kpi"><div class="num">4</div><div class="label">Action items</div></div><div class="kpi"><div class="num">2</div><div class="label">Declarations due</div></div><div class="kpi"><div class="num">6</div><div class="label">Projects in review</div></div><div class="kpi"><div class="num">0</div><div class="label">Funds approved</div></div></div><div class="grid grid-2"><div class="card"><h2>My governance workspace</h2><div class="action-list"><div><strong>Complete annual conflict declaration</strong><span>Required before project review work</span></div><div><strong>Review Governance Participation Terms</strong><span>Policy acknowledgement pending</span></div><div><strong>Attend committee orientation</strong><span>Scheduling required</span></div><div><strong>Confirm confidentiality undertaking</strong><span>Required for document access</span></div></div></div><div class="card"><h2>Role authority boundary</h2><p class="muted">This dashboard supports governance work. It does not authorize fund collection, investment solicitation, securities activity, remittance processing, custody, escrow or return promises.</p><div class="readiness-grid"><div class="readiness-item"><span>Project approvals</span><strong>Committee recommendation</strong></div><div class="readiness-item"><span>Fund activity</span><strong>Legal gate required</strong></div><div class="readiness-item"><span>Conflicts</span><strong>Declare before work</strong></div></div></div></div><div class="card"><h2>Governance assignments</h2><div class="table-wrap"><table><thead><tr><th>Area</th><th>Current item</th><th>Status</th><th>Next action</th></tr></thead><tbody><tr><td>Project Review</td><td>Solar irrigation sponsor evidence</td><td><span class="badge gold">In Review</span></td><td>Complete checklist</td></tr><tr><td>Committee</td><td>Capital formation policy update</td><td><span class="badge">Open</span></td><td>Provide comments</td></tr><tr><td>Oversight</td><td>Inspector independence declaration</td><td><span class="badge gold">Pending</span></td><td>Submit declaration</td></tr><tr><td>Records</td><td>Meeting minutes approval</td><td><span class="badge black">Scheduled</span></td><td>Review minutes</td></tr></tbody></table></div></div></section></div>`;
}

function renderTables(){
  const userBody=$('#userTableBody'); if(userBody){userBody.innerHTML=ZPDF_USERS.map(u=>{const privileged=['Administrator','Reviewer','Project Manager','Project Inspector','CIP Organizer','Advisory Council Member','Governance Committee Member','Project Review Panel Member'].includes(u.role); return `<tr><td><strong>${u.name}</strong><br><span class="small">${u.email}</span></td><td>${u.username}</td><td><span class="badge">${u.role}</span></td><td>${privileged?'Privileged':'Standard'}</td><td><span class="badge ${privileged?'gold':''}">${privileged?'MFA Required':'MFA Recommended'}</span></td><td><button class="btn btn-light" data-workflow-action>Review</button></td></tr>`}).join('')}
  const projectBody=$('#projectTableBody'); if(projectBody){projectBody.innerHTML=ZPDF_PROJECTS.map(p=>`<tr><td><strong>${p.title}</strong><br><span class="small">${p.sponsor}</span></td><td>${p.sector}</td><td>${p.stage}</td><td>${statusBadge(p.status)}</td><td>${p.readiness}%</td><td>${p.risk}</td><td><strong>${p.manager}</strong><br><span class="small">${p.inspector}</span></td><td><a class="btn btn-light" href="project-detail.html?id=${p.id}">Open</a></td></tr>`).join('')}
  $$('[data-workflow-action]').forEach(b=>b.addEventListener('click',()=>showModal('Workflow action','This workflow action is recorded for administrative review.')))
}
function initPrefill(){const params=new URLSearchParams(location.search); const project=params.get('project'); if(project&&$('#projectInterest')) $('#projectInterest').value=project;}
function initModals(){ $$('[data-close-modal]').forEach(b=>b.addEventListener('click',closeModal)); const m=$('#zpdfModal'); if(m) m.addEventListener('click',e=>{if(e.target===m) closeModal()}); }

function initDocumentViewer(){
  $$('.doc-viewer-link').forEach(link=>link.addEventListener('click',()=>{
    const title=link.textContent.replace(/^\s*\d+\s*/,'').trim();
    const heading=$('.viewer-toolbar h2'); if(heading) heading.textContent=title;
    const openBtn=$('.viewer-toolbar .btn'); if(openBtn) openBtn.href=link.getAttribute('href');
  }));
}

function init(){ $$('[data-today]').forEach(el=>el.textContent=today()); initNav(); initModals(); initForms(); initLogin(); renderProjects(); renderProjectDetail(); renderDashboard(); renderTables(); renderGovernanceDashboard(); initPrefill(); initDocumentViewer(); }
document.addEventListener('DOMContentLoaded', init);
