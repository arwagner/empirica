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

export const percentSaline: ChemExperiment = {
  id: 'percent-saline',
  domain: 'chemistry',
  title: 'Percent solutions: saline',
  summary: 'Make 0.9% saline by mass per volume, then find its molarity. Two ways of saying how strong a solution is.',
  topics: ['mass concentration', 'molarity', 'percent w/v', 'lab math'],
  difficulty: 'core',
  minutes: 6,
  station: 'wet-bench',
  hazards: [],
  setup: {
    vessels: [
      { id: 'saline', kind: 'beaker-250', contents: [{ reagent: 'water', amount: 100 }] },
      { id: 'tube', kind: 'test-tube' },
    ],
  },
  intro: X(
    'Some recipes give strength as a percentage instead of molarity. Saline for drips is "0.9%". You will make it and work out what that is in moles.',
    '% w/v = grams of solute per 100 mL of solution. 0.9% w/v = 0.9 g per 100 mL = 9 g/L. Divide g/L by molar mass to get mol/L.',
    'Percent w/v is common for things with no single molar mass (agarose gels, BSA, detergents). For defined salts, convert to molarity: c = (g/L) / M_r.',
  ),
  steps: [
    {
      instruction: 'The "saline" beaker holds 100 mL of water. Weigh in sodium chloride (NaCl, 58.44 g/mol) to make 0.9% w/v saline.',
      action: [add('saline', 'nacl', 0.9)],
      check: conc('saline', 'Na+', 0.154),
      hint: '0.9% w/v means 0.9 g in every 100 mL.',
      observation: 'The salt dissolves; the solution stays clear.',
      explanation: X(
        'Percent is just grams per 100 mL, so you weighed 0.9 g.',
        '0.9 g / 58.44 g/mol = 0.0154 mol in 0.100 L = 0.154 M, i.e. 154 mM NaCl.',
        '"Normal saline" is about isotonic with blood: 154 mM NaCl gives ~308 mM of ions, close to plasma\'s ~290 mOsm/L.',
      ),
    },
    {
      instruction: 'Make 10 mL of half-strength (0.45%) saline in the "tube".',
      action: [{ type: 'pour', from: 'saline', to: 'tube', amount: 5 }, add('tube', 'water', 5)],
      check: { type: 'all', checks: [conc('tube', 'Na+', 0.077), vol('tube', 10)] },
      hint: 'Half strength is a 1:2 dilution: half the final volume is saline.',
      observation: 'Clear and colorless.',
      explanation: X(
        'Equal parts saline and water halves the strength.',
        '5 mL of 0.9% + 5 mL water = 0.45% w/v = 77 mM.',
        'C₁V₁ = C₂V₂ works for any concentration unit (%, g/L, M) as long as both sides use the same one.',
      ),
    },
  ],
  conclusion: X(
    'Percent tells you grams per 100 mL. Divide by molar mass to get molarity.',
    'g/L = % w/v × 10; mol/L = (g/L) / M_r.',
    'You will meet "1% agarose", "5% milk" and "0.1% SDS" in molecular biology: all w/v, all this arithmetic.',
  ),
  variations: [{ prompt: 'What percentage is 1.0 M NaCl?', explanation: X('About 6%.', '58.44 g/L = 5.84 g per 100 mL = 5.8% w/v.', 'Multiply M by M_r for g/L, divide by 10 for %.') }],
}

