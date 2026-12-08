import { add, X, type ChemExperiment } from './helpers'

/** Copper(II) ions are the solute: they are blue, so every dilution shows. */
const conc = (vessel: string, species: string, target: number) => ({ type: 'concentration' as const, vessel, species, min: target * 0.95, max: target * 1.05 })
const cu = (vessel: string, target: number) => conc(vessel, 'Cu2+', target)
const vol = (vessel: string, ml: number) => ({ type: 'volume' as const, vessel, min: ml * 0.97, max: ml * 1.03 })

export const makingSolutions: ChemExperiment = {
  id: 'making-solutions',
  domain: 'chemistry',
  title: 'Making solutions: molarity and dilution',
  summary: 'Weigh out a solid to hit an exact molarity, then dilute it tenfold, twice, the way every molecular biology protocol starts.',
  topics: ['moles', 'molarity', 'dilution', 'lab math'],
  difficulty: 'core',
  minutes: 10,
  station: 'wet-bench',
  hazards: [{ kind: 'irritant', note: 'Copper(II) sulfate is harmful if swallowed and irritates eyes: gloves and goggles' }],
  setup: {
    vessels: [
      { id: 'stock', kind: 'beaker-250', contents: [{ reagent: 'water', amount: 100 }] },
      { id: 'working', kind: 'beaker-100' },
      { id: 'tube', kind: 'test-tube' },
    ],
  },
  intro: X(
    'Almost every biology recipe says how strong a solution should be. Here you make a strong blue copper solution by weighing a solid, then make weaker ones by watering it down, and watch the blue fade.',
    'Molarity (M) is moles of solute per litre of solution. You will make a 0.10 M stock from a weighed solid, then use C₁V₁ = C₂V₂ to dilute it 10× and 10× again.',
    'n = m / M_r, c = n / V. Dilution conserves moles of solute, so C₁V₁ = C₂V₂. Use the formula weight of the form in the bottle: the blue crystals are CuSO₄·5H₂O (249.69 g/mol), not CuSO₄ (159.61 g/mol).',
  ),
  steps: [
    {
      instruction: 'The "stock" beaker holds 100 mL of water. Weigh in enough blue copper(II) sulfate crystals (CuSO₄·5H₂O, 249.69 g/mol) to make it 0.10 M. Work out the mass yourself.',
      action: [add('stock', 'cuso4-5h2o', 2.5)],
      check: cu('stock', 0.1),
      hint: 'Moles needed = 0.10 mol/L × 0.100 L. Mass = moles × 249.69 g/mol.',
      observation: 'The crystals dissolve into a clear, bright blue solution.',
      explanation: X(
        'You weighed just the right amount of crystals for the strength you wanted.',
        '0.10 M × 0.100 L = 0.010 mol; 0.010 mol × 249.69 g/mol ≈ 2.50 g.',
        'Using the anhydrous formula weight (159.61) would give 1.60 g and only 0.064 M: the five waters of crystallization weigh 36% of the crystal. Always read the formula weight off the bottle you are holding.',
      ),
    },
    {
      instruction: 'Make 50 mL of 0.010 M copper sulfate in the "working" beaker: pour in some stock, then top up with water.',
      action: [{ type: 'pour', from: 'stock', to: 'working', amount: 5 }, add('working', 'water', 45)],
      check: { type: 'all', checks: [cu('working', 0.01), vol('working', 50)] },
      hint: 'C₁V₁ = C₂V₂: V₁ = (0.010 M × 50 mL) / 0.10 M.',
      observation: 'A pale blue: the same copper, spread through ten times the volume.',
      explanation: X(
        'You watered it down ten times, so the blue is ten times fainter.',
        'V₁ = 0.010 × 50 / 0.10 = 5 mL of stock, plus 45 mL water: a 1:10 dilution.',
        'Moles are conserved: 5 mL × 0.10 M = 0.50 mmol, now in 50 mL → 0.010 M. Note "1:10" means 1 part in 10 total, i.e. 1 part stock + 9 parts diluent.',
      ),
    },
    {
      instruction: 'Now make 10 mL of 1.0 mM (0.0010 M) copper sulfate in the "tube" from your working solution.',
      action: [{ type: 'pour', from: 'working', to: 'tube', amount: 1 }, add('tube', 'water', 9)],
      check: { type: 'all', checks: [cu('tube', 0.001), vol('tube', 10)] },
      hint: '1.0 mM is a tenth of 0.010 M: take a tenth of the final volume from the working solution.',
      observation: 'Almost colorless. The copper is still there, just too dilute to see.',
      explanation: X(
        'Another tenfold watering down, so now it is a hundred times weaker than the stock.',
        '1 mL of 0.010 M + 9 mL water = 0.0010 M = 1 mM. Two 1:10 steps make a 1:100 serial dilution.',
        'Serial dilution keeps every transfer volume measurable: going 1:100 in one step from 10 mL would need a 0.1 mL transfer, where a small pipetting error is a large relative error.',
      ),
    },
  ],
  conclusion: X(
    'You made a solution of an exact strength, then made weaker copies of it. Biology recipes are mostly this.',
    'Mass from molarity (m = c·V·M_r), then dilutions from C₁V₁ = C₂V₂. These two calculations prepare nearly every buffer and reagent in a molecular biology lab.',
    'Stock solutions at 10× or 100× working strength save weighing and keep reagents stable; protocols assume you can move between them with C₁V₁ = C₂V₂ without thinking.',
  ),
  variations: [
    { prompt: 'Take the 0.10 M stock to the UV-vis spectrometer, then each dilution. How does absorbance change with each 1:10 step?' },
    { prompt: 'Make 100 mL of 0.10 M stock from the white anhydrous crystals instead. What mass do you need?', explanation: X('Less, because there is no water in it.', '0.010 mol × 159.61 g/mol ≈ 1.60 g.', 'Same moles of Cu²⁺, different formula weight.') },
  ],
}

