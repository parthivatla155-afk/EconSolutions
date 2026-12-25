import { useEffect, useMemo, useState } from 'react';
import { Check, Printer, Search, RotateCcw } from 'lucide-react';
import { QUIZ_1_SOLUTIONS } from './data/quiz1';
import { QUIZ_2_SOLUTIONS } from './data/quiz2';
import type { TopicCategory } from './types/quiz';
import { SolutionView } from './components/SolutionView';
import { PrinciplesReference } from './components/PrinciplesReference';
import { SourcePdfView } from './components/SourcePdfView';

type AppTab = 'quiz1' | 'quiz2' | 'principles' | 'pdf';

const STORAGE_KEY = 'econsolutions_reviewed_v1';

const ALL_SOLUTIONS = [...QUIZ_1_SOLUTIONS, ...QUIZ_2_SOLUTIONS];

const TOPICS: ('All' | TopicCategory)[] = [
  'All',
  'Economic Principles',
  'PPF Construction',
  'PPF Shifts',
  'Feasibility & Efficiency',
  'Indifference Curves',
  'Budget Constraints',
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('quiz1');
  const [selectedId, setSelectedId] = useState<string>('q1-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [topicFilter, setTopicFilter] = useState<'All' | TopicCategory>('All');
  const [showAllPrint, setShowAllPrint] = useState(false);

  const [reviewedIds, setReviewedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviewedIds));
    } catch {
      // Ignore storage quota issues
    }
  }, [reviewedIds]);

  const toggleReviewed = (id: string) => {
    setReviewedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetProgress = () => {
    setReviewedIds([]);
  };

  const handleTabSwitch = (tab: AppTab) => {
    setActiveTab(tab);
    setShowAllPrint(false);
    setTopicFilter('All');
    setSearchQuery('');
    if (tab === 'quiz1') setSelectedId('q1-1');
    if (tab === 'quiz2') setSelectedId('q2-1');
  };

  const quizQuestions = useMemo(() => {
    const base = activeTab === 'quiz2' ? QUIZ_2_SOLUTIONS : QUIZ_1_SOLUTIONS;
    return base.filter((q) => {
      const matchesTopic = topicFilter === 'All' || q.topic === topicFilter;
      const needle = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !needle ||
        q.shortTitle.toLowerCase().includes(needle) ||
        q.questionText.toLowerCase().includes(needle) ||
        q.verdictLabel.toLowerCase().includes(needle) ||
        q.topic.toLowerCase().includes(needle) ||
        `q${q.number}` === needle;
      return matchesTopic && matchesSearch;
    });
  }, [activeTab, topicFilter, searchQuery]);

  const availableTopics = useMemo(() => {
    const base = activeTab === 'quiz2' ? QUIZ_2_SOLUTIONS : QUIZ_1_SOLUTIONS;
    const set = new Set<string>(base.map((q) => q.topic));
    return TOPICS.filter((t) => t === 'All' || set.has(t));
  }, [activeTab]);

  const activeSolution = useMemo(() => {
    return (
      quizQuestions.find((q) => q.id === selectedId) ||
      quizQuestions[0] ||
      ALL_SOLUTIONS.find((q) => q.id === selectedId) ||
      QUIZ_1_SOLUTIONS[0]
    );
  }, [quizQuestions, selectedId]);

  const activeIndex = quizQuestions.findIndex((q) => q.id === activeSolution?.id);
  const prevQuestion = activeIndex > 0 ? quizQuestions[activeIndex - 1] : undefined;
  const nextQuestion =
    activeIndex >= 0 && activeIndex < quizQuestions.length - 1
      ? quizQuestions[activeIndex + 1]
      : undefined;

  const reviewedCount = reviewedIds.length;
  const isQuizView = activeTab === 'quiz1' || activeTab === 'quiz2';

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleTabSwitch('quiz1')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            EconSolutions
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {(
              [
                { id: 'quiz1', label: 'Quiz I' },
                { id: 'quiz2', label: 'Quiz II' },
                { id: 'principles', label: 'Principles' },
                { id: 'pdf', label: 'Source PDF' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabSwitch(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  activeTab === item.id
                    ? 'border-blue-700 text-slate-900'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Solutions
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium">
          {(
            [
              { id: 'quiz1', label: 'Quiz I' },
              { id: 'quiz2', label: 'Quiz II' },
              { id: 'principles', label: 'Principles' },
              { id: 'pdf', label: 'Source PDF' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleTabSwitch(item.id)}
              className={`py-1 whitespace-nowrap shrink-0 border-b-2 ${
                activeTab === item.id
                  ? 'border-blue-700 text-slate-900'
                  : 'border-transparent text-slate-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {isQuizView ? (
          <>
            {/* Editorial Intro Strip & Controls */}
            <section className="no-print space-y-5">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>Microeconomics Problem Sets</span>
                    <span aria-hidden="true">·</span>
                    <span>30 Worked Solutions</span>
                    <span aria-hidden="true">·</span>
                    <span>Interactive Graphs</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                    {activeTab === 'quiz1'
                      ? 'Quiz I — Economic Principles & PPF'
                      : 'Quiz II — Feasibility, IC & Budget Lines'}
                  </h1>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                  <span className="font-mono tabular-nums">
                    {reviewedCount} / {ALL_SOLUTIONS.length} reviewed
                  </span>
                  {reviewedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetProgress}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowAllPrint((v) => !v)}
                    className="px-3 py-1.5 rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {showAllPrint ? 'Single Question View' : 'View All 15'}
                  </button>
                </div>
              </div>

              {/* Filter & Search Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
                  {availableTopics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setTopicFilter(topic)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        topicFilter === topic
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search questions or terms..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                  />
                </div>
              </div>
            </section>

            {/* View Mode: Expanded All 15 Solutions OR Master-Detail Split */}
            {showAllPrint ? (
              <div className="space-y-6">
                {quizQuestions.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
                    No questions match your current filter.
                  </div>
                ) : (
                  quizQuestions.map((sol) => (
                    <SolutionView
                      key={sol.id}
                      solution={sol}
                      isReviewed={reviewedIds.includes(sol.id)}
                      onToggleReviewed={() => toggleReviewed(sol.id)}
                      compactPrintMode
                    />
                  ))
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] gap-6 items-start">
                {/* Left Rail: Sticky Question Index */}
                <aside className="no-print bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-24">
                  <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">
                      {activeTab === 'quiz1' ? 'Quiz I Questions' : 'Quiz II Questions'}
                    </span>
                    <span className="font-mono tabular-nums">{quizQuestions.length}</span>
                  </div>
                  <div className="max-h-[400px] lg:max-h-[calc(100vh-14rem)] overflow-y-auto divide-y divide-slate-100">
                    {quizQuestions.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-500">
                        No questions match your search.
                      </div>
                    ) : (
                      quizQuestions.map((q) => {
                        const isActive = q.id === activeSolution?.id;
                        const isDone = reviewedIds.includes(q.id);
                        return (
                          <button
                            key={q.id}
                            type="button"
                            onClick={() => setSelectedId(q.id)}
                            className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-blue-50/70'
                                : 'bg-white hover:bg-slate-50'
                            }`}
                          >
                            <span
                              className={`font-mono text-xs font-semibold pt-0.5 tabular-nums shrink-0 ${
                                isActive ? 'text-blue-700' : 'text-slate-400'
                              }`}
                            >
                              {String(q.number).padStart(2, '0')}
                            </span>
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <p
                                className={`text-[13px] leading-snug line-clamp-2 ${
                                  isActive
                                    ? 'font-semibold text-slate-900'
                                    : 'font-medium text-slate-700'
                                }`}
                              >
                                {q.shortTitle}
                              </p>
                              <p className="text-[11px] text-slate-500 truncate">
                                {q.topic}
                              </p>
                            </div>
                            {isDone && (
                              <Check
                                className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-1"
                                aria-label="Reviewed"
                              />
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                </aside>

                {/* Right Main Solution Sheet */}
                <section className="min-w-0">
                  {quizQuestions.length === 0 ? (
                    <div className="rounded-xl border border-slate-200 bg-white p-10 text-center space-y-3">
                      <p className="text-sm text-slate-600">
                        No questions match “{searchQuery}”.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setTopicFilter('All');
                        }}
                        className="px-4 py-2 text-xs font-medium text-slate-900 border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer"
                      >
                        Clear filters
                      </button>
                    </div>
                  ) : (
                    <SolutionView
                      solution={activeSolution}
                      isReviewed={reviewedIds.includes(activeSolution.id)}
                      onToggleReviewed={() => toggleReviewed(activeSolution.id)}
                      onPrev={
                        prevQuestion
                          ? () => setSelectedId(prevQuestion.id)
                          : undefined
                      }
                      onNext={
                        nextQuestion
                          ? () => setSelectedId(nextQuestion.id)
                          : undefined
                      }
                      prevLabel={
                        prevQuestion
                          ? `Q${prevQuestion.number}: ${prevQuestion.shortTitle}`
                          : undefined
                      }
                      nextLabel={
                        nextQuestion
                          ? `Q${nextQuestion.number}: ${nextQuestion.shortTitle}`
                          : undefined
                      }
                    />
                  )}
                </section>
              </div>
            )}
          </>
        ) : activeTab === 'principles' ? (
          <PrinciplesReference />
        ) : (
          <SourcePdfView />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="no-print border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>EconSolutions · Complete Worked Solutions for Quiz I &amp; II</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleTabSwitch('principles')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Core Rules
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('pdf')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Source PDF
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
