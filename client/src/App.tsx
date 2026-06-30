import { useMemo, useState } from 'react';
import JSZip from 'jszip';

type AgentStatus = 'waiting' | 'working' | 'done';

type AgentResult = {
  name: string;
  status: AgentStatus;
  output: string;
};

const agents = [
  'Project Manager',
  'System Architect',
  'Frontend Developer',
  'Backend Developer',
  'Database Agent',
  'QA Agent',
  'Code Reviewer',
  'Documentation Agent'
] as const;

const initialResults: AgentResult[] = agents.map((name) => ({
  name,
  status: 'waiting',
  output: ''
}));

function App() {
  const [idea, setIdea] = useState('');
  const [results, setResults] = useState<AgentResult[]>(initialResults);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const completedCount = useMemo(() => results.filter((result) => result.status === 'done').length, [results]);

  const startPipeline = async () => {
    if (!idea.trim()) return;
    setIsRunning(true);
    setResults(initialResults);
    setActiveIndex(0);

    const apiBase = import.meta.env.VITE_API_URL || '';
    const eventSource = new EventSource(`${apiBase}/api/pipeline?idea=${encodeURIComponent(idea)}`);

    eventSource.onmessage = (event) => {
      const message = JSON.parse(event.data);
      const index = agents.indexOf(message.agent as (typeof agents)[number]);
      if (index === -1) return;

      setResults((current) => {
        const next = [...current];
        next[index] = {
          name: message.agent,
          status: message.status,
          output: message.output
        };
        return next;
      });

      setActiveIndex(index);
      if (message.status === 'done') {
        setActiveIndex(index + 1 < agents.length ? index + 1 : null);
      }
    };

    eventSource.onerror = () => {
      setIsRunning(false);
      eventSource.close();
    };

    eventSource.addEventListener('done', () => {
      setIsRunning(false);
      setActiveIndex(null);
      eventSource.close();
    });
  };

  const downloadBundle = async () => {
    const zip = new JSZip();
    const projectIdea = idea || 'Untitled project';
    zip.file('project-idea.txt', projectIdea);
    results.forEach((result) => {
      if (result.output) {
        zip.file(`${result.name.toLowerCase().replace(/\s+/g, '-')}.md`, result.output);
      }
    });
    const blob = await zip.generateAsync({ type: 'blob' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'ai-software-development-team.zip';
    link.click();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 lg:px-8">
        <header className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/40">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">AI Software Development Team</p>
              <h1 className="mt-2 text-4xl font-semibold">Simulate a real multi-agent software delivery pipeline.</h1>
              <p className="mt-3 max-w-2xl text-slate-400">
                Submit a project idea and watch eight specialized agents collaborate from requirements to documentation.
              </p>
            </div>
            <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
              <span className="font-semibold">Pipeline status:</span> {completedCount}/{agents.length} done
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 lg:flex-row">
            <textarea
              value={idea}
              onChange={(event) => setIdea(event.target.value)}
              placeholder="Describe your product idea..."
              className="min-h-28 flex-1 rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm outline-none ring-0"
            />
            <button
              onClick={startPipeline}
              disabled={isRunning || !idea.trim()}
              className="rounded-2xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
            >
              {isRunning ? 'Running pipeline...' : 'Start pipeline'}
            </button>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/30">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Execution pipeline</h2>
              <span className="text-sm text-slate-400">Live SSE streaming</span>
            </div>
            <div className="mt-6 space-y-3">
              {results.map((result, index) => {
                const isActive = index === activeIndex;
                const isDone = result.status === 'done';
                const isExpanded = expandedIndex === index || (isActive && !isDone);
                return (
                  <div key={result.name} className={`rounded-2xl border p-4 transition ${isActive ? 'border-cyan-500 bg-cyan-500/10' : 'border-slate-800 bg-slate-950/70'}`}>
                    <button
                      className="flex w-full items-center justify-between text-left"
                      onClick={() => {
                        setActiveIndex(index);
                        setExpandedIndex(isExpanded ? null : index);
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${isDone ? 'bg-emerald-500/20 text-emerald-400' : isActive ? 'bg-cyan-500/20 text-cyan-300' : 'bg-slate-800 text-slate-300'}`}>
                          {isDone ? '✓' : index + 1}
                        </div>
                        <div>
                          <p className="font-medium">{result.name}</p>
                          <p className="text-sm text-slate-400">{result.status}</p>
                        </div>
                      </div>
                      <span className="text-xs uppercase tracking-[0.25em] text-slate-500">{isActive ? 'active' : isDone ? 'complete' : 'waiting'}</span>
                    </button>
                    {(isExpanded || isActive) && (result.output || isActive) && (
                      <div className="mt-3 rounded-xl border border-slate-800 bg-slate-900/90 p-3">
                        <pre className="whitespace-pre-wrap text-sm text-slate-300">{result.output || 'Waiting for output...'}</pre>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl shadow-slate-950/30">
            <h2 className="text-xl font-semibold">Deliverables</h2>
            <p className="text-sm text-slate-400">The final bundle includes architecture notes, code, schema, QA findings, and README content.</p>
            <button
              onClick={downloadBundle}
              disabled={completedCount < 3}
              className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 font-semibold text-cyan-200 transition hover:bg-cyan-500/20 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800 disabled:text-slate-500"
            >
              Download Project
            </button>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-400">
              <p className="font-medium text-slate-200">What happens next</p>
              <ul className="mt-3 space-y-2">
                <li>• Requirements are extracted and handed off.</li>
                <li>• Architecture and implementation are generated.</li>
                <li>• QA, review, and documentation complete the handoff.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