export const tenTimesStocks: ChemExperiment = {
  id: 'ten-times-stocks',
  domain: 'chemistry',
  title: 'Stocks and working solutions: 10× to 1×',
  summary: 'Make a concentrated salt stock, then dilute it to working strength and below, the way labs keep their reagents.',
  topics: ['molarity', 'dilution', 'stock solutions', 'lab math'],
  difficulty: 'core',
  minutes: 8,
  station: 'wet-bench',
  hazards: [],
  setup: {
    vessels: [
      { id: 'stock', kind: 'beaker-100', contents: [{ reagent: 'water', amount: 50 }] },
      { id: 'working', kind: 'beaker-250' },
      { id: 'tube', kind: 'test-tube' },
    ],
  },
  intro: X(
    'Labs keep strong versions of their solutions on the shelf and water them down when needed. You will make a strong salt solution, then a normal-strength one from it.',
    'A 10× stock is ten times the working (1×) concentration. Here 1× is 0.10 M NaCl, so the 10× stock is 1.0 M.',
    'Stocks save weighing, take less shelf space and often keep better. Going from stock to working strength is always C₁V₁ = C₂V₂ with C₁/C₂ = the "×" factor.',
  ),
  steps: [
    {
      instruction: 'The "stock" beaker holds 50 mL of water. Weigh in sodium chloride (NaCl, 58.44 g/mol) to make a 10× stock of 1.0 M.',
      action: [add('stock', 'nacl', 2.922)],
      check: conc('stock', 'Na+', 1.0),
      hint: 'm = c × V × Mr, with V in litres (50 mL = 0.050 L).',
      observation: 'The salt dissolves completely; the solution stays clear.',
      explanation: X(
        'You made a strong salt solution to keep on the shelf.',
        '1.0 mol/L × 0.050 L × 58.44 g/mol = 2.92 g.',
        'Each NaCl formula unit gives one Na⁺ and one Cl⁻, so the solution is 1.0 M in each ion and 2.0 M in ions total.',
      ),
    },
    {
      instruction: 'Make 100 mL of 1× (0.10 M) NaCl in the "working" beaker from your stock.',
      action: [{ type: 'pour', from: 'stock', to: 'working', amount: 10 }, add('working', 'water', 90)],
      check: { type: 'all', checks: [conc('working', 'Na+', 0.1), vol('working', 100)] },
      hint: 'A 10× stock is diluted 1:10: one tenth of the final volume is stock.',
      observation: 'Clear, colorless and ten times weaker.',
      explanation: X(
        'One part stock, nine parts water.',
        '10 mL of 1.0 M + 90 mL water = 100 mL of 0.10 M.',
        'V₁ = C₂V₂/C₁ = 0.10 × 100 / 1.0 = 10 mL.',
      ),
    },
    {
      instruction: 'Make 10 mL of 25 mM NaCl in the "tube" from your 1× working solution.',
      action: [{ type: 'pour', from: 'working', to: 'tube', amount: 2.5 }, add('tube', 'water', 7.5)],
      check: { type: 'all', checks: [conc('tube', 'Na+', 0.025), vol('tube', 10)] },
      hint: 'Convert first: 0.10 M = 100 mM. Then V₁ = (25 mM × 10 mL) / 100 mM.',
      observation: 'Clear and colorless.',
      explanation: X(
        'A quarter as strong as the working solution.',
        '25 mM is a quarter of 100 mM: 2.5 mL working + 7.5 mL water.',
        'Mixed units are fine in C₁V₁ = C₂V₂ as long as both concentrations use the same unit (here mM).',
      ),
    },
  ],
  conclusion: X(
    'Strong stock on the shelf, weaker solutions made from it when needed.',
    '"10×" tells you the dilution factor to reach working strength. Every subsequent dilution is C₁V₁ = C₂V₂.',
    'Physiological saline is about 150 mM NaCl: the same arithmetic, scaled.',
  ),
  variations: [{ prompt: 'Make 50 mL of 2× from the 10× stock. How much stock do you need?' }],
}

