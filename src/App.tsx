import { Activity, ArrowRight, BadgeCheck, Eye, Gauge, Loader2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { demoReport } from "./demoReport";
import type { ScoreKey, Tone, VibeReport } from "./types";

const scoreLabels: Record<ScoreKey, string> = {
  clarity: "Clarity",
  trust: "Trust",
  energy: "Energy",
  polish: "Polish",
  memorability: "Memory",
  conversionConfidence: "Conversion"
};

const toneClass: Record<Tone, string> = {
  trust: "tone-trust",
  friction: "tone-friction",
  delight: "tone-delight",
  unclear: "tone-unclear"
};

function Radar({ scores }: { scores: VibeReport["scores"] }) {
  const keys = Object.keys(scoreLabels) as ScoreKey[];
  const center = 150;
  const points = keys
    .map((key, index) => {
      const angle = (Math.PI * 2 * index) / keys.length - Math.PI / 2;
      const radius = scores[key] * 1.08;
      return `${center + Math.cos(angle) * radius},${center + Math.sin(angle) * radius}`;
    })
    .join(" ");

  return (
    <div className="radar-wrap">
      <svg viewBox="0 0 300 300" role="img" aria-label="Vibe radar chart">
        {[45, 80, 115].map((radius) => (
          <circle key={radius} cx={center} cy={center} r={radius} className="radar-ring" />
        ))}
        {keys.map((key, index) => {
          const angle = (Math.PI * 2 * index) / keys.length - Math.PI / 2;
          const labelX = center + Math.cos(angle) * 127;
          const labelY = center + Math.sin(angle) * 127;
          const textAnchor = Math.cos(angle) > 0.35 ? "start" : Math.cos(angle) < -0.35 ? "end" : "middle";
          return (
            <g key={key}>
              <line x1={center} y1={center} x2={center + Math.cos(angle) * 118} y2={center + Math.sin(angle) * 118} className="radar-axis" />
              <text x={labelX} y={labelY + 4} textAnchor={textAnchor}>
                {scoreLabels[key]}
              </text>
            </g>
          );
        })}
        <polygon points={points} className="radar-shape" />
      </svg>
    </div>
  );
}

function ScreenshotPanel({ report }: { report: VibeReport }) {
  return (
    <section className="screenshot-panel">
      <div className="browser-chrome">
        <span />
        <span />
        <span />
        <p>{report.url}</p>
      </div>
      <div className="screenshot-stage">
        {report.screenshot ? <img src={report.screenshot} alt="Website screenshot" /> : <div className="synthetic-site" />}
        {report.annotations.map((annotation) => (
          <div
            className={`annotation ${toneClass[annotation.tone]}`}
            key={annotation.note}
            style={{
              left: `${annotation.x}%`,
              top: `${annotation.y}%`,
              width: `${annotation.width}%`,
              height: `${annotation.height}%`
            }}
          >
            <span>{annotation.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

async function fetchReport(url: string): Promise<VibeReport> {
  const endpoint = import.meta.env.VITE_VIBE_CHECK_API_URL as string | undefined;
  const apiKey = import.meta.env.VITE_BROWSERBASE_API_KEY as string | undefined;

  if (!endpoint) {
    await new Promise((resolve) => window.setTimeout(resolve, 900));
    return { ...demoReport, url };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(apiKey ? { "x-bb-api-key": apiKey } : {})
    },
    body: JSON.stringify({ params: { url } })
  });

  if (!response.ok) {
    throw new Error(`Vibe check failed with ${response.status}`);
  }

  return response.json();
}

export default function App() {
  const [url, setUrl] = useState("https://browserbase.com");
  const [report, setReport] = useState<VibeReport>(demoReport);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const average = useMemo(() => {
    const values = Object.values(report.scores);
    return Math.round(values.reduce((total, value) => total + value, 0) / values.length);
  }, [report]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      setReport(await fetchReport(url));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went sideways.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <h1>Vibe Check My Website</h1>
          <p>Send a browser agent through any homepage and turn first impressions into a visual report: emotion, clarity, trust, friction, and the one-line verdict people actually remember.</p>
          <form onSubmit={onSubmit}>
            <Eye size={18} />
            <input value={url} onChange={(event) => setUrl(event.target.value)} aria-label="Website URL" placeholder="https://example.com" />
            <button type="submit" disabled={isLoading}>
              {isLoading ? <Loader2 className="spin" size={18} /> : <ArrowRight size={18} />}
              Check
            </button>
          </form>
          {error ? <p className="error">{error}</p> : null}
        </div>
        <div className="verdict-card">
          <div className="score-orb">
            <Gauge size={24} />
            <strong>{average}</strong>
            <span>overall</span>
          </div>
          <p>{report.verdict}</p>
        </div>
      </section>

      <section className="dashboard">
        <ScreenshotPanel report={report} />
        <aside className="side-stack">
          <div className="panel">
            <div className="panel-title"><Activity size={18} /> Vibe radar</div>
            <Radar scores={report.scores} />
          </div>
          <div className="panel personality">
            <div className="panel-title"><BadgeCheck size={18} /> Audience guess</div>
            <h2>{report.audience.label}</h2>
            <div className="meter"><span style={{ width: `${report.audience.confidence}%` }} /></div>
            <p>{report.audience.confidence}% confidence</p>
          </div>
        </aside>
      </section>

      <section className="lower-grid">
        <div className="panel">
          <div className="panel-title">Personality card</div>
          <h2>{report.personality.label}</h2>
          <p>{report.personality.feelsLike}</p>
          <p className="risk">{report.personality.risk}</p>
        </div>
        <div className="panel">
          <div className="panel-title">Signal scan</div>
          <div className="signals">
            {report.signals.map((signal) => (
              <article className={`signal ${toneClass[signal.tone]}`} key={signal.label}>
                <strong>{signal.label}</strong>
                <span>{signal.detail}</span>
              </article>
            ))}
          </div>
        </div>
        <div className="panel">
          <div className="panel-title">Scan storyboard</div>
          <div className="storyboard">
            {report.storyboard.map((item) => (
              <div className="story-row" key={item.time}>
                <b>{item.time}</b>
                <p>{item.observation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