export const fixingSolutions: ChemExperiment = {
  id: 'fixing-solutions',
  domain: 'chemistry',
  title: 'Rescue jobs: too strong, too weak',
  summary: 'Two copper solutions came out wrong. Work out what to add to bring each to exactly 0.10 M, without starting over.',
  topics: ['molarity', 'dilution', 'moles', 'lab math'],
  difficulty: 'core',
  minutes: 8,
  station: 'wet-bench',
  hazards: [{ kind: 'irritant', note: 'Copper(II) sulfate is harmful if swallowed and irritates eyes: gloves and goggles' }],
  setup: {
    vessels: [
      { id: 'too strong', kind: 'beaker-100', contents: [{ reagent: 'cuso4-0.5m', amount: 15 }, { reagent: 'water', amount: 35 }] },
      { id: 'too weak', kind: 'beaker-100', contents: [{ reagent: 'cuso4-0.5m', amount: 5 }, { reagent: 'water', amount: 45 }] },
    ],
  },
  intro: X(
    'Two beakers of copper solution were meant to be 0.10 M but came out wrong. Fix each one: one needs water, the other needs more copper.',
    '"too strong" is 50 mL of 0.15 M. "too weak" is 50 mL of 0.050 M. Fix each with the fewest additions.',
    'Too strong: moles are fixed, so solve for the new volume (V₂ = C₁V₁ / C₂). Too weak: volume is (nearly) fixed, so solve for the missing moles and weigh them in.',
  ),
  steps: [
    {
      instruction: 'Bring "too strong" (50 mL of 0.15 M) to 0.10 M by adding water. How much?',
      action: [add('too strong', 'water', 25)],
      check: cu('too strong', 0.1),
      hint: 'Moles in the beaker don\'t change. What total volume holds them at 0.10 M?',
      observation: 'The blue pales slightly.',
      explanation: X(
        'Same copper, more water, weaker solution.',
        'n = 0.15 × 0.050 = 0.0075 mol. V₂ = 0.0075 / 0.10 = 0.075 L = 75 mL total, so add 25 mL.',
        'V₂ = C₁V₁ / C₂ gives the TOTAL volume. The common slip is adding V₂ itself (75 mL) instead of V₂ − V₁ (25 mL).',
      ),
    },
    {
      instruction: 'Bring "too weak" (50 mL of 0.050 M) to 0.10 M by weighing in blue crystals (CuSO₄·5H₂O, 249.69 g/mol). How much?',
      action: [add('too weak', 'cuso4-5h2o', 0.624)],
      check: cu('too weak', 0.1),
      hint: 'How many moles should 50 mL of 0.10 M hold? How many does it hold now?',
      observation: 'The crystals dissolve and the blue deepens.',
      explanation: X(
        'You topped up the copper to the amount the volume needs.',
        'Target 0.10 × 0.050 = 0.0050 mol; present 0.0025 mol; missing 0.0025 mol × 249.69 = 0.62 g.',
        'The crystals\' water adds ~0.2 mL, under 0.5% error. With bigger additions you would bring the volume up to the mark afterwards (that is what a volumetric flask is for).',
      ),
    },
  ],
  conclusion: X(
    'Too strong: add water. Too weak: add more solute.',
    'Every fix is bookkeeping on moles: n = c × V before, n = c × V after, then make up the difference.',
    'You can\'t dilute your way up. If a solution is too weak and you can\'t add solid, mix in a stronger stock and solve for the volume.',
  ),
  variations: [{ prompt: 'Fix "too weak" using the 0.5 M copper sulfate bottle instead of crystals. How much do you add?', explanation: X('About 6 mL.', '0.0025 + 0.5x = 0.10 (0.050 + x) → x = 0.00625 L ≈ 6.25 mL.', 'Adding a stock changes both moles and volume, so set up one equation in x.') }],
}

export const magnesiumForPcr: ChemExperiment = {
  id: 'magnesium-for-pcr',
  domain: 'chemistry',
  title: 'Magnesium for PCR: millimolar working stocks',
  summary: 'Dilute a 0.5 M magnesium stock to the 25 mM a PCR kit supplies, then to the 2 mM inside a reaction.',
  topics: ['millimolar', 'dilution', 'small volumes', 'lab math'],
  difficulty: 'core',
  minutes: 6,
  station: 'wet-bench',
  hazards: [],
  setup: {
    vessels: [
      { id: 'mg stock', kind: 'test-tube' },
      { id: 'reaction', kind: 'test-tube' },
    ],
  },
  intro: X(
    'The enzyme that copies DNA in PCR needs magnesium, but only a little. You will dilute a strong magnesium bottle down twice to the right amount.',
    'PCR kits supply 25 mM MgCl₂ or MgSO₄, used at ~2 mM in the reaction. Here you make both from the 0.5 M magnesium sulfate bottle.',
    'DNA polymerase needs Mg²⁺ at its active site; too little and it stalls, too much and it copies the wrong things. Real reactions are 50 µL (2 mM from 25 mM = 4 µL); here the volumes are scaled to mL so you can see them.',
  ),
  steps: [
    {
      instruction: 'Make 10 mL of 25 mM Mg²⁺ in "mg stock" from the 0.5 M magnesium sulfate bottle.',
      action: [add('mg stock', 'mgso4-0.5m', 0.5), add('mg stock', 'water', 9.5)],
      check: { type: 'all', checks: [conc('mg stock', 'Mg2+', 0.025), vol('mg stock', 10)] },
      hint: '0.5 M = 500 mM. V₁ = 25 mM × 10 mL / 500 mM.',
      observation: 'Clear and colorless.',
      explanation: X(
        'A small splash of the strong bottle, a lot of water.',
        'V₁ = 25 × 10 / 500 = 0.5 mL, plus 9.5 mL water: a 1:20 dilution.',
        'Shortcut: M × mL = mmol. 25 mM × 10 mL = 0.25 mmol; 0.25 mmol / 500 mM = 0.5 mL. No litres needed.',
      ),
    },
    {
      instruction: 'Make 10 mL of 2.0 mM Mg²⁺ in "reaction" from your 25 mM "mg stock".',
      action: [{ type: 'pour', from: 'mg stock', to: 'reaction', amount: 0.8 }, add('reaction', 'water', 9.2)],
      check: { type: 'all', checks: [conc('reaction', 'Mg2+', 0.002), vol('reaction', 10)] },
      hint: 'V₁ = 2.0 mM × 10 mL / 25 mM.',
      observation: 'Clear and colorless.',
      explanation: X(
        'Another dilution, down to what the enzyme likes.',
        '2 × 10 / 25 = 0.8 mL of 25 mM + 9.2 mL water.',
        'Scale down to a 50 µL PCR: 2 × 50 / 25 = 4 µL of 25 mM. The arithmetic is the same at every scale; only the pipette changes.',
      ),
    },
  ],
  conclusion: X(
    'Two dilutions took a strong bottle down to the small amount an enzyme needs.',
    'Keep every concentration in the same unit (mM here), and M × mL = mmol saves converting to litres.',
    'Overall dilution 500 mM → 2 mM is 250×. Doing it in two steps keeps every transfer a measurable volume.',
  ),
  variations: [{ prompt: 'A protocol wants 1.5 mM Mg²⁺ in 50 µL. How many µL of 25 mM do you add?', explanation: X('3 µL.', '1.5 × 50 / 25 = 3 µL.', 'µL × mM = nmol: 75 nmol needed, 25 nmol per µL.') }],
}