export const countingIons: ChemExperiment = {
  id: 'counting-ions',
  domain: 'chemistry',
  title: 'Counting ions: calcium chloride',
  summary: 'One formula unit, three ions. Make a calcium chloride solution and dilute it to an exact chloride concentration.',
  topics: ['moles', 'ions', 'formula units', 'molarity'],
  difficulty: 'core',
  minutes: 6,
  station: 'wet-bench',
  hazards: [{ kind: 'irritant', note: 'Calcium chloride irritates eyes and gets hot as it dissolves' }],
  setup: {
    vessels: [
      { id: 'stock', kind: 'beaker-250', contents: [{ reagent: 'water', amount: 100 }] },
      { id: 'tube', kind: 'test-tube' },
    ],
  },
  intro: X(
    'Some salts break into more than two pieces in water. Calcium chloride breaks into three: one calcium and two chlorides.',
    'CaCl₂ → Ca²⁺ + 2 Cl⁻. A 0.10 M CaCl₂ solution is 0.10 M in Ca²⁺ and 0.20 M in Cl⁻.',
    'Molarity of an ion = molarity of the salt × that ion\'s count in the formula. This matters whenever a protocol cares about one ion, e.g. Mg²⁺ for enzymes or Cl⁻ for a channel.',
  ),
  steps: [
    {
      instruction: 'The "stock" beaker holds 100 mL of water. Weigh in anhydrous calcium chloride (CaCl₂, 110.98 g/mol) to make 0.10 M CaCl₂.',
      action: [add('stock', 'cacl2', 1.11)],
      check: conc('stock', 'Ca2+', 0.1),
      hint: 'm = c × V × Mr = 0.10 × 0.100 × 110.98.',
      observation: 'The solid dissolves and the beaker gets noticeably warm.',
      explanation: X(
        'You made the calcium chloride solution. It got warm because dissolving this salt gives off heat.',
        '0.010 mol × 110.98 g/mol = 1.11 g. The solution is 0.10 M Ca²⁺ and 0.20 M Cl⁻.',
        'ΔH(solution) of anhydrous CaCl₂ is strongly negative (~−83 kJ/mol): ion hydration releases more energy than breaking the lattice costs.',
      ),
    },
    {
      instruction: 'Make 10 mL in the "tube" whose CHLORIDE concentration is exactly 0.050 M.',
      action: [{ type: 'pour', from: 'stock', to: 'tube', amount: 2.5 }, add('tube', 'water', 7.5)],
      check: { type: 'all', checks: [conc('tube', 'Cl-', 0.05), vol('tube', 10)] },
      hint: 'What is the chloride concentration in the stock? Use that as C₁.',
      observation: 'Clear and colorless.',
      explanation: X(
        'The stock had twice as much chloride as calcium, so you needed less of it than you might think.',
        'Stock Cl⁻ = 0.20 M. V₁ = 0.050 × 10 / 0.20 = 2.5 mL, plus 7.5 mL water.',
        'If you used 0.10 M as C₁ you poured 5 mL and got 0.10 M Cl⁻: double the target. Always ask which entity a concentration refers to.',
      ),
    },
  ],
  conclusion: X(
    'One piece of calcium chloride makes three ions in water.',
    'Molarity of an ion = molarity of the salt × how many of that ion are in the formula.',
    'Total ion concentration (here 0.30 M for 0.10 M CaCl₂) is what drives osmosis, a later topic.',
  ),
  variations: [],
}

