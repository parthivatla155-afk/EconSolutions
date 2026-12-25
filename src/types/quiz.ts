export type QuizId = 'quiz1' | 'quiz2';

export type TopicCategory =
  | 'Economic Principles'
  | 'PPF Construction'
  | 'PPF Shifts'
  | 'Feasibility & Efficiency'
  | 'Indifference Curves'
  | 'Budget Constraints';

export interface DataPoint {
  label: string;
  x: number;
  y: number;
}

export interface PPFTableDiagram {
  kind: 'ppf-table';
  xLabel: string;
  yLabel: string;
  xUnit: string;
  yUnit: string;
  xMax: number;
  yMax: number;
  shape: 'linear' | 'concave';
  points: DataPoint[];
  testPoint?: {
    label: string;
    x: number;
    y: number;
    status: 'feasible-efficient' | 'infeasible' | 'inefficient';
    note: string;
  };
  caption: string;
}

export interface PPFShiftDiagram {
  kind: 'ppf-shift';
  xLabel: string;
  yLabel: string;
  shape: 'linear' | 'concave';
  shiftType:
    | 'pivot-y-out'
    | 'shift-in'
    | 'pivot-x-out'
    | 'shift-out'
    | 'pivot-y-in';
  initialLabel: string;
  newLabel: string;
  caption: string;
}

export interface ICDiagram {
  kind: 'ic-proof';
  proofType:
    | 'vertical'
    | 'horizontal'
    | 'crossing'
    | 'bowed-out'
    | 'higher-lower';
  xLabel: string;
  yLabel: string;
  caption: string;
}

export interface BudgetDiagram {
  kind: 'budget';
  xLabel: string;
  yLabel: string;
  xUnit: string;
  yUnit: string;
  incomeInitial: number;
  incomeNew: number;
  pxInitial: number;
  pyInitial: number;
  pxNew: number;
  pyNew: number;
  xMax: number;
  yMax: number;
  intersection?: { x: number; y: number; label: string };
  caption: string;
}

export interface MarginalSimConfig {
  kind: 'marginal-airline';
  seats: number;
  totalCost: number;
  marginalCost: number;
  offeredPrice: number;
  vacantSeats: number;
}

export type DiagramConfig =
  | PPFTableDiagram
  | PPFShiftDiagram
  | ICDiagram
  | BudgetDiagram
  | MarginalSimConfig;

export interface AnalysisStep {
  heading: string;
  body: string;
  formula?: string;
}

export interface TableColumn {
  key: string;
  label: string;
  align?: 'left' | 'right' | 'center';
}

export interface QuizTable {
  caption: string;
  columns: TableColumn[];
  rows: Record<string, string>[];
}

export interface QuestionSolution {
  id: string;
  quiz: QuizId;
  number: number;
  shortTitle: string;
  topic: TopicCategory;
  questionText: string;
  pdfNote?: string;
  verdictLabel: string;
  verdictTone: 'neutral' | 'positive' | 'negative' | 'info';
  verdictSummary: string;
  keyFormula?: string;
  steps: AnalysisStep[];
  table?: QuizTable;
  diagram?: DiagramConfig;
  conclusion: string;
  referenceNote?: string;
}
