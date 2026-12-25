import type { QuestionSolution } from '../types/quiz';

export const QUIZ_1_SOLUTIONS: QuestionSolution[] = [
  {
    id: 'q1-1',
    quiz: 'quiz1',
    number: 1,
    shortTitle: 'Higher income vs. clean environment',
    topic: 'Economic Principles',
    questionText:
      '“An economy can achieve higher income at the cost of clean environment.” Analyse this statement using the appropriate economic principle you have studied.',
    verdictLabel: 'People Face Trade-offs',
    verdictTone: 'info',
    verdictSummary:
      'Achieving higher national income often requires sacrificing environmental quality — a classic societal trade-off caused by scarcity.',
    steps: [
      {
        heading: 'Identify the economic principle',
        body: 'The statement illustrates Principle 1: People (and societies) Face Trade-offs. Because productive resources are scarce, gaining more of one desirable outcome requires giving up some amount of another.',
      },
      {
        heading: 'Explain the mechanism',
        body: 'Raising national income typically involves expanding manufacturing, energy generation, mining, and transport. Using fossil fuels and intensive production raises output and wages in the short run, but also increases air, water, and land pollution.',
      },
      {
        heading: 'Consider the opposite policy choice',
        body: 'When a government enforces strict environmental laws, firms must spend more on pollution control, adopt cleaner (often costlier) technologies, or limit output. Society enjoys a cleaner environment, while firms’ profits, workers’ incomes, and short-run GDP may be lower.',
      },
      {
        heading: 'Connect to opportunity cost',
        body: 'The opportunity cost of higher immediate income is degraded environmental quality; conversely, the opportunity cost of cleaner air and water is the foregone goods, services, and income.',
      },
    ],
    conclusion:
      'Society cannot simultaneously maximize short-run income and zero pollution with existing technology. Policy-makers must recognize this trade-off and choose the balance that maximizes overall social welfare.',
  },
  {
    id: 'q1-2',
    quiz: 'quiz1',
    number: 2,
    shortTitle: 'Helmet enforcement in Bhubaneswar',
    topic: 'Economic Principles',
    questionText:
      '“It is observed that almost all two-wheeler riders in the streets of Bhubaneswar are wearing helmets after the Government of Odisha is strictly enforcing traffic rules”. Analyse the situation in the context of the economic principle you have studied.',
    verdictLabel: 'People Respond to Incentives',
    verdictTone: 'info',
    verdictSummary:
      'Strict traffic enforcement raises the expected penalty for riding bareheaded, creating a strong negative incentive that changes rider behaviour.',
    steps: [
      {
        heading: 'Identify the economic principle',
        body: 'This observation directly demonstrates Principle 4: People Respond to Incentives. An incentive is something — a reward or a punishment — that induces a person to act.',
      },
      {
        heading: 'Behaviour before strict enforcement',
        body: 'When traffic rules were loosely enforced, the expected cost of not wearing a helmet (fine × low probability of being caught) was low. Many riders perceived the immediate inconvenience of wearing a helmet as greater than the expected penalty.',
      },
      {
        heading: 'Shift in cost-benefit calculation',
        body: 'Strict enforcement by the Government of Odisha sharply increased both the certainty and effective cost of penalties (heavy challans, license suspension, vehicle seizure). The marginal cost of riding without a helmet now clearly exceeds the minor discomfort of wearing one.',
      },
      {
        heading: 'Observed outcome',
        body: 'Responding rationally to this change in incentives, nearly all riders now wear helmets — protecting themselves from both financial penalties and severe head injury.',
      },
    ],
    conclusion:
      'Public policy alters behaviour by changing the costs and benefits people face. Strict enforcement acts as a clear negative incentive that leads riders to comply with helmet laws.',
  },
  {
    id: 'q1-3',
    quiz: 'quiz1',
    number: 3,
    shortTitle: 'Rising electricity cost & solar panels',
    topic: 'Economic Principles',
    questionText:
      'With a rise in the cost of conventional electricity, an increasing number of households are choosing to install solar panels. Analyse this change in consumer behaviour using an appropriate economic principle.',
    verdictLabel: 'People Respond to Incentives',
    verdictTone: 'info',
    verdictSummary:
      'A higher price for conventional electricity acts as a price incentive, raising the financial return on switching to rooftop solar panels.',
    steps: [
      {
        heading: 'Identify the economic principle',
        body: 'The shift illustrates Principle 4: People Respond to Incentives (specifically, market prices act as incentives that guide household decisions).',
      },
      {
        heading: 'How prices change incentives',
        body: 'When the tariff for conventional grid electricity rises, the ongoing monthly expense of relying on the grid increases. Conventional electricity and rooftop solar power are substitutes.',
      },
      {
        heading: 'Effect on household decision-making',
        body: 'Higher grid tariffs make the savings from generating one’s own solar electricity larger every month. This shortens the payback period of the initial solar panel investment and increases the net financial benefit of switching.',
      },
      {
        heading: 'Secondary link to trade-offs',
        body: 'Households also weigh a trade-off between a higher upfront installation cost today versus significantly lower recurring electricity bills in the future.',
      },
    ],
    conclusion:
      'Because rising electricity prices alter the relative cost of energy alternatives, rational households respond to this price incentive by substituting toward solar power.',
  },
  {
    id: 'q1-4',
    quiz: 'quiz1',
    number: 4,
    shortTitle: 'SKY Airlines standby ticket decision',
    topic: 'Economic Principles',
    questionText:
      'SKY Airlines operates a 200-seat flight from Bhubaneswar to New Delhi at a total cost of ₹15,00,000 per flight. A complementary refreshment, costing ₹1,000 per passenger is served in the flight. With 5 seats vacant just before departure, a standby passenger offers ₹5,000 for a ticket. Should the airline sell the ticket? Analyse citing the economic principle you have studied.',
    verdictLabel: 'Yes — Sell the Ticket (+₹4,000 Net Gain)',
    verdictTone: 'positive',
    verdictSummary:
      'Marginal Benefit (₹5,000) exceeds Marginal Cost (₹1,000). The ₹7,500 average cost is irrelevant because the flight is already departing.',
    keyFormula: 'Net Marginal Gain = MB − MC = ₹5,000 − ₹1,000 = +₹4,000',
    steps: [
      {
        heading: 'Identify the economic principle',
        body: 'The decision applies Principle 3: Rational People Think at the Margin. A rational decision-maker takes an action if and only if the marginal benefit (MB) of the action exceeds its marginal cost (MC).',
      },
      {
        heading: 'Compute Average Cost (the tempting trap)',
        body: 'Total flight cost divided by 200 seats gives an average cost of ₹7,500 per seat. However, the flight is already scheduled to depart — fuel, crew salaries, aircraft leasing, and airport fees are fixed/sunk costs for this extra passenger.',
        formula: 'Average Cost = ₹15,00,000 ÷ 200 = ₹7,500 per seat',
      },
      {
        heading: 'Compute Marginal Cost (MC)',
        body: 'The additional cost of carrying one more passenger in an otherwise empty seat is only the cost of the complementary refreshment served to them.',
        formula: 'MC = ₹1,000 per additional passenger',
      },
      {
        heading: 'Compare Marginal Benefit (MB) and Marginal Cost (MC)',
        body: 'The standby passenger pays ₹5,000, so MB = ₹5,000. Since ₹5,000 > ₹1,000, selling the seat adds ₹4,000 directly to the airline’s profit (or reduces its loss by ₹4,000).',
        formula: 'MB (₹5,000) > MC (₹1,000)  ⇒  Net Gain = +₹4,000',
      },
    ],
    table: {
      caption: 'Cost & Revenue Comparison for 1 Standby Passenger',
      columns: [
        { key: 'metric', label: 'Metric', align: 'left' },
        { key: 'amount', label: 'Amount (₹)', align: 'right' },
        { key: 'relevant', label: 'Relevant to Decision?', align: 'left' },
      ],
      rows: [
        { metric: 'Total flight cost (200 seats)', amount: '15,00,000', relevant: 'No — already committed' },
        { metric: 'Average cost per seat', amount: '7,500', relevant: 'No — includes fixed/sunk costs' },
        { metric: 'Marginal cost (refreshment)', amount: '1,000', relevant: 'Yes — incremental cost' },
        { metric: 'Marginal benefit (standby offer)', amount: '5,000', relevant: 'Yes — incremental revenue' },
        { metric: 'Net marginal gain (MB − MC)', amount: '+4,000', relevant: 'Yes — increases flight profit' },
      ],
    },
    diagram: {
      kind: 'marginal-airline',
      seats: 200,
      totalCost: 1500000,
      marginalCost: 1000,
      offeredPrice: 5000,
      vacantSeats: 5,
    },
    conclusion:
      'Yes, SKY Airlines should sell the ticket for ₹5,000. Even though it is below the ₹7,500 average cost, thinking at the margin shows the airline earns ₹4,000 more than it spends to carry the extra passenger.',
  },
  {
    id: 'q1-5',
    quiz: 'quiz1',
    number: 5,
    shortTitle: 'No such thing as a free lunch',
    topic: 'Economic Principles',
    questionText:
      '“There is no such thing as a FREE LUNCH”. Analyse the statement in the context of the appropriate economic principle you have studied.',
    verdictLabel: 'Opportunity Cost & Trade-offs',
    verdictTone: 'info',
    verdictSummary:
      'Even when a good has a zero monetary price, obtaining or producing it always uses scarce resources and requires giving up the next best alternative.',
    steps: [
      {
        heading: 'Identify the economic principles',
        body: 'The adage captures Principle 2: The Cost of Something Is What You Give Up to Get It (Opportunity Cost), closely reinforced by Principle 1: People Face Trade-offs.',
      },
      {
        heading: 'Explicit cost vs. hidden cost to society',
        body: 'Even if a diner pays ₹0 at the counter, the meal is not costless. Ingredients, energy, kitchen equipment, chef labour, and space are scarce resources that could have been used to produce something else. Someone — the host, advertiser, or taxpayer — bears that explicit cost.',
      },
      {
        heading: 'Opportunity cost to the recipient',
        body: 'For the person accepting the “free” lunch, the time spent travelling, waiting, and eating could have been spent studying, working, or resting. That foregone next best alternative is their opportunity cost.',
      },
      {
        heading: 'Broader economic implication',
        body: 'Public goods such as “free” healthcare, “free” education, or “free” subsidies are financed through taxes or public borrowing, representing real trade-offs for taxpayers and the government budget.',
      },
    ],
    conclusion:
      'Because resources and time are scarce, every choice entails giving something up. Nothing in economics is genuinely free — someone always pays the opportunity cost.',
  },
  {
    id: 'q1-6',
    quiz: 'quiz1',
    number: 6,
    shortTitle: 'PPF for Sugarland (Cloth & Sugar)',
    topic: 'PPF Construction',
    questionText:
      'Construct the Production Possibilities Frontier (PPF) for the Sugarland, a small country, using the information given in the table.',
    verdictLabel: 'Straight-Line (Linear) PPF — Constant Opportunity Cost',
    verdictTone: 'info',
    verdictSummary:
      'Every extra quintal of sugar requires giving up exactly 1 meter of cloth across all combinations A–H.',
    keyFormula: 'OC of 1 quintal Sugar = |ΔCloth / ΔSugar| = 50 / 50 = 1.0 meter Cloth',
    steps: [
      {
        heading: 'Plot the production possibilities',
        body: 'Measure Sugar (quintals) on the horizontal axis and Cloth (meters) on the vertical axis. Plot all eight combinations A(0, 350) through H(350, 0).',
      },
      {
        heading: 'Calculate opportunity cost between consecutive points',
        body: 'From every point to the next, Sugar rises by 50 quintals while Cloth falls by exactly 50 meters. Thus the Marginal Rate of Transformation (MRT) is constant at 1 meter of cloth per quintal of sugar.',
      },
      {
        heading: 'Interpret the shape of the PPF',
        body: 'Because the opportunity cost does not change as Sugarland shifts resources from cloth to sugar, the PPF is a downward-sloping straight line connecting (0, 350) and (350, 0).',
        formula: 'Cloth + Sugar = 350',
      },
    ],
    table: {
      caption: 'Sugarland Production Schedule & Opportunity Cost',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'cloth', label: 'Cloth (m)', align: 'right' },
        { key: 'sugar', label: 'Sugar (qtl)', align: 'right' },
        { key: 'dCloth', label: 'ΔCloth', align: 'right' },
        { key: 'dSugar', label: 'ΔSugar', align: 'right' },
        { key: 'oc', label: 'OC per qtl Sugar', align: 'right' },
      ],
      rows: [
        { point: 'A', cloth: '350', sugar: '0', dCloth: '—', dSugar: '—', oc: '—' },
        { point: 'B', cloth: '300', sugar: '50', dCloth: '−50', dSugar: '+50', oc: '1.00 m' },
        { point: 'C', cloth: '250', sugar: '100', dCloth: '−50', dSugar: '+50', oc: '1.00 m' },
        { point: 'D', cloth: '200', sugar: '150', dCloth: '−50', dSugar: '+50', oc: '1.00 m' },
        { point: 'E', cloth: '150', sugar: '200', dCloth: '−50', dSugar: '+50', oc: '1.00 m' },
        { point: 'F', cloth: '100', sugar: '250', dCloth: '−50', dSugar: '+50', oc: '1.00 m' },
        { point: 'G', cloth: '50', sugar: '300', dCloth: '−50', dSugar: '+50', oc: '1.00 m' },
        { point: 'H', cloth: '0', sugar: '350', dCloth: '−50', dSugar: '+50', oc: '1.00 m' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Sugar',
      yLabel: 'Cloth',
      xUnit: 'quintals',
      yUnit: 'meters',
      xMax: 400,
      yMax: 400,
      shape: 'linear',
      points: [
        { label: 'A', x: 0, y: 350 },
        { label: 'B', x: 50, y: 300 },
        { label: 'C', x: 100, y: 250 },
        { label: 'D', x: 150, y: 200 },
        { label: 'E', x: 200, y: 150 },
        { label: 'F', x: 250, y: 100 },
        { label: 'G', x: 300, y: 50 },
        { label: 'H', x: 350, y: 0 },
      ],
      caption: 'Linear PPF with constant slope = −1 (1 m cloth per quintal sugar). Hover any point to inspect.',
    },
    conclusion:
      'Sugarland’s PPF is a straight downward-sloping line joining (0, 350) and (350, 0), indicating constant opportunity cost of 1 meter of cloth per quintal of sugar.',
  },
  {
    id: 'q1-7',
    quiz: 'quiz1',
    number: 7,
    shortTitle: 'PPF for Saltland (Cloth & Salt)',
    topic: 'PPF Construction',
    questionText:
      'Construct the Production Possibilities Frontier (PPF) for Saltland using the information given in the table.',
    verdictLabel: 'Concave (Bowed Outward) PPF — Increasing Opportunity Cost',
    verdictTone: 'info',
    verdictSummary:
      'Each additional 40 quintals of salt forces Saltland to sacrifice progressively larger amounts of cloth (25, 50, 75, 100, then 150 meters).',
    keyFormula: 'OC of 1 qtl Salt rises from 0.625 m (A→B) to 3.75 m (E→F)',
    steps: [
      {
        heading: 'Plot the production possibilities',
        body: 'Measure Salt (quintals) on the horizontal axis and Cloth (meters) on the vertical axis. Plot points A(0, 400), B(40, 375), C(80, 325), D(120, 250), E(160, 150), and F(200, 0).',
      },
      {
        heading: 'Compute opportunity cost step by step',
        body: 'Salt rises by a constant step of +40 quintals at each stage, but the reduction in cloth grows from 25 m → 50 m → 75 m → 100 m → 150 m. Dividing |ΔCloth| by 40 gives the per-quintal opportunity cost.',
      },
      {
        heading: 'Interpret the concave shape',
        body: 'Resources are not equally suited to producing cloth and salt. Shifting resources best suited for cloth into salt production causes progressively larger sacrifices, bending the PPF outward (concave to the origin).',
      },
    ],
    table: {
      caption: 'Saltland Production Schedule & Opportunity Cost',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'cloth', label: 'Cloth (m)', align: 'right' },
        { key: 'salt', label: 'Salt (qtl)', align: 'right' },
        { key: 'dCloth', label: 'ΔCloth', align: 'right' },
        { key: 'dSalt', label: 'ΔSalt', align: 'right' },
        { key: 'oc', label: 'OC per qtl Salt', align: 'right' },
      ],
      rows: [
        { point: 'A', cloth: '400', salt: '0', dCloth: '—', dSalt: '—', oc: '—' },
        { point: 'B', cloth: '375', salt: '40', dCloth: '−25', dSalt: '+40', oc: '0.625 m' },
        { point: 'C', cloth: '325', salt: '80', dCloth: '−50', dSalt: '+40', oc: '1.250 m' },
        { point: 'D', cloth: '250', salt: '120', dCloth: '−75', dSalt: '+40', oc: '1.875 m' },
        { point: 'E', cloth: '150', salt: '160', dCloth: '−100', dSalt: '+40', oc: '2.500 m' },
        { point: 'F', cloth: '0', salt: '200', dCloth: '−150', dSalt: '+40', oc: '3.750 m' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Salt',
      yLabel: 'Cloth',
      xUnit: 'quintals',
      yUnit: 'meters',
      xMax: 240,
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
      caption: 'Concave PPF reflecting the law of increasing opportunity cost as salt production expands.',
    },
    conclusion:
      'Saltland’s PPF is bowed outward (concave to the origin), demonstrating increasing opportunity cost as the economy reallocates resources from cloth to salt.',
  },
  {
    id: 'q1-8',
    quiz: 'quiz1',
    number: 8,
    shortTitle: 'PPF for Krisland (Mobiles & Cars)',
    topic: 'PPF Construction',
    questionText:
      'Construct the Production Possibilities Frontier (PPF) for Krisland, a small country, using the information given in the table.',
    verdictLabel: 'Concave (Bowed Outward) PPF — Increasing Opportunity Cost',
    verdictTone: 'info',
    verdictSummary:
      'Giving up 1,000 mobile phones yields progressively fewer cars (250, 200, 150, 100, then 50), so the opportunity cost per car climbs from 4 to 20 phones.',
    keyFormula: 'OC of 1 Car rises from 4 phones (A→B) to 20 phones (E→F)',
    steps: [
      {
        heading: 'Plot the production possibilities',
        body: 'Measure Cars (No.) on the horizontal axis and Mobile phones (No.) on the vertical axis. Plot A(0, 5000), B(250, 4000), C(450, 3000), D(600, 2000), E(700, 1000), and F(750, 0).',
      },
      {
        heading: 'Calculate opportunity cost per car',
        body: 'Each step sacrifices 1,000 mobile phones, while the additional cars produced shrink from 250 down to 50. Dividing 1,000 by ΔCars shows the steep rise in opportunity cost.',
      },
      {
        heading: 'Explain the bowed-out curvature',
        body: 'Skilled electronics workers and chip factories are less productive when forced into automobile manufacturing. Hence the slope gets steeper moving right, producing a concave PPF.',
      },
    ],
    table: {
      caption: 'Krisland Production Schedule & Opportunity Cost',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'mobile', label: 'Mobile phones', align: 'right' },
        { key: 'car', label: 'Cars', align: 'right' },
        { key: 'dMobile', label: 'ΔMobiles', align: 'right' },
        { key: 'dCar', label: 'ΔCars', align: 'right' },
        { key: 'oc', label: 'OC per Car', align: 'right' },
      ],
      rows: [
        { point: 'A', mobile: '5,000', car: '0', dMobile: '—', dCar: '—', oc: '—' },
        { point: 'B', mobile: '4,000', car: '250', dMobile: '−1,000', dCar: '+250', oc: '4.00 phones' },
        { point: 'C', mobile: '3,000', car: '450', dMobile: '−1,000', dCar: '+200', oc: '5.00 phones' },
        { point: 'D', mobile: '2,000', car: '600', dMobile: '−1,000', dCar: '+150', oc: '6.67 phones' },
        { point: 'E', mobile: '1,000', car: '700', dMobile: '−1,000', dCar: '+100', oc: '10.00 phones' },
        { point: 'F', mobile: '0', car: '750', dMobile: '−1,000', dCar: '+50', oc: '20.00 phones' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Cars',
      yLabel: 'Mobile Phones',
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
      caption: 'Concave PPF for Krisland. Notice how the frontier becomes increasingly steep toward point F.',
    },
    conclusion:
      'Krisland’s PPF is concave (bowed outward), reflecting rising opportunity costs — from 4 mobile phones per car initially up to 20 mobile phones per car near full car specialization.',
  },
  {
    id: 'q1-9',
    quiz: 'quiz1',
    number: 9,
    shortTitle: 'PPF for Pinkland (Burgers & Pizzas)',
    topic: 'PPF Construction',
    questionText:
      'Construct the Production Possibilities Frontier (PPF) for Pinkland, a small country, using the information given in the table.',
    verdictLabel: 'Straight-Line (Linear) PPF — Constant Opportunity Cost',
    verdictTone: 'info',
    verdictSummary:
      'Every additional 75 burgers consistently costs exactly 50 pizzas (2/3 ≈ 0.67 pizzas per burger).',
    keyFormula: 'OC of 1 Burger = 50 / 75 = 2/3 ≈ 0.67 Pizzas (constant)',
    steps: [
      {
        heading: 'Plot the production possibilities',
        body: 'Measure Burgers (No.) on the horizontal axis and Pizzas (No.) on the vertical axis. Plot A(0, 250), B(75, 200), C(150, 150), D(225, 100), E(300, 50), and F(375, 0).',
      },
      {
        heading: 'Check the rate of trade-off',
        body: 'At every consecutive step, Burgers increase by +75 and Pizzas decrease by −50. Equivalently, 1 burger always costs 2/3 of a pizza (and 1 pizza always costs 1.5 burgers).',
      },
      {
        heading: 'Identify the shape',
        body: 'Because kitchen labour and ingredients are perfectly adaptable between burgers and pizzas at a fixed ratio, the PPF is a straight downward-sloping line.',
        formula: 'Pizza = 250 − (2/3) × Burger',
      },
    ],
    table: {
      caption: 'Pinkland Production Schedule & Opportunity Cost',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'burger', label: 'Burgers', align: 'right' },
        { key: 'pizza', label: 'Pizzas', align: 'right' },
        { key: 'dBurger', label: 'ΔBurgers', align: 'right' },
        { key: 'dPizza', label: 'ΔPizzas', align: 'right' },
        { key: 'oc', label: 'OC per Burger', align: 'right' },
      ],
      rows: [
        { point: 'A', burger: '0', pizza: '250', dBurger: '—', dPizza: '—', oc: '—' },
        { point: 'B', burger: '75', pizza: '200', dBurger: '+75', dPizza: '−50', oc: '0.67 pizzas' },
        { point: 'C', burger: '150', pizza: '150', dBurger: '+75', dPizza: '−50', oc: '0.67 pizzas' },
        { point: 'D', burger: '225', pizza: '100', dBurger: '+75', dPizza: '−50', oc: '0.67 pizzas' },
        { point: 'E', burger: '300', pizza: '50', dBurger: '+75', dPizza: '−50', oc: '0.67 pizzas' },
        { point: 'F', burger: '375', pizza: '0', dBurger: '+75', dPizza: '−50', oc: '0.67 pizzas' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Burgers',
      yLabel: 'Pizzas',
      xUnit: 'units',
      yUnit: 'units',
      xMax: 420,
      yMax: 300,
      shape: 'linear',
      points: [
        { label: 'A', x: 0, y: 250 },
        { label: 'B', x: 75, y: 200 },
        { label: 'C', x: 150, y: 150 },
        { label: 'D', x: 225, y: 100 },
        { label: 'E', x: 300, y: 50 },
        { label: 'F', x: 375, y: 0 },
      ],
      caption: 'Linear PPF with constant slope = −2/3 (−0.67 pizzas per burger).',
    },
    conclusion:
      'Pinkland’s PPF is a straight line connecting (0, 250) and (375, 0), showing a constant opportunity cost of 2/3 pizza per burger (or 1.5 burgers per pizza).',
  },
  {
    id: 'q1-10',
    quiz: 'quiz1',
    number: 10,
    shortTitle: 'PPF for Iceland (Pens & Pencils)',
    topic: 'PPF Construction',
    questionText:
      'Construct the Production Possibilities Frontier (PPF) for Iceland, a small country, using the information given in the table.',
    verdictLabel: 'Concave (Bowed Outward) PPF — Increasing Opportunity Cost',
    verdictTone: 'info',
    verdictSummary:
      'Each sacrifice of 500 pens yields fewer extra pencils (500, 400, 300, then 200), raising opportunity cost from 1.00 to 2.50 pens per pencil.',
    keyFormula: 'OC of 1 Pencil rises from 1.00 pen (A→B) to 2.50 pens (D→E)',
    steps: [
      {
        heading: 'Plot the production possibilities',
        body: 'Measure Pencils (No.) on the horizontal axis and Pens (No.) on the vertical axis. Plot A(0, 2000), B(500, 1500), C(900, 1000), D(1200, 500), and E(1400, 0).',
      },
      {
        heading: 'Compute marginal opportunity cost',
        body: 'Each step gives up 500 pens, while pencil gains diminish from +500 to +400, +300, and +200. Thus the opportunity cost per pencil steadily rises.',
      },
      {
        heading: 'Interpret the shape',
        body: 'Because the trade-off worsens as more pencils are produced, the frontier curves outward away from the origin (concave PPF).',
      },
    ],
    table: {
      caption: 'Iceland Production Schedule & Opportunity Cost',
      columns: [
        { key: 'point', label: 'Point', align: 'center' },
        { key: 'pen', label: 'Pens', align: 'right' },
        { key: 'pencil', label: 'Pencils', align: 'right' },
        { key: 'dPen', label: 'ΔPens', align: 'right' },
        { key: 'dPencil', label: 'ΔPencils', align: 'right' },
        { key: 'oc', label: 'OC per Pencil', align: 'right' },
      ],
      rows: [
        { point: 'A', pen: '2,000', pencil: '0', dPen: '—', dPencil: '—', oc: '—' },
        { point: 'B', pen: '1,500', pencil: '500', dPen: '−500', dPencil: '+500', oc: '1.00 pen' },
        { point: 'C', pen: '1,000', pencil: '900', dPen: '−500', dPencil: '+400', oc: '1.25 pens' },
        { point: 'D', pen: '500', pencil: '1,200', dPen: '−500', dPencil: '+300', oc: '1.67 pens' },
        { point: 'E', pen: '0', pencil: '1,400', dPen: '−500', dPencil: '+200', oc: '2.50 pens' },
      ],
    },
    diagram: {
      kind: 'ppf-table',
      xLabel: 'Pencils',
      yLabel: 'Pens',
      xUnit: 'units',
      yUnit: 'units',
      xMax: 1600,
      yMax: 2250,
      shape: 'concave',
      points: [
        { label: 'A', x: 0, y: 2000 },
        { label: 'B', x: 500, y: 1500 },
        { label: 'C', x: 900, y: 1000 },
        { label: 'D', x: 1200, y: 500 },
        { label: 'E', x: 1400, y: 0 },
      ],
      caption: 'Concave PPF for Iceland showing rising opportunity cost from 1.00 to 2.50 pens per pencil.',
    },
    conclusion:
      'Iceland’s PPF is concave to the origin, confirming increasing opportunity cost as production moves from pens to pencils.',
  },
  {
    id: 'q1-11',
    quiz: 'quiz1',
    number: 11,
    shortTitle: 'HYV wheat seeds (Wheat & Car PPF)',
    topic: 'PPF Shifts',
    questionText:
      'Draw a Production Possibility Frontier (PPF) showing an economy’s possible combinations of production of wheat and car using the available resources and technology. If the economy introduces a high-yielding variety (HYV) wheat seeds, analyse the impact of this change on the PPF you have drawn. Assume, the opportunity cost per unit production of car is increasing.',
    verdictLabel: 'Outward Pivot Along the Wheat Axis',
    verdictTone: 'positive',
    verdictSummary:
      'The concave PPF rotates outward along the Wheat (vertical) axis while remaining anchored at the Car (horizontal) intercept.',
    steps: [
      {
        heading: 'Determine the initial PPF shape',
        body: 'Because the opportunity cost per unit of car is increasing, the initial PPF (PPF₁) is bowed outward (concave to the origin). Cars are plotted on the horizontal axis and Wheat on the vertical axis.',
      },
      {
        heading: 'Analyse the shock (HYV wheat seeds)',
        body: 'High-yielding variety seeds represent a technological improvement specific to wheat farming. The same land, labour, and water can now harvest more wheat.',
      },
      {
        heading: 'Trace the movement of both intercepts',
        body: 'Maximum possible wheat output increases, shifting the vertical intercept upward from W₁ to W₂. If the economy devotes 100% of resources to cars, wheat seeds do not help produce cars — so the horizontal intercept C₁ stays unchanged.',
      },
      {
        heading: 'Bonus economic insight',
        body: 'Even though the car-only intercept stays fixed, intermediate combinations can achieve both more wheat AND more cars because fewer resources are needed to produce the previous wheat target.',
      },
    ],
    diagram: {
      kind: 'ppf-shift',
      xLabel: 'Cars',
      yLabel: 'Wheat',
      shape: 'concave',
      shiftType: 'pivot-y-out',
      initialLabel: 'PPF₁ (Initial)',
      newLabel: 'PPF₂ (With HYV seeds)',
      caption: 'Use the toggle above the graph to compare PPF₁ and PPF₂. Maximum wheat rises; maximum cars stays fixed.',
    },
    conclusion:
      'Introducing HYV wheat seeds pivots the bowed-out PPF outward along the wheat axis, expanding the economy’s production possibilities everywhere except the pure-car intercept.',
  },
  {
    id: 'q1-12',
    quiz: 'quiz1',
    number: 12,
    shortTitle: 'Drought impact (Rice & Potato PPF)',
    topic: 'PPF Shifts',
    questionText:
      'Draw a Production Possibility Frontier (PPF) representing an economy’s possible production of rice and potato using available resources and given technology. If the economy experienced a drought, analyse the impact of drought on the PPF you have drawn. Assume, the opportunity cost per unit production of rice remains same.',
    verdictLabel: 'Parallel Inward Shift of the Linear PPF',
    verdictTone: 'negative',
    verdictSummary:
      'Drought reduces productive capacity for both crops (rice and potato), shifting the straight-line PPF inward toward the origin.',
    steps: [
      {
        heading: 'Determine the initial PPF shape',
        body: 'Because the opportunity cost per unit of rice remains constant, the initial PPF (PPF₁) is a straight downward-sloping line.',
      },
      {
        heading: 'Analyse the drought shock',
        body: 'A drought depletes water and soil moisture needed for both agricultural crops — rice and potatoes alike. Neither crop can be produced at its previous maximum level.',
      },
      {
        heading: 'Trace the shift',
        body: 'Both intercepts fall inward (rice from R₁ to R₂, potatoes from P₁ to P₂). Assuming proportional impact on both crops, the slope stays unchanged and the entire straight-line PPF shifts parallel inward to PPF₂.',
      },
    ],
    diagram: {
      kind: 'ppf-shift',
      xLabel: 'Rice',
      yLabel: 'Potato',
      shape: 'linear',
      shiftType: 'shift-in',
      initialLabel: 'PPF₁ (Normal rainfall)',
      newLabel: 'PPF₂ (During drought)',
      caption: 'Both rice and potato output contract, shrinking the feasible production set inward.',
    },
    conclusion:
      'The drought contracts the economy’s agricultural capacity, causing the linear PPF to shift inward (leftward) toward the origin and rendering previously attainable combinations unattainable.',
  },
  {
    id: 'q1-13',
    quiz: 'quiz1',
    number: 13,
    shortTitle: 'Improved car tech (Wheat & Car PPF)',
    topic: 'PPF Shifts',
    questionText:
      'Draw a Production Possibility Frontier (PPF) showing an economy’s possible combinations of production of wheat and cars using the available resources and technology. If the economy uses an improved technology for production of car, analyse the impact of this change on the PPF you have drawn. Assume, the opportunity cost per unit production of car is increasing.',
    verdictLabel: 'Outward Pivot Along the Car Axis',
    verdictTone: 'positive',
    verdictSummary:
      'The concave PPF rotates outward along the Car (horizontal) axis while staying pinned at the Wheat (vertical) intercept.',
    steps: [
      {
        heading: 'Determine the initial PPF shape',
        body: 'With increasing opportunity cost per car, the initial PPF (PPF₁) is concave (bowed outward). Plot Cars on the horizontal axis and Wheat on the vertical axis.',
      },
      {
        heading: 'Analyse the technological improvement',
        body: 'Improved car manufacturing technology (e.g., automation, better assembly processes) raises productivity specifically in the automobile sector.',
      },
      {
        heading: 'Trace the movement of intercepts',
        body: 'Maximum car production increases from C₁ to C₂, shifting the horizontal intercept rightward. Maximum wheat output (if all resources are in farming) remains unchanged at W₁.',
      },
    ],
    diagram: {
      kind: 'ppf-shift',
      xLabel: 'Cars',
      yLabel: 'Wheat',
      shape: 'concave',
      shiftType: 'pivot-x-out',
      initialLabel: 'PPF₁ (Initial)',
      newLabel: 'PPF₂ (Improved car tech)',
      caption: 'Technology specific to cars pivots the frontier outward along the horizontal Car axis.',
    },
    conclusion:
      'Improved technology in car production rotates the concave PPF outward along the car axis, increasing maximum car output and allowing higher combined output at interior points.',
  },
  {
    id: 'q1-14',
    quiz: 'quiz1',
    number: 14,
    shortTitle: 'Larger workforce (Laptops & Mobiles)',
    topic: 'PPF Shifts',
    questionText:
      'Draw a Production Possibility Frontier (PPF) representing an economy’s possible production of laptop and mobile phones using available resources (assume labour only) and given technology. If the working age people in the economy increase, analyse the impact of this changes on the PPF you have drawn. Assume, the opportunity cost per unit production of laptop remains same.',
    pdfNote:
      'Minor typo in the original PDF: the last sentence reads “opportunity cost per unit production of laptop car remains same”, clearly intending “laptop”.',
    verdictLabel: 'Parallel Outward Shift of the Linear PPF',
    verdictTone: 'positive',
    verdictSummary:
      'Since labour is the only resource, a larger working-age population expands capacity for both laptops and mobile phones equally, shifting the linear PPF outward.',
    steps: [
      {
        heading: 'Determine the initial PPF shape',
        body: 'Constant opportunity cost per laptop implies a straight-line (linear) downward-sloping PPF (PPF₁).',
      },
      {
        heading: 'Analyse the resource increase',
        body: 'Labour is the economy’s sole resource. An increase in working-age people increases the total labour supply available to both laptop and mobile phone manufacturing.',
      },
      {
        heading: 'Trace the shift',
        body: 'Both maximum laptop output and maximum mobile phone output increase. Assuming the trade-off ratio stays constant, the new frontier PPF₂ shifts parallel outward (to the right) from PPF₁.',
      },
    ],
    diagram: {
      kind: 'ppf-shift',
      xLabel: 'Laptops',
      yLabel: 'Mobile Phones',
      shape: 'linear',
      shiftType: 'shift-out',
      initialLabel: 'PPF₁ (Initial labour)',
      newLabel: 'PPF₂ (Larger workforce)',
      caption: 'More working-age labour expands both intercepts, representing economic growth.',
    },
    conclusion:
      'An expansion in the working-age population represents economic growth: the entire straight-line PPF shifts outward (rightward), enabling higher production of both laptops and mobile phones.',
  },
  {
    id: 'q1-15',
    quiz: 'quiz1',
    number: 15,
    shortTitle: 'Decline in fertile land (Wheat & Cars)',
    topic: 'PPF Shifts',
    questionText:
      'Draw a Production Possibility Frontier (PPF) showing wheat and cars using its available resources and given technology. If the economy experiences a decline in the availability of fertile land, analyse the impact of this changes on the PPF you have drawn. Assume, the opportunity cost per unit production of wheat is increasing.',
    verdictLabel: 'Inward Pivot Along the Wheat Axis',
    verdictTone: 'negative',
    verdictSummary:
      'Loss of fertile land specifically impairs wheat production, rotating the concave PPF inward along the Wheat axis while leaving maximum Car output unchanged.',
    steps: [
      {
        heading: 'Determine the initial PPF shape',
        body: 'Increasing opportunity cost per unit of wheat implies a bowed-out (concave) PPF (PPF₁). Plot Cars on the horizontal axis and Wheat on the vertical axis.',
      },
      {
        heading: 'Analyse the factor-specific shock',
        body: 'Fertile land is a crucial input for growing wheat, whereas car manufacturing relies primarily on factory floors, capital, and labour rather than soil fertility.',
      },
      {
        heading: 'Trace the movement of intercepts',
        body: 'Maximum wheat output falls from W₁ to W₂, shifting the vertical intercept downward. Maximum car output remains unchanged at C₁, so the PPF pivots inward along the wheat axis.',
      },
    ],
    diagram: {
      kind: 'ppf-shift',
      xLabel: 'Cars',
      yLabel: 'Wheat',
      shape: 'concave',
      shiftType: 'pivot-y-in',
      initialLabel: 'PPF₁ (Initial land)',
      newLabel: 'PPF₂ (Less fertile land)',
      caption: 'Loss of fertile land contracts maximum wheat output while pinning the car intercept.',
    },
    conclusion:
      'A decline in fertile land rotates the concave PPF inward along the wheat axis, shrinking the economy’s ability to produce wheat while leaving pure-car capacity unaffected.',
  },
];