export const mixingSolutions: ChemExperiment = {
  id: 'mixing-solutions',
  domain: 'chemistry',
  title: 'Two solutes, one recipe',
  summary: 'Combine two stock solutions and water to hit a recipe with two concentrations at once, like a real buffer.',
  topics: ['molarity', 'dilution', 'recipes', 'lab math'],
  difficulty: 'core',
  minutes: 8,
  station: 'wet-bench',
  hazards: [],
  setup: {
    vessels: [
      { id: 'mix', kind: 'beaker-100' },
      { id: 'tube', kind: 'test-tube' },
    ],
  },
  intro: X(
    'Real recipes list several ingredients, each at its own strength. Here you mix two salts and water to get both right at once.',
    'Each solute gets diluted by everything else you add, not just by the water. Do C₁V₁ = C₂V₂ separately for each solute, with V₂ the final total volume.',
    'Recipes like "50 mM Tris, 150 mM NaCl, 1 mM EDTA" are made exactly this way from separate stocks.',
  ),
  steps: [
    {
      instruction: 'Make 50 mL in the "mix" beaker that is 0.020 M NaCl and 0.050 M KCl, using the 0.1 M bottles on the shelf and water.',
      action: [add('mix', 'nacl-0.1m', 10), add('mix', 'kcl-0.1m', 25), add('mix', 'water', 15)],
      check: { type: 'all', checks: [conc('mix', 'Na+', 0.02), conc('mix', 'K+', 0.05), vol('mix', 50)] },
      hint: 'NaCl: (0.020 × 50) / 0.1 mL. KCl: (0.050 × 50) / 0.1 mL. Water makes up the rest of the 50 mL.',
      observation: 'A clear, colorless solution of two salts.',
      explanation: X(
        'You worked out each salt separately, then filled up with water.',
        '10 mL NaCl stock + 25 mL KCl stock + 15 mL water = 50 mL.',
        'Chloride comes from both salts: 0.020 + 0.050 = 0.070 M Cl⁻.',
      ),
    },
    {
      instruction: 'Dilute your mix 1:5 into the "tube" to make 10 mL.',
      action: [{ type: 'pour', from: 'mix', to: 'tube', amount: 2 }, add('tube', 'water', 8)],
      check: { type: 'all', checks: [conc('tube', 'Na+', 0.004), conc('tube', 'K+', 0.01), vol('tube', 10)] },
      hint: '1:5 means 1 part in 5 total.',
      observation: 'Still clear and colorless.',
      explanation: X(
        'Both salts got five times weaker together.',
        '2 mL mix + 8 mL water. NaCl 0.020 → 4 mM; KCl 0.050 → 10 mM.',
        'Diluting a mixture scales every solute by the same factor; the ratio between them stays fixed.',
      ),
    },
  ],
  conclusion: X(
    'Each ingredient gets its own calculation, then water fills the rest.',
    'For multi-solute recipes: V(stock) = C(final) × V(final) / C(stock) for each solute; water = V(final) − sum of stocks.',
    'If the stock volumes add up to more than the final volume, the recipe is impossible from those stocks: you need more concentrated ones.',
  ),
  variations: [{ prompt: 'Could you make 50 mL of 0.08 M NaCl and 0.05 M KCl from these bottles? Why not?' }],
}