export const twofoldSeries: ChemExperiment = {
  id: 'twofold-series',
  domain: 'chemistry',
  title: 'A twofold dilution series',
  summary: 'Make a 1:2 serial dilution of copper sulfate, the ladder of standards you will measure in the next lesson.',
  topics: ['serial dilution', 'dilution', 'standards', 'lab math'],
  difficulty: 'core',
  minutes: 8,
  station: 'wet-bench',
  hazards: [{ kind: 'irritant', note: 'Copper(II) sulfate is harmful if swallowed and irritates eyes: gloves and goggles' }],
  setup: {
    vessels: [
      { id: 'A', kind: 'test-tube' },
      { id: 'B', kind: 'test-tube' },
      { id: 'C', kind: 'test-tube' },
    ],
  },
  intro: X(
    'You will make a row of copper solutions, each half as strong as the one before. The blue fades step by step.',
    'Tube A: 10 mL of 0.10 M from the 0.5 M bottle. Then B and C are each a 1:2 dilution of the tube before, 10 mL each.',
    'Twofold series give evenly spaced points on a log scale, used for standard curves and for finding the dilution where a signal fits a detector\'s range. Errors compound down the chain, so pipette carefully early.',
  ),
  steps: [
    {
      instruction: 'Make 10 mL of 0.10 M copper sulfate in tube A from the 0.5 M copper sulfate bottle.',
      action: [add('A', 'cuso4-0.5m', 2), add('A', 'water', 8)],
      check: { type: 'all', checks: [cu('A', 0.1), vol('A', 10)] },
      hint: 'V₁ = 0.10 × 10 / 0.5.',
      observation: 'A clear mid-blue.',
      explanation: X('A fifth of the bottle\'s strength.', '2 mL of 0.5 M + 8 mL water = 0.10 M: a 1:5 dilution.', 'This is the top standard of your series.'),
    },
    {
      instruction: 'Make tube B half the concentration of A, 10 mL in total.',
      action: [{ type: 'pour', from: 'A', to: 'B', amount: 5 }, add('B', 'water', 5)],
      check: { type: 'all', checks: [cu('B', 0.05), vol('B', 10)] },
      hint: '1:2 means 1 part in 2 total.',
      observation: 'Paler blue than A.',
      explanation: X('Half and half.', '5 mL of A + 5 mL water = 0.050 M. A keeps 5 mL at 0.10 M.', 'Taking from A doesn\'t change A\'s concentration, only its volume.'),
    },
    {
      instruction: 'Make tube C half the concentration of B, 10 mL in total.',
      action: [{ type: 'pour', from: 'B', to: 'C', amount: 5 }, add('C', 'water', 5)],
      check: { type: 'all', checks: [cu('C', 0.025), vol('C', 10)] },
      hint: 'Same move as before, from B this time.',
      observation: 'Paler still: a light sky blue.',
      explanation: X(
        'Each tube is half the last.',
        'C = 0.025 M = 25 mM. A : B : C = 4 : 2 : 1.',
        'After k twofold steps, c = c₀ / 2ᵏ. A tenfold series would be c₀ / 10ᵏ: pick the factor that spaces your points where you need them.',
      ),
    },
  ],
  conclusion: X(
    'Three tubes, each half as blue as the one before.',
    'A serial dilution repeats one dilution: c after k steps = c₀ / factorᵏ.',
    'Next lesson: put A, B and C in the UV-vis spectrometer. If absorbance halves each time too, you have found Beer–Lambert.',
  ),
  variations: [{ prompt: 'Add a tube D, half of C. What concentration is it, in mM?', explanation: X('12.5 mM.', '0.025 / 2 = 0.0125 M.', '0.10 / 2³.') }],
}
