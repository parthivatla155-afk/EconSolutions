export function PrinciplesReference() {
  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <p className="text-xs text-slate-500 font-mono">Quick Study Sheet</p>
        <h2 className="text-3xl font-semibold text-slate-900 tracking-tight">
          Core Principles &amp; Graph Rules
        </h2>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          A concise summary of every theorem, opportunity-cost rule, indifference curve axiom, and budget-constraint equation applied in Quiz I and Quiz II.
        </p>
      </header>

      {/* Section 1: Economic Principles */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">
          01. Four Decision-Making Principles (Quiz I, Q1–Q5)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'People Face Trade-offs',
              questions: 'Q1.1 (also linked in Q1.5)',
              body: 'Because resources are scarce, gaining more of one goal (higher income) requires sacrificing some of another (clean environment).',
            },
            {
              title: 'Opportunity Cost',
              questions: 'Q1.5',
              body: 'The true cost of something is the value of the next best alternative given up to obtain it — even when the explicit money price is ₹0.',
            },
            {
              title: 'Rational People Think at the Margin',
              questions: 'Q1.4',
              body: 'Compare Marginal Benefit (MB) against Marginal Cost (MC), ignoring sunk/average costs. Take an action whenever MB > MC.',
            },
            {
              title: 'People Respond to Incentives',
              questions: 'Q1.2, Q1.3',
              body: 'Changes in penalties (helmet fines) or relative prices (rising electricity tariffs) alter perceived costs and benefits, shifting behaviour.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-5 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
                <span className="font-mono text-xs text-slate-500 whitespace-nowrap">{item.questions}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: PPF Rules */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-900">
          02. Production Possibilities Frontier Rules (Quiz I Q6–Q15 · Quiz II Q1–Q5)
        </h3>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">Case</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">Graph Effect</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-700">Quiz Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-2.5 font-medium text-slate-900">Constant opportunity cost</td>
                <td className="px-4 py-2.5 text-slate-700">Straight downward-sloping line (linear PPF)</td>
                <td className="px-4 py-2.5 font-mono text-xs text-slate-600">Q1.6, Q1.9, Q1.12, Q1.14, Q2.1, Q2.4</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-slate-900">Increasing opportunity cost</td>
                <td className="px-4 py-2.5 text-slate-700">Bowed outward / concave to origin</td>
                <td className="px-4 py-2.5 font-mono text-xs text-slate-600">Q1.7, Q1.8, Q1.10, Q1.11, Q1.13, Q1.15</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-slate-900">Tech/resource change in one good</td>
                <td className="px-4 py-2.5 text-slate-700">Rotates (pivots) along that good’s axis only</td>
                <td className="px-4 py-2.5 font-mono text-xs text-slate-600">Q1.11 (HYV), Q1.13 (Car tech), Q1.15 (Land)</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-slate-900">Economy-wide shock / growth</td>
                <td className="px-4 py-2.5 text-slate-700">Parallel shift outward (growth) or inward (drought)</td>
                <td className="px-4 py-2.5 font-mono text-xs text-slate-600">Q1.12 (Drought), Q1.14 (Labour)</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-medium text-slate-900">Point ON / INSIDE / OUTSIDE PPF</td>
                <td className="px-4 py-2.5 text-slate-700">On = Feasible &amp; Efficient · Inside = Inefficient · Outside = Infeasible</td>
                <td className="px-4 py-2.5 font-mono text-xs text-slate-600">Q2.1 &amp; Q2.4 (On) · Q2.2, Q2.3, Q2.5 (Out)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: IC & Budget Line */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900">
            03. Indifference Curve Axioms (Quiz II, Q6–Q10)
          </h3>
          <ul className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white text-sm text-slate-700">
            <li className="px-4 py-3">
              <strong className="text-slate-900">Downward sloping:</strong> Cannot be vertical or horizontal for desirable goods (monotonicity).
            </li>
            <li className="px-4 py-3">
              <strong className="text-slate-900">Never cross:</strong> Crossing violates transitivity + monotonicity.
            </li>
            <li className="px-4 py-3">
              <strong className="text-slate-900">Bowed inward (convex):</strong> Reflects diminishing MRS and preference for variety.
            </li>
            <li className="px-4 py-3">
              <strong className="text-slate-900">Higher = preferred:</strong> Further from origin gives more of both goods.
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-slate-900">
            04. Budget Constraint Formulas (Quiz II, Q11–Q15)
          </h3>
          <div className="border border-slate-200 rounded-lg bg-white p-5 space-y-3 text-sm text-slate-700">
            <p className="font-mono text-xs bg-slate-50 border border-slate-200 rounded px-3 py-2 text-slate-900">
              Pₓ · X + Pᵧ · Y = M
            </p>
            <p className="font-mono text-xs bg-slate-50 border border-slate-200 rounded px-3 py-2 text-slate-900">
              X-int = M / Pₓ  ·  Y-int = M / Pᵧ  ·  Slope = −Pₓ / Pᵧ
            </p>
            <p className="leading-relaxed">
              Income change or equal % change in <em>both</em> prices produces a <strong className="text-slate-900">parallel shift</strong> (unchanged slope). Single-price changes <strong className="text-slate-900">pivot</strong> the line around the other good’s intercept.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