export const hydrateTwins: ChemExperiment = {
  id: 'hydrate-twins',
  domain: 'chemistry',
  title: 'Two bottles, one solution: hydrates',
  summary: 'Make the same copper sulfate solution from blue crystals and from white powder. Different masses, identical result.',
  topics: ['moles', 'molar mass', 'hydrates', 'molarity'],
  difficulty: 'core',
  minutes: 6,
  station: 'wet-bench',
  hazards: [{ kind: 'irritant', note: 'Copper(II) sulfate is harmful if swallowed and irritates eyes: gloves and goggles' }],
  setup: {
    vessels: [
      { id: 'from blue', kind: 'beaker-100', contents: [{ reagent: 'water', amount: 50 }] },
      { id: 'from white', kind: 'beaker-100', contents: [{ reagent: 'water', amount: 50 }] },
    ],
  },
  intro: X(
    'Copper sulfate comes as blue crystals or a white powder. The blue ones have water trapped inside, so you need more of them.',
    'CuSO₄·5H₂O (249.69 g/mol) and anhydrous CuSO₄ (159.61 g/mol) give the same Cu²⁺ per formula unit, but weigh differently.',
    'Equal moles, different masses. The formula weight on the bottle is what you weighed, water of crystallization included.',
  ),
  steps: [
    {
      instruction: 'Make "from blue" 0.20 M copper sulfate using the blue crystals (CuSO₄·5H₂O, 249.69 g/mol).',
      action: [add('from blue', 'cuso4-5h2o', 2.497)],
      check: cu('from blue', 0.2),
      hint: 'Moles = 0.20 × 0.050 L. Mass = moles × 249.69.',
      observation: 'A deep blue solution.',
      explanation: X('Blue crystals, blue solution.', '0.010 mol × 249.69 = 2.50 g.', 'The 5 waters per unit join the solvent: 0.05 mol H₂O ≈ 0.9 mL extra.'),
    },
    {
      instruction: 'Make "from white" the same 0.20 M using the white anhydrous powder (CuSO₄, 159.61 g/mol).',
      action: [add('from white', 'cuso4-anhydrous', 1.596)],
      check: cu('from white', 0.2),
      hint: 'Same moles as before, different molar mass.',
      observation: 'The white powder dissolves into the same blue, and the beaker warms up.',
      explanation: X(
        'White powder, but the solution is just as blue: the color comes from copper in water.',
        '0.010 mol × 159.61 = 1.60 g. Same moles of Cu²⁺, so the same color.',
        'Anhydrous CuSO₄ dissolves exothermically (it hydrates as it dissolves); the pentahydrate is already hydrated and dissolves slightly endothermically.',
      ),
    },
  ],
  conclusion: X(
    'Two different-looking bottles made the same solution, but you had to weigh different amounts.',
    'Moles decide the concentration; mass depends on which form you weigh. Read the formula weight off the bottle.',
    'The same trap appears with buffer salts sold as different hydrates (e.g. MgCl₂·6H₂O vs MgCl₂, Na₂HPO₄·7H₂O vs anhydrous).',
  ),
  variations: [{ prompt: 'Compare both beakers in the UV-vis spectrometer. Are the spectra the same?' }],
}
