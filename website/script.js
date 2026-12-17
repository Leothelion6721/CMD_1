{
  const $ = id => document.getElementById(id);

  // Mobile menu
  const menuBtn = $('menuBtn'), links = $('navLinks');
  menuBtn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', e => {
    if (e.target.tagName === 'A') { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }
  });

  // Ligara routes (content from the Ligara deck)
  if ($('steps')) {
  const routes = {
    screen: {
      sub: 'Screening of compound libraries: from virtual molecules to a short list of validated hits.',
      steps: [
        ['Define target', '3D pocket from PDB or AlphaFold, plus known actives and assay data'],
        ['Custom library', '~1 billion purchasable or make-on-demand molecules'],
        ['Featurize', 'Molecules and pocket become fingerprints, graphs and 3D conformers'],
        ['AI scoring', 'ML models predict binding affinity and ADMET for every molecule', true],
        ['Rank and triage', 'Cluster for diversity; refine top picks with docking or free-energy methods'],
        ['Validate', 'Buy or synthesize top picks; confirm hits in biochemical assays']
      ],
      loop: '↺ Assay results retrain the model (active learning)',
      funnel: [['~1B', 'Virtual library, standardised'], ['~100M', 'Pass drug-likeness filters'], ['~100K', 'Top-scored by AI model'], ['~5K', 'Docked, refined, ADMET-checked'], ['~500', 'Clustered, chemist-reviewed'], ['~50', 'Confirmed in assays']],
      whyTitle: 'Why virtual screening',
      why: ['Screens ~1B molecules in weeks', 'Each assay round retrains and sharpens the model', 'Spend synthesis budget only on likely binders'],
      note: 'Funnel counts are illustrative; actual sizes depend on the target and the library.'
    },
    denovo: {
      sub: 'De novo design: from a target profile to novel, synthesizable molecules that did not exist before.',
      steps: [
        ['Set target profile', 'Pocket structure plus goals: potency, selectivity, ADMET and novelty'],
        ['Learn chemistry', 'Train generative models on millions of known molecules and bioactivity data'],
        ['Generate', 'Diffusion, transformer or graph models build new molecules in the pocket', true],
        ['Score and filter', 'Predict affinity, ADMET, synthesizability and novelty'],
        ['Optimize', 'Reinforcement and active learning steer designs toward the target profile'],
        ['Make and test', 'Plan synthesis routes, make top designs and test them in assays']
      ],
      loop: '↺ Design, make, test, analyze: assay data retrain the generator',
      funnel: [['~1M', 'Generated molecules'], ['~200K', 'Valid, novel, drug-like'], ['~10K', 'Predicted potent and selective'], ['~500', 'Synthesizable, ADMET-checked'], ['~30', 'Made and tested'], ['~5', 'Confirmed hits']],
      whyTitle: 'Why de novo design',
      why: ['Explores chemical space beyond existing libraries', 'Designs for several properties at once, not only binding', 'Creates novel structures with fresh patent potential'],
      note: 'Funnel counts are illustrative; actual sizes depend on the target and the models.'
    }
  };
  const widths = [100, 86, 72, 58, 44, 30];

  function showRoute(key) {
    const r = routes[key];
    $('routeSub').textContent = r.sub;
    $('steps').innerHTML = r.steps.map(([t, d, k]) => `<li${k ? ' class="key"' : ''}><b>${t}</b><span>${d}</span></li>`).join('');
    $('loop').textContent = r.loop;
    $('funnel').innerHTML = r.funnel.map(([n, l], i) => `<div class="frow"><div class="fbar" style="width:${widths[i]}%">${n}</div><span>${l}</span></div>`).join('');
    $('whyTitle').textContent = r.whyTitle;
    $('whyList').innerHTML = r.why.map(w => `<li>${w}</li>`).join('');
    $('funnelNote').textContent = r.note;
    const tabs = document.querySelector('.tabs');
    tabs.classList.toggle('denovo', key === 'denovo');
    $('tab-screen').setAttribute('aria-selected', key === 'screen');
    $('tab-denovo').setAttribute('aria-selected', key === 'denovo');
  }
  $('tab-screen').addEventListener('click', () => showRoute('screen'));
  $('tab-denovo').addEventListener('click', () => showRoute('denovo'));
  document.querySelector('.tabs').addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const next = document.activeElement.id === 'tab-screen' ? 'tab-denovo' : 'tab-screen';
      $(next).focus(); $(next).click();
    }
  });
  showRoute('screen');
  }

  // CorvixIQ (content from corvixiq.com)
  if ($('services')) {
  const services = [
    ['Decode', 'FASTQ files: process and analyze sequencing reads in a structured workflow'],
    ['Focus', 'One variant: investigate an alteration with its clinical context, classification and sources'],
    ['Spectrum', 'A VCF file: move from variant files to a set of findings you can investigate'],
    ['Expert', 'A genomic question: get evidence-grounded answers in conversation'],
    ['Reports', 'A clinical report: bring selected findings into a document your team can refine']
  ];
  $('services').innerHTML = services.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join('');
  const principles = [
    ['Deterministic', 'Classification follows fixed, versioned rules. The same variant and evidence lead to the same outcome, every time.'],
    ['Traceable', 'Each criterion keeps its decision path, data source and confidence notes, so every call can be followed back to its origin.'],
    ['Reviewable', 'Specialists see what was triggered, what needs manual review and what data was unavailable, and stay in control of what is reported.']
  ];
  $('principles').innerHTML = principles.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('');
  const trust = [
    ['HIPAA compliant', 'Encrypted storage and authenticated, time-limited sessions.'],
    ['Role-based access', 'Each team sees only the data its work requires.'],
    ['Audit trail', 'Reviews, changes and report decisions trace back to who made them and when.'],
    ['Cloud or local', 'Use the cloud workspace, or keep data on infrastructure you control.']
  ];
  $('trust').innerHTML = trust.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join('');
  $('sources').textContent = 'Evidence from ClinVar, ClinGen, gnomAD, dbNSFP, MANE, SpliceAI, REVEL, UniProt, Europe PMC and proprietary databases.';
  }

  // Ranking parameters
  if ($('params')) {
  const params = ['Blocking site', 'Interface geometry', 'Cross-model agreement', 'Selectivity risks', 'Solubility / stability', 'Chemistry / synthesis'];
  $('params').innerHTML = params.map((p, i) => `<li><i>${i + 1}</i>${p}</li>`).join('');
  }

  // Case-study ADME table (from the Ligara deck)
  if ($('admeRows')) {
  const adme = [
    ['ZINC90734156', 314.315, 1, 5, 95.46, 2.883, -5.428, 0],
    ['ZINC18266050', 326.394, 2, 6, 85.38, 2.407, -4.673, 0],
    ['ZINC69637670', 319.443, 1, 4, 100.0, 3.866, -4.138, 0],
    ['ZINC81848082', 354.448, 2, 5, 100.0, 3.595, -4.998, 0],
    ['ZINC75722198', 361.458, 2, 7, 87.35, 1.935, -3.606, 0],
    ['ZINC78956733', 339.314, 2, 3, 100.0, 4.076, -5.173, 0]
  ];
  const fmt = (v, i) => i === 4 ? v.toFixed(2) : String(v).replace('-', '−');
  $('admeRows').innerHTML = adme.map(r => `<tr>${r.map((v, i) => `<td${i === 7 ? ' class="good"' : ''}>${typeof v === 'number' ? fmt(v, i) : v}</td>`).join('')}</tr>`).join('');
  }

  // Contact form (no backend yet)
  if ($('contactForm')) {
  const form = $('contactForm'), status = $('formStatus');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    for (const f of form.querySelectorAll('[required]')) {
      const bad = !f.value.trim() || (f.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value));
      f.setAttribute('aria-invalid', bad);
      if (bad) ok = false;
    }
    if (!ok) {
      status.className = 'form-status err';
      status.textContent = 'Please fill in your name, a valid email and a message.';
      return;
    }
    // No backend: prepare an email in the visitor's mail app, like corvixiq.com does
    const v = id => $(id).value.trim();
    const to = v('cInterest').startsWith('CorvixIQ') ? 'sales@corvixiq.com' : 'support@precura.ai';
    const body = `Name: ${v('cName')}\nEmail: ${v('cEmail')}\nOrganisation: ${v('cOrg')}\nInterested in: ${v('cInterest')}\n\n${v('cMsg')}`;
    const href = `mailto:${to}?subject=${encodeURIComponent('Enquiry: ' + v('cInterest'))}&body=${encodeURIComponent(body)}`;
    status.className = 'form-status ok';
    status.innerHTML = '';
    status.append(`Your email to ${to} is ready. If your mail app didn't open, `);
    const a = document.createElement('a'); a.href = href; a.textContent = 'open it here';
    status.append(a, '.');
    location.href = href;
  });
  }

  $('year').textContent = new Date().getFullYear();
}
