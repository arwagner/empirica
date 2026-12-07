import { add, X, type ChemExperiment } from './helpers'

/** Copper(II) ions are the solute: they are blue, so every dilution shows. */
const cu = (vessel: string, target: number) => ({ type: 'concentration' as const, vessel, species: 'Cu2+', min: target * 0.95, max: target * 1.05 })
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
