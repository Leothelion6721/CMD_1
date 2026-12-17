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

  // Ranking parameters
  const params = ['Blocking site', 'Interface geometry', 'Cross-model agreement', 'Selectivity risks', 'Solubility / stability', 'Chemistry / synthesis'];
  $('params').innerHTML = params.map((p, i) => `<li><i>${i + 1}</i>${p}</li>`).join('');

  // Case-study ADME table (from the Ligara deck)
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

  // Contact form (no backend yet)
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
    status.className = 'form-status ok';
    status.textContent = 'Thanks! Your enquiry is ready. (This form isn\u2019t connected to an inbox yet, so nothing was sent.)';
  });

  $('year').textContent = new Date().getFullYear();
}
