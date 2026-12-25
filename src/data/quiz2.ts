import type { QuestionSolution } from '../types/quiz';

export const QUIZ_2_SOLUTIONS: QuestionSolution[] = [
  {
    id: 'q2-1',
    quiz: 'quiz2',
    number: 1,
    shortTitle: 'Bats & Rackets: Point H (100, 250)',
    topic: 'Feasibility & Efficiency',
    questionText:
      'Assume that a country produces bats and rackets using its only resource, i.e., labour and given technology. The production possibilities are given in the table. If the economy produces 100 bats and 250 rackets at point ‘H’, analyse graphically whether this combination is feasible and efficient.',
    verdictLabel: 'Feasible and Efficient',
    verdictTone: 'positive',
    verdictSummary:
      'Point H(100 bats, 250 rackets) lies directly on the straight-line PPF (Bat + Racket = 350), exactly midway between E(150, 200) and F(50, 300).',
    keyFormula: 'PPF Equation: Bats + Rackets = 350  ⇒  100 + 250 = 350 ✓',
    steps: [
      {
        heading: 'Check the shape and equation of the PPF',
        body: 'In every row of the table (note the jump from E to F skips Bat = 100), the sum of Bats and Rackets equals exactly 350. The opportunity cost is constant at 1 racket per bat, so the PPF is a straight line.',
        formula: 'Bats + Rackets = 350',
      },
      {
        heading: 'Locate point H(100, 250)',
        body: 'Compare E(150 bats, 200 rackets) and F(50 bats, 300 rackets). Their exact midpoint is ((150+50)/2, (200+300)/2) = (100, 250). Substituting into the equation confirms 100 + 250 = 350.',
      },
      {
        heading: 'Classify feasibility and efficiency',
        body: 'Because H lies ON the PPF frontier, it is attainable with available labour and technology (feasible) and leaves no labour idle or misallocated (efficient).',
      },
    ],
    table: {
      caption: 'Production Possibilities & Test Point H',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'bats', label: 'Bats (No.)', align: 'right' },
        { key: 'rackets', label: 'Rackets (No.)', align: 'right' },
        { key: 'sum', label: 'Bats + Rackets', align: 'right' },
      ],
      rows: [
        { point: 'A', bats: '350', rackets: '0', sum: '350' },
        { point: 'B', bats: '300', rackets: '50', sum: '350' },
        { point: 'C', bats: '250', rackets: '100', sum: '350' },
        { point: 'D', bats: '200', rackets: '150', sum: '350' },
        { point: 'E', bats: '150', rackets: '200', sum: '350' },
        { point: 'H (Test)', bats: '100', rackets: '250', sum: '350 (On PPF)' },
        { point: 'F', bats: '50', rackets: '300', sum: '350' },
        { point: 'G', bats: '0', rackets: '350', sum: '350' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Rackets',
      yLabel: 'Bats',
      xUnit: 'units',
      yUnit: 'units',
      xMax: 400,
      yMax: 400,
      shape: 'linear',
      points: [
        { label: 'A', x: 0, y: 350 },
        { label: 'B', x: 50, y: 300 },
        { label: 'C', x: 100, y: 250 },
        { label: 'D', x: 150, y: 200 },
        { label: 'E', x: 200, y: 150 },
        { label: 'F', x: 300, y: 50 },
        { label: 'G', x: 350, y: 0 },
      ],
      testPoint: {
        label: 'H',
        x: 250,
        y: 100,
        status: 'feasible-efficient',
        note: 'On frontier — feasible & efficient',
      },
      caption: 'Point H(250 rackets, 100 bats) falls precisely on the linear PPF between E and F.',
    },
    conclusion:
      'Point H (100 bats, 250 rackets) is both FEASIBLE and EFFICIENT because it lies directly on the Production Possibilities Frontier.',
  },
  {
    id: 'q2-2',
    quiz: 'quiz2',
    number: 2,
    shortTitle: 'Bats & Rackets: Point G (200, 200)',
    topic: 'Feasibility & Efficiency',
    questionText:
      'Assume that a country produces bats and rackets using its only resource, i.e., labour and given technology. The production possibilities are given in the table. If the economy produces 200 bats and 200 rackets at point ‘G’, analyse graphically whether this combination is feasible and efficient.',
    verdictLabel: 'Infeasible (Unattainable)',
    verdictTone: 'negative',
    verdictSummary:
      'Point G(200 bats, 200 rackets) lies far outside the concave PPF — producing 200 rackets alone uses 100% of labour, leaving 0 bats.',
    keyFormula: 'At Rackets = 200, max feasible Bats = 0  <  200 required ✗',
    steps: [
      {
        heading: 'Plot the concave PPF',
        body: 'Plot Rackets on the horizontal axis and Bats on the vertical axis using points A(0, 400) through F(200, 0). The PPF bends outward because opportunity cost increases from 0.625 to 3.75 bats per racket.',
      },
      {
        heading: 'Compare point G against the frontier',
        body: 'Point G requests 200 rackets and 200 bats. From row F, when all labour is devoted to producing 200 rackets, maximum possible bat production is 0 (not 200).',
      },
      {
        heading: 'Check feasibility and efficiency',
        body: 'Since G lies strictly outside (above and to the right of) the PPF, it cannot be produced with current labour and technology. Efficiency applies only to feasible combinations on the frontier.',
      },
    ],
    table: {
      caption: 'Production Possibilities & Test Point G',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'bats', label: 'Bats (No.)', align: 'right' },
        { key: 'rackets', label: 'Rackets (No.)', align: 'right' },
      ],
      rows: [
        { point: 'A', bats: '400', rackets: '0' },
        { point: 'B', bats: '375', rackets: '40' },
        { point: 'C', bats: '325', rackets: '80' },
        { point: 'D', bats: '250', rackets: '120' },
        { point: 'E', bats: '150', rackets: '160' },
        { point: 'F', bats: '0', rackets: '200' },
        { point: 'G (Test)', bats: '200', rackets: '200' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Rackets',
      yLabel: 'Bats',
      xUnit: 'units',
      yUnit: 'units',
      xMax: 250,
      yMax: 450,
      shape: 'concave',
      points: [
        { label: 'A', x: 0, y: 400 },
        { label: 'B', x: 40, y: 375 },
        { label: 'C', x: 80, y: 325 },
        { label: 'D', x: 120, y: 250 },
        { label: 'E', x: 160, y: 150 },
        { label: 'F', x: 200, y: 0 },
      ],
      testPoint: {
        label: 'G',
        x: 200,
        y: 200,
        status: 'infeasible',
        note: 'Outside frontier — unattainable',
      },
      caption: 'Point G(200 rackets, 200 bats) sits strictly outside the shaded feasible region.',
    },
    conclusion:
      'Point G (200 bats, 200 rackets) is INFEASIBLE (unattainable) given current labour and technology. It could only be reached through economic growth (more labour or better technology).',
  },
  {
    id: 'q2-3',
    quiz: 'quiz2',
    number: 3,
    shortTitle: 'Bats & Rackets: Point G (3000, 600)',
    topic: 'Feasibility & Efficiency',
    questionText:
      'Assume that a country produces bats and rackets using its only resource, i.e., labour and given technology. The production possibilities are given in the table. If the economy produces 3000 bats and 600 rackets at point ‘G’, analyse graphically whether this combination is feasible and efficient.',
    verdictLabel: 'Infeasible (Unattainable)',
    verdictTone: 'negative',
    verdictSummary:
      'When producing 3,000 bats (row C), the economy can make at most 450 rackets — so 600 rackets is 150 units beyond the frontier.',
    keyFormula: 'At Bats = 3,000, max Rackets = 450  <  600 required ✗',
    steps: [
      {
        heading: 'Plot the concave PPF',
        body: 'Plot Rackets on the horizontal axis and Bats on the vertical axis using points A(0, 5000) through F(750, 0). The PPF is concave because OC per racket rises from 4 to 20 bats.',
      },
      {
        heading: 'Compare point G to rows C and D',
        body: 'Row C shows that with 3,000 bats, maximum rackets = 450 (short by 150 rackets). Equivalently, row D shows that with 600 rackets, maximum bats = 2,000 (short by 1,000 bats).',
      },
      {
        heading: 'Classify point G',
        body: 'Point G(600, 3000) lies strictly outside the PPF frontier and is unattainable with current labour and technology.',
      },
    ],
    table: {
      caption: 'Production Possibilities & Test Point G',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'bats', label: 'Bats (No.)', align: 'right' },
        { key: 'rackets', label: 'Rackets (No.)', align: 'right' },
      ],
      rows: [
        { point: 'A', bats: '5,000', rackets: '0' },
        { point: 'B', bats: '4,000', rackets: '250' },
        { point: 'C', bats: '3,000', rackets: '450' },
        { point: 'D', bats: '2,000', rackets: '600' },
        { point: 'E', bats: '1,000', rackets: '700' },
        { point: 'F', bats: '0', rackets: '750' },
        { point: 'G (Test)', bats: '3,000', rackets: '600' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Rackets',
      yLabel: 'Bats',
      xUnit: 'units',
      yUnit: 'units',
      xMax: 850,
      yMax: 5500,
      shape: 'concave',
      points: [
        { label: 'A', x: 0, y: 5000 },
        { label: 'B', x: 250, y: 4000 },
        { label: 'C', x: 450, y: 3000 },
        { label: 'D', x: 600, y: 2000 },
        { label: 'E', x: 700, y: 1000 },
        { label: 'F', x: 750, y: 0 },
      ],
      testPoint: {
        label: 'G',
        x: 600,
        y: 3000,
        status: 'infeasible',
        note: 'Outside frontier — unattainable',
      },
      caption: 'Point G(600 rackets, 3,000 bats) lies clearly above the concave PPF.',
    },
    conclusion:
      'Point G (3,000 bats, 600 rackets) is INFEASIBLE (unattainable) because it lies outside the economy’s current PPF.',
  },
  {
    id: 'q2-4',
    quiz: 'quiz2',
    number: 4,
    shortTitle: 'Bats & Rackets: Point G (250, 125)',
    topic: 'Feasibility & Efficiency',
    questionText:
      'Assume that a country produces bats and rackets using its only resource, i.e., labour and given technology. The production possibilities are given in the table. If the economy produces 250 bats and 125 rackets at point ‘G’, analyse graphically whether this combination is feasible and efficient.',
    verdictLabel: 'Feasible and Efficient',
    verdictTone: 'positive',
    verdictSummary:
      'Point G(250 bats, 125 rackets) lies directly on the straight-line PPF (0.5 × Bats + Rackets = 250), exactly midway between C(200, 150) and D(300, 100).',
    keyFormula: 'PPF Equation: Rackets = 250 − 0.5 × Bats  ⇒  250 − 125 = 125 ✓',
    steps: [
      {
        heading: 'Determine the PPF shape and slope',
        body: 'Every time Bats rise by +100, Rackets fall by exactly −50. Opportunity cost is constant at 0.5 rackets per bat (or 2 bats per racket), giving a straight-line PPF.',
        formula: 'Rackets = 250 − 0.5 × Bats',
      },
      {
        heading: 'Test point G(250, 125)',
        body: 'Plug Bats = 250 into the PPF equation: Rackets = 250 − 0.5(250) = 125. Visually, G is the exact midpoint of segment CD joining (200, 150) and (300, 100).',
      },
      {
        heading: 'Classify point G',
        body: 'Since G lies ON the frontier, the economy uses 100% of its labour efficiently to reach a feasible combination.',
      },
    ],
    table: {
      caption: 'Production Possibilities & Test Point G',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'bats', label: 'Bats (No.)', align: 'right' },
        { key: 'rackets', label: 'Rackets (No.)', align: 'right' },
        { key: 'check', label: '0.5·Bats + Rackets', align: 'right' },
      ],
      rows: [
        { point: 'A', bats: '0', rackets: '250', check: '250' },
        { point: 'B', bats: '100', rackets: '200', check: '250' },
        { point: 'C', bats: '200', rackets: '150', check: '250' },
        { point: 'G (Test)', bats: '250', rackets: '125', check: '250 (On PPF)' },
        { point: 'D', bats: '300', rackets: '100', check: '250' },
        { point: 'E', bats: '400', rackets: '50', check: '250' },
        { point: 'F', bats: '500', rackets: '0', check: '250' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Bats',
      yLabel: 'Rackets',
      xUnit: 'units',
      yUnit: 'units',
      xMax: 550,
      yMax: 300,
      shape: 'linear',
      points: [
        { label: 'A', x: 0, y: 250 },
        { label: 'B', x: 100, y: 200 },
        { label: 'C', x: 200, y: 150 },
        { label: 'D', x: 300, y: 100 },
        { label: 'E', x: 400, y: 50 },
        { label: 'F', x: 500, y: 0 },
      ],
      testPoint: {
        label: 'G',
        x: 250,
        y: 125,
        status: 'feasible-efficient',
        note: 'On frontier — feasible & efficient',
      },
      caption: 'Point G(250 bats, 125 rackets) lies exactly on the linear frontier between C and D.',
    },
    conclusion:
      'Point G (250 bats, 125 rackets) is both FEASIBLE and EFFICIENT because it lies precisely on the Production Possibilities Frontier.',
  },
  {
    id: 'q2-5',
    quiz: 'quiz2',
    number: 5,
    shortTitle: 'Bats & Rackets: Point G (1200, 1500)',
    topic: 'Feasibility & Efficiency',
    questionText:
      'Assume that a country produces bats and rackets using its only resource, i.e., labour and given technology. The production possibilities are given in the table. If the economy produces 1200 bats and 1500 rackets at point ‘G’, analyse graphically whether this combination is feasible and efficient.',
    verdictLabel: 'Infeasible (Unattainable)',
    verdictTone: 'negative',
    verdictSummary:
      'Point G(1,200 bats, 1,500 rackets) lies far outside the concave PPF — producing 1,500 rackets leaves zero labour for bats.',
    keyFormula: 'At Rackets = 1,500, max feasible Bats = 0  <  1,200 required ✗',
    steps: [
      {
        heading: 'Plot the concave PPF',
        body: 'Plot Rackets on the horizontal axis and Bats on the vertical axis using points A(0, 2500) through F(1500, 0). The PPF bends outward because OC per racket rises from 1.0 to 5.0 bats.',
      },
      {
        heading: 'Compare point G to row F',
        body: 'Row F shows that maximum racket production is 1,500 — achievable only when bat production is 0. Point G asks for 1,200 bats at the same time.',
      },
      {
        heading: 'Classify point G',
        body: 'Point G(1500, 1200) sits strictly outside the feasible region, making it unattainable with existing labour and technology.',
      },
    ],
    table: {
      caption: 'Production Possibilities & Test Point G',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'bats', label: 'Bats (No.)', align: 'right' },
        { key: 'rackets', label: 'Rackets (No.)', align: 'right' },
      ],
      rows: [
        { point: 'A', bats: '2,500', rackets: '0' },
        { point: 'B', bats: '2,000', rackets: '500' },
        { point: 'C', bats: '1,500', rackets: '900' },
        { point: 'D', bats: '1,000', rackets: '1,200' },
        { point: 'E', bats: '500', rackets: '1,400' },
        { point: 'F', bats: '0', rackets: '1,500' },
        { point: 'G (Test)', bats: '1,200', rackets: '1,500' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Rackets',
      yLabel: 'Bats',
      xUnit: 'units',
      yUnit: 'units',
      xMax: 1700,
      yMax: 2800,
      shape: 'concave',
      points: [
        { label: 'A', x: 0, y: 2500 },
        { label: 'B', x: 500, y: 2000 },
        { label: 'C', x: 900, y: 1500 },
        { label: 'D', x: 1200, y: 1000 },
        { label: 'E', x: 1400, y: 500 },
        { label: 'F', x: 1500, y: 0 },
      ],
      testPoint: {
        label: 'G',
        x: 1500,
        y: 1200,
        status: 'infeasible',
        note: 'Outside frontier — unattainable',
      },
      caption: 'Point G(1,500 rackets, 1,200 bats) lies well beyond the economy’s PPF.',
    },
    conclusion:
      'Point G (1,200 bats, 1,500 rackets) is INFEASIBLE (unattainable) under current labour and technology.',
  },
  {
    id: 'q2-6',
    quiz: 'quiz2',
    number: 6,
    shortTitle: 'Can an IC be a vertical straight line?',
    topic: 'Indifference Curves',
    questionText:
      '“An indifference curve can be a vertical straight line.” Do you agree with this statement? Justify your answer with the help of a suitable diagram.',
    verdictLabel: 'Disagree (False for Standard Goods)',
    verdictTone: 'negative',
    verdictSummary:
      'Under monotonic preferences (“more is better”), a vertical line cannot be an indifference curve because higher bundles contain strictly more of Good Y without sacrificing any Good X.',
    keyFormula: 'B(X₀, Y₂) has same X and Y₂ > Y₁  ⇒  B ≻ A  (cannot be A ~ B)',
    steps: [
      {
        heading: 'State your position',
        body: 'Do not agree (Disagree). Under standard consumer theory (monotonic preferences / non-satiation for both goods), an indifference curve must slope downward — it cannot be vertical.',
      },
      {
        heading: 'Construct the contradiction on the diagram',
        body: 'Pick two bundles on the supposed vertical line: A(X₀, Y₁) and B(X₀, Y₂) with Y₂ > Y₁. By definition of an indifference curve, the consumer must be indifferent between A and B (A ~ B).',
      },
      {
        heading: 'Apply monotonicity',
        body: 'Bundle B contains the exact same quantity of Good X as A, and strictly more of Good Y. When “more is better”, a rational consumer strictly prefers B to A (B ≻ A).',
      },
      {
        heading: 'Note the special exception',
        body: 'An indifference curve can only be vertical in the extreme special case where Good Y is a “neutral good” (gives zero extra satisfaction, so the consumer cares only about Good X).',
      },
    ],
    diagram: {
      kind: 'ic-proof',
      proofType: 'vertical',
      xLabel: 'Good X',
      yLabel: 'Good Y',
      caption: 'Bundle B has the same X₀ and strictly more Good Y (Y₂ > Y₁) than A, violating equal satisfaction.',
    },
    conclusion:
      'Disagree. Because bundle B strictly dominates bundle A under monotonic preferences, a vertical line cannot represent equal utility for two normal goods.',
  },
  {
    id: 'q2-7',
    quiz: 'quiz2',
    number: 7,
    shortTitle: 'IC cannot be a horizontal straight line',
    topic: 'Indifference Curves',
    questionText:
      '“An indifference curve cannot be a horizontal straight line.” Do you agree with this statement? Justify your answer with the help of a suitable diagram.',
    verdictLabel: 'Agree (True for Standard Goods)',
    verdictTone: 'positive',
    verdictSummary:
      'Under monotonic preferences, moving right along a horizontal line gives strictly more of Good X with no loss of Good Y, so satisfaction must rise rather than remain constant.',
    keyFormula: 'B(X₂, Y₀) has same Y and X₂ > X₁  ⇒  B ≻ A  (violates A ~ B)',
    steps: [
      {
        heading: 'State your position',
        body: 'Agree. Under the standard assumption of monotonic preferences for both goods, an indifference curve cannot be a horizontal straight line — it must slope downward.',
      },
      {
        heading: 'Compare two bundles on a horizontal line',
        body: 'Consider A(X₁, Y₀) and B(X₂, Y₀) where X₂ > X₁. Both bundles contain the exact same quantity of Good Y, while B contains more of Good X.',
      },
      {
        heading: 'Apply monotonicity',
        body: 'Since more of a good raises utility, the consumer strictly prefers B to A (B ≻ A). Thus A and B cannot give equal satisfaction and cannot lie on the same indifference curve.',
      },
      {
        heading: 'Note the special exception',
        body: 'The only exception is when Good X is a “neutral good” providing zero additional utility.',
      },
    ],
    diagram: {
      kind: 'ic-proof',
      proofType: 'horizontal',
      xLabel: 'Good X',
      yLabel: 'Good Y',
      caption: 'Bundle B provides strictly more Good X (X₂ > X₁) with unchanged Good Y, so B ≻ A.',
    },
    conclusion:
      'Agree. Because higher quantities of Good X increase utility while Good Y stays unchanged, an indifference curve cannot be horizontal for two desirable goods.',
  },
  {
    id: 'q2-8',
    quiz: 'quiz2',
    number: 8,
    shortTitle: 'Can two indifference curves cross?',
    topic: 'Indifference Curves',
    questionText:
      '“Two indifference curves cross each other.” Do you agree with this statement? Justify your answer with the help of a suitable diagram.',
    verdictLabel: 'Disagree (Impossible by Transitivity & Monotonicity)',
    verdictTone: 'negative',
    verdictSummary:
      'If two indifference curves intersected, transitivity would force the consumer to be indifferent between two bundles where one strictly dominates the other — a logical contradiction.',
    keyFormula: 'A ~ B and A ~ C ⇒ B ~ C, contradicting C ≻ B!',
    steps: [
      {
        heading: 'Assume intersection for contradiction',
        body: 'Suppose IC₁ and IC₂ cross at point A. Select point B on IC₁ and point C on IC₂ directly above B (same Good X, strictly more Good Y).',
      },
      {
        heading: 'Apply the definition of an indifference curve',
        body: 'Since A and B both lie on IC₁, the consumer is indifferent between them: A ~ B. Since A and C both lie on IC₂, A ~ C.',
      },
      {
        heading: 'Apply transitivity',
        body: 'By transitivity of preferences (if A ~ B and A ~ C, then B ~ C), the consumer must get the same satisfaction from B and C.',
      },
      {
        heading: 'Derive the contradiction via monotonicity',
        body: 'However, bundle C contains the same Good X as B and strictly more Good Y (YC > YB). By monotonicity, C must be strictly preferred to B (C ≻ B). This contradicts B ~ C.',
      },
    ],
    diagram: {
      kind: 'ic-proof',
      proofType: 'crossing',
      xLabel: 'Good X',
      yLabel: 'Good Y',
      caption: 'At the right of crossing point A, C sits vertically above B (same X, more Y), creating a logical contradiction.',
    },
    conclusion:
      'Disagree. Two indifference curves representing rational, monotonic, and transitive preferences can never intersect each other.',
  },
  {
    id: 'q2-9',
    quiz: 'quiz2',
    number: 9,
    shortTitle: 'Is an IC bowed outward?',
    topic: 'Indifference Curves',
    questionText:
      '“An indifference curve bowed outward.” Do you agree with this statement? Justify your answer with the help of a suitable diagram.',
    verdictLabel: 'Disagree — Bowed Inward (Convex to Origin)',
    verdictTone: 'negative',
    verdictSummary:
      'Standard indifference curves are bowed inward (convex to the origin) due to diminishing Marginal Rate of Substitution (MRS) and preference for balanced averages over extremes.',
    keyFormula: 'MRSₓᵧ = |ΔY / ΔX| diminishes as X increases',
    steps: [
      {
        heading: 'State the correct shape',
        body: 'Disagree. Standard indifference curves are bowed INWARD (convex to the origin), not bowed outward (concave to the origin).',
      },
      {
        heading: 'Diminishing Marginal Rate of Substitution (MRS)',
        body: 'When a consumer has abundant Good Y and very little Good X, they are willing to give up many units of Y to get one more X (high MRS). Once they already have lots of X, they are willing to give up far less Y for another X (low MRS).',
      },
      {
        heading: 'Why bowed outward violates typical preferences',
        body: 'On a bowed-outward (concave) curve, a balanced midpoint M between two extreme bundles A and B lies BELOW the curve — implying the consumer prefers extremes over variety. In reality, consumers normally prefer averages to extremes.',
      },
    ],
    diagram: {
      kind: 'ic-proof',
      proofType: 'bowed-out',
      xLabel: 'Good X',
      yLabel: 'Good Y',
      caption: 'Compare the valid convex IC (solid blue) against the invalid bowed-out curve (dashed red).',
    },
    conclusion:
      'Disagree. Because of diminishing MRS and preference for balanced consumption bundles, indifference curves are bowed inward (convex), not outward.',
  },
  {
    id: 'q2-10',
    quiz: 'quiz2',
    number: 10,
    shortTitle: 'Lower IC preferred to higher IC?',
    topic: 'Indifference Curves',
    questionText:
      '“A lower indifference curve is preferred to higher one”. Do you agree with this statement? Justify your answer with the help of a suitable diagram.',
    verdictLabel: 'Disagree — Higher IC Is Preferred',
    verdictTone: 'negative',
    verdictSummary:
      'A higher indifference curve (further from the origin) represents strictly more of both goods and therefore a higher level of consumer satisfaction.',
    keyFormula: 'IC₃ ≻ IC₂ ≻ IC₁  (further from origin = higher utility)',
    steps: [
      {
        heading: 'State your position',
        body: 'Disagree. A higher indifference curve is always preferred to a lower one, not the other way around.',
      },
      {
        heading: 'Compare bundles across curves',
        body: 'Draw an upward-sloping ray from the origin intersecting IC₁ at A and IC₂ at B (where IC₂ lies above and to the right of IC₁).',
      },
      {
        heading: 'Apply monotonicity',
        body: 'Bundle B contains strictly more of both Good X and Good Y than bundle A (XB > XA and YB > YA). Under “more is better”, B ≻ A, so every bundle on IC₂ yields higher total utility than every bundle on IC₁.',
      },
    ],
    diagram: {
      kind: 'ic-proof',
      proofType: 'higher-lower',
      xLabel: 'Good X',
      yLabel: 'Good Y',
      caption: 'Bundle B on IC₂ contains more of both goods than A on IC₁, proving IC₂ is preferred to IC₁.',
    },
    conclusion:
      'Disagree. Higher indifference curves represent greater consumption of goods and strictly higher satisfaction than lower ones.',
  },
  {
    id: 'q2-11',
    quiz: 'quiz2',
    number: 11,
    shortTitle: 'Budget constraint: Notebook price falls',
    topic: 'Budget Constraints',
    questionText:
      'A student has ₹400 to spend on notebooks and pens. The price of a notebook and a pen is ₹100 and ₹20 respectively. If the price of a notebook falls to ₹80, keeping the student’s income and the price of pens constant, analyse its impact on the budget constraint by drawing a suitable diagram. Measure pen on the horizontal axis.',
    verdictLabel: 'Outward Pivot on Notebook (Y) Axis',
    verdictTone: 'positive',
    verdictSummary:
      'Max pens stays fixed at 20 on the horizontal axis, while max notebooks rises from 4 to 5 on the vertical axis. Slope steepens from −0.20 to −0.25.',
    keyFormula: 'BC₁: 20·Pen + 100·Notebook = 400   →   BC₂: 20·Pen + 80·Notebook = 400',
    steps: [
      {
        heading: 'Compute initial budget line intercepts (BC₁)',
        body: 'With income M = ₹400, P_pen = ₹20, and P_notebook = ₹100:',
        formula: 'X-int (Pens) = 400/20 = 20  |  Y-int (Notebooks) = 400/100 = 4  |  Slope = −20/100 = −0.20',
      },
      {
        heading: 'Compute new budget line intercepts (BC₂)',
        body: 'When P_notebook drops to ₹80 (income and P_pen unchanged):',
        formula: 'X-int (Pens) = 400/20 = 20  |  Y-int (Notebooks) = 400/80 = 5   |  Slope = −20/80 = −0.25',
      },
      {
        heading: 'Analyse the graphical impact',
        body: 'The budget constraint pivots/rotates outward around the fixed horizontal intercept (20 pens). The vertical intercept jumps from 4 to 5 notebooks, making the line steeper and expanding the student’s affordable set.',
      },
    ],
    table: {
      caption: 'Budget Line Comparison (Income = ₹400)',
      columns: [
        { key: 'state', label: 'Budget Line', align: 'left' },
        { key: 'pPen', label: 'P(Pen)', align: 'right' },
        { key: 'pNote', label: 'P(Notebook)', align: 'right' },
        { key: 'xInt', label: 'Max Pens (X)', align: 'right' },
        { key: 'yInt', label: 'Max Notebooks (Y)', align: 'right' },
        { key: 'slope', label: 'Slope (−Px/Py)', align: 'right' },
      ],
      rows: [
        { state: 'BC₁ (Initial)', pPen: '₹20', pNote: '₹100', xInt: '20', yInt: '4', slope: '−0.20' },
        { state: 'BC₂ (New)', pPen: '₹20', pNote: '₹80', xInt: '20', yInt: '5', slope: '−0.25' },
      ],
    },
    diagram: {
      kind: 'budget',
      xLabel: 'Pens',
      yLabel: 'Notebooks',
      xUnit: 'pens',
      yUnit: 'notebooks',
      incomeInitial: 400,
      incomeNew: 400,
      pxInitial: 20,
      pyInitial: 100,
      pxNew: 20,
      pyNew: 80,
      xMax: 24,
      yMax: 6,
      caption: 'The pen intercept stays fixed at 20 while the notebook intercept rotates outward from 4 to 5.',
    },
    conclusion:
      'A fall in the price of notebooks rotates the budget line outward around (20, 0), expanding purchasing power up to 5 notebooks and steepening the slope from −0.20 to −0.25.',
  },
  {
    id: 'q2-12',
    quiz: 'quiz2',
    number: 12,
    shortTitle: 'Budget constraint: Shirt price rises',
    topic: 'Budget Constraints',
    questionText:
      'A consumer utilises all his income of ₹15,000 and purchases shirt and shoes. A shirt costs ₹1,000 per litre and shoes costs ₹1,500 per pair. If the price of a shirt increases to ₹1,500 per litre, keeping the consumer’s income and the price of shoes constant, analyse its impact on the budget constraint with the help of a suitable diagram. Measure shoes on the horizontal axis.',
    pdfNote:
      'Minor typo in the original PDF: “per litre” is printed for shirts instead of “per piece/unit”. All calculations use ₹1,000 → ₹1,500 per shirt.',
    verdictLabel: 'Inward Pivot on Shirt (Y) Axis',
    verdictTone: 'negative',
    verdictSummary:
      'Max shoes stays fixed at 10 pairs on the horizontal axis, while max shirts drops from 15 to 10 on the vertical axis. Slope flattens from −1.50 to −1.00.',
    keyFormula: 'BC₁: 1500·Shoes + 1000·Shirts = 15,000   →   BC₂: 1500·Shoes + 1500·Shirts = 15,000',
    steps: [
      {
        heading: 'Compute initial budget line intercepts (BC₁)',
        body: 'With M = ₹15,000, P_shoes = ₹1,500, and P_shirt = ₹1,000:',
        formula: 'X-int (Shoes) = 15,000/1,500 = 10  |  Y-int (Shirts) = 15,000/1,000 = 15  |  Slope = −1.50',
      },
      {
        heading: 'Compute new budget line intercepts (BC₂)',
        body: 'When P_shirt rises to ₹1,500 (income and P_shoes unchanged):',
        formula: 'X-int (Shoes) = 15,000/1,500 = 10  |  Y-int (Shirts) = 15,000/1,500 = 10  |  Slope = −1.00',
      },
      {
        heading: 'Analyse the graphical impact',
        body: 'The budget line rotates inward (counter-clockwise) around the fixed shoes intercept (10 pairs). The vertical intercept drops from 15 to 10 shirts, making the line flatter and shrinking the affordable set.',
      },
    ],
    table: {
      caption: 'Budget Line Comparison (Income = ₹15,000)',
      columns: [
        { key: 'state', label: 'Budget Line', align: 'left' },
        { key: 'pShoes', label: 'P(Shoes)', align: 'right' },
        { key: 'pShirt', label: 'P(Shirt)', align: 'right' },
        { key: 'xInt', label: 'Max Shoes (X)', align: 'right' },
        { key: 'yInt', label: 'Max Shirts (Y)', align: 'right' },
        { key: 'slope', label: 'Slope (−Px/Py)', align: 'right' },
      ],
      rows: [
        { state: 'BC₁ (Initial)', pShoes: '₹1,500', pShirt: '₹1,000', xInt: '10', yInt: '15', slope: '−1.50' },
        { state: 'BC₂ (New)', pShoes: '₹1,500', pShirt: '₹1,500', xInt: '10', yInt: '10', slope: '−1.00' },
      ],
    },
    diagram: {
      kind: 'budget',
      xLabel: 'Shoes',
      yLabel: 'Shirts',
      xUnit: 'pairs',
      yUnit: 'shirts',
      incomeInitial: 15000,
      incomeNew: 15000,
      pxInitial: 1500,
      pyInitial: 1000,
      pxNew: 1500,
      pyNew: 1500,
      xMax: 14,
      yMax: 18,
      caption: 'The shoes intercept stays pinned at 10 pairs while max shirts drops from 15 to 10.',
    },
    conclusion:
      'Rising shirt prices pivot the budget line inward around (10, 0), reducing maximum shirts from 15 to 10 and flattening the slope from −1.50 to −1.00.',
  },
  {
    id: 'q2-13',
    quiz: 'quiz2',
    number: 13,
    shortTitle: 'Budget constraint: Income increases',
    topic: 'Budget Constraints',
    questionText:
      'A person consumes rice and pulses by fully utlising his income of ₹10,000. Rice costs ₹50 per kg. and pulses costs ₹100 per kg. If the person’s income increases to ₹15,000, analyse its impact on the budget constraint, keeping the prices of rice and pulses constant with the help of a suitable diagram. Measure pulses on the horizontal axis.',
    verdictLabel: 'Parallel Outward Shift (+50% Capacity)',
    verdictTone: 'positive',
    verdictSummary:
      'Both intercepts increase by 50% (Pulses: 100 → 150 kg; Rice: 200 → 300 kg). Because prices are unchanged, the slope remains constant at −2.00.',
    keyFormula: 'BC₁: 100·Pulses + 50·Rice = 10,000   →   BC₂: 100·Pulses + 50·Rice = 15,000',
    steps: [
      {
        heading: 'Compute initial budget line intercepts (BC₁)',
        body: 'With M₁ = ₹10,000, P_pulses = ₹100/kg, and P_rice = ₹50/kg:',
        formula: 'X-int (Pulses) = 10,000/100 = 100 kg  |  Y-int (Rice) = 10,000/50 = 200 kg  |  Slope = −2.00',
      },
      {
        heading: 'Compute new budget line intercepts (BC₂)',
        body: 'When income increases to M₂ = ₹15,000 at unchanged prices:',
        formula: 'X-int (Pulses) = 15,000/100 = 150 kg  |  Y-int (Rice) = 15,000/50 = 300 kg  |  Slope = −2.00',
      },
      {
        heading: 'Analyse the graphical impact',
        body: 'Since the relative price (P_pulses / P_rice = 2) is unchanged, BC₂ is strictly parallel to BC₁ and shifted outward to the right. The consumer can afford 50% more of either or both goods.',
      },
    ],
    table: {
      caption: 'Budget Line Comparison (Prices Constant)',
      columns: [
        { key: 'state', label: 'Budget Line', align: 'left' },
        { key: 'income', label: 'Income', align: 'right' },
        { key: 'xInt', label: 'Max Pulses (X)', align: 'right' },
        { key: 'yInt', label: 'Max Rice (Y)', align: 'right' },
        { key: 'slope', label: 'Slope (−Px/Py)', align: 'right' },
      ],
      rows: [
        { state: 'BC₁ (Initial)', income: '₹10,000', xInt: '100 kg', yInt: '200 kg', slope: '−2.00' },
        { state: 'BC₂ (New)', income: '₹15,000', xInt: '150 kg', yInt: '300 kg', slope: '−2.00' },
      ],
    },
    diagram: {
      kind: 'budget',
      xLabel: 'Pulses',
      yLabel: 'Rice',
      xUnit: 'kg',
      yUnit: 'kg',
      incomeInitial: 10000,
      incomeNew: 15000,
      pxInitial: 100,
      pyInitial: 50,
      pxNew: 100,
      pyNew: 50,
      xMax: 180,
      yMax: 340,
      caption: 'Both intercepts expand by 50% with an unchanged slope of −2.00 (parallel outward shift).',
    },
    conclusion:
      'An increase in income from ₹10,000 to ₹15,000 shifts the budget constraint parallel outward to the right, expanding the affordable set while keeping relative prices unchanged.',
  },
  {
    id: 'q2-14',
    quiz: 'quiz2',
    number: 14,
    shortTitle: 'Budget constraint: Both prices rise 50%',
    topic: 'Budget Constraints',
    questionText:
      'A family has a monthly income of ₹15,000 which will be fully utilised on milk and apple. Milk costs ₹50 per litre and apple ₹100 per kg. If the price of both commodities increases by 50%, keeping income of the family constant, analyse its impact on the budget constraint by drawing a suitable diagram. Measure apple on the horizontal axis.',
    verdictLabel: 'Parallel Inward Shift (−33.3% Real Income)',
    verdictTone: 'negative',
    verdictSummary:
      'Equal 50% inflation cuts purchasing power to 2/3 of the original level (Apple: 150 → 100 kg; Milk: 300 → 200 L) while leaving the slope unchanged at −2.00.',
    keyFormula: 'New Prices: Milk ₹75/L, Apple ₹150/kg  |  Real Income falls by 1/3',
    steps: [
      {
        heading: 'Compute initial budget line intercepts (BC₁)',
        body: 'With M = ₹15,000, P_apple = ₹100/kg, and P_milk = ₹50/L:',
        formula: 'X-int (Apples) = 15,000/100 = 150 kg  |  Y-int (Milk) = 15,000/50 = 300 L  |  Slope = −2.00',
      },
      {
        heading: 'Calculate new prices after a 50% increase',
        body: 'Multiply both prices by 1.50:',
        formula: 'P′_apple = ₹100 × 1.5 = ₹150/kg  |  P′_milk = ₹50 × 1.5 = ₹75/L',
      },
      {
        heading: 'Compute new budget line intercepts (BC₂)',
        body: 'Divide fixed income ₹15,000 by the new prices:',
        formula: 'X-int (Apples) = 15,000/150 = 100 kg  |  Y-int (Milk) = 15,000/75 = 200 L  |  Slope = −150/75 = −2.00',
      },
      {
        heading: 'Analyse the graphical impact',
        body: 'Because both prices rise in the same proportion, relative price stays −2.00. The budget constraint shifts parallel inward (leftward), identically to a 33.3% cut in nominal income.',
      },
    ],
    table: {
      caption: 'Budget Line Comparison (Income = ₹15,000)',
      columns: [
        { key: 'state', label: 'Budget Line', align: 'left' },
        { key: 'pApple', label: 'P(Apple)', align: 'right' },
        { key: 'pMilk', label: 'P(Milk)', align: 'right' },
        { key: 'xInt', label: 'Max Apples (X)', align: 'right' },
        { key: 'yInt', label: 'Max Milk (Y)', align: 'right' },
        { key: 'slope', label: 'Slope', align: 'right' },
      ],
      rows: [
        { state: 'BC₁ (Initial)', pApple: '₹100/kg', pMilk: '₹50/L', xInt: '150 kg', yInt: '300 L', slope: '−2.00' },
        { state: 'BC₂ (+50%)', pApple: '₹150/kg', pMilk: '₹75/L', xInt: '100 kg', yInt: '200 L', slope: '−2.00' },
      ],
    },
    diagram: {
      kind: 'budget',
      xLabel: 'Apples',
      yLabel: 'Milk',
      xUnit: 'kg',
      yUnit: 'litres',
      incomeInitial: 15000,
      incomeNew: 15000,
      pxInitial: 100,
      pyInitial: 50,
      pxNew: 150,
      pyNew: 75,
      xMax: 180,
      yMax: 340,
      caption: 'Equal proportional inflation shifts the line parallel inward while preserving slope (−2.00).',
    },
    conclusion:
      'A 50% rise in both prices with constant income reduces real purchasing power by one-third and shifts the budget constraint parallel inward.',
  },
  {
    id: 'q2-15',
    quiz: 'quiz2',
    number: 15,
    shortTitle: 'Budget constraint: Opposite price shifts',
    topic: 'Budget Constraints',
    questionText:
      'A consumer earns ₹15,000 per month and purchases trouser and shoes utilising all of her income. A trouser cost ₹1,500 and a pair of shoes ₹1,000. After a year the price of a trouser decreases to ₹1,000 and the price of a pair of shoes increases to ₹1,500 per pair. Analyse its impact on the budget constraint, keeping the consumer’s income constant with the help of a suitable diagram. Measure shoes on the horizontal axis.',
    verdictLabel: 'Clockwise Rotation — Crosses at (6, 6)',
    verdictTone: 'info',
    verdictSummary:
      'Trousers become cheaper (max 10 → 15) while shoes become costlier (max 15 → 10). The budget line steepens from −0.67 to −1.50, intersecting BC₁ at (6 pairs, 6 trousers).',
    keyFormula: 'Intersection: 1000S + 1500T = 1500S + 1000T  ⇒  (S, T) = (6, 6)',
    steps: [
      {
        heading: 'Compute initial budget line (BC₁)',
        body: 'With M = ₹15,000, P_shoes = ₹1,000, and P_trouser = ₹1,500:',
        formula: 'X-int (Shoes) = 15,000/1,000 = 15  |  Y-int (Trousers) = 15,000/1,500 = 10  |  Slope = −1,000/1,500 = −0.67',
      },
      {
        heading: 'Compute new budget line (BC₂)',
        body: 'After prices swap (P_shoes = ₹1,500, P_trouser = ₹1,000):',
        formula: 'X-int (Shoes) = 15,000/1,500 = 10  |  Y-int (Trousers) = 15,000/1,000 = 15  |  Slope = −1,500/1,000 = −1.50',
      },
      {
        heading: 'Find the exact crossover point',
        body: 'Set both budget equations equal to find the bundle costing exactly ₹15,000 under both price sets:',
        formula: '1000S + 1500T = 1500S + 1000T  ⇒  500S = 500T  ⇒  S = T  ⇒  2500S = 15,000  ⇒  (6, 6)',
      },
      {
        heading: 'Interpret the two regions',
        body: 'Above (6, 6), trouser-heavy bundles become newly affordable. Below (6, 6), shoe-heavy bundles that were previously affordable are now out of reach.',
      },
    ],
    table: {
      caption: 'Budget Line Comparison (Income = ₹15,000)',
      columns: [
        { key: 'state', label: 'Budget Line', align: 'left' },
        { key: 'pShoes', label: 'P(Shoes)', align: 'right' },
        { key: 'pTrouser', label: 'P(Trouser)', align: 'right' },
        { key: 'xInt', label: 'Max Shoes (X)', align: 'right' },
        { key: 'yInt', label: 'Max Trousers (Y)', align: 'right' },
        { key: 'slope', label: 'Slope', align: 'right' },
      ],
      rows: [
        { state: 'BC₁ (Year 1)', pShoes: '₹1,000', pTrouser: '₹1,500', xInt: '15 pairs', yInt: '10', slope: '−0.67' },
        { state: 'BC₂ (Year 2)', pShoes: '₹1,500', pTrouser: '₹1,000', xInt: '10 pairs', yInt: '15', slope: '−1.50' },
        { state: 'Crossover', pShoes: '—', pTrouser: '—', xInt: '6 pairs', yInt: '6', slope: 'Common' },
      ],
    },
    diagram: {
      kind: 'budget',
      xLabel: 'Shoes',
      yLabel: 'Trousers',
      xUnit: 'pairs',
      yUnit: 'trousers',
      incomeInitial: 15000,
      incomeNew: 15000,
      pxInitial: 1000,
      pyInitial: 1500,
      pxNew: 1500,
      pyNew: 1000,
      xMax: 18,
      yMax: 18,
      intersection: { x: 6, y: 6, label: 'M(6, 6)' },
      caption: 'BC₂ rotates clockwise around the common affordable bundle M(6 pairs, 6 trousers).',
    },
    conclusion:
      'Because trouser prices fell and shoe prices rose symmetrically, the budget line rotates clockwise and steepens from −0.67 to −1.50, crossing the initial budget line at (6 shoes, 6 trousers).',
  },
];
