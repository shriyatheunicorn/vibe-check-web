import type { VibeReport } from "./types";

export const demoReport: VibeReport = {
  url: "https://example.com",
  title: "Example Product",
  verdict: "Polished and credible, but it takes too long to say what the product actually does.",
  audience: {
    label: "Technical founders and product teams evaluating a faster way to ship",
    confidence: 82
  },
  personality: {
    label: "Smart but guarded",
    feelsLike: "Enterprise software trying to look startup-friendly.",
    risk: "The page spends emotional capital before it gives visitors a concrete product picture."
  },
  scores: {
    clarity: 68,
    trust: 84,
    energy: 73,
    polish: 88,
    memorability: 57,
    conversionConfidence: 71
  },
  signals: [
    {
      label: "Trust proof shows up early",
      tone: "trust",
      detail: "Customer logos and security cues make the page feel legitimate."
    },
    {
      label: "Hero copy is abstract",
      tone: "unclear",
      detail: "The headline sounds premium, but the product category needs decoding."
    },
    {
      label: "CTA has momentum",
      tone: "delight",
      detail: "The primary action is visible, direct, and easy to commit to."
    }
  ],
  storyboard: [
    { time: "0s", observation: "Strong visual polish. The site feels expensive before it feels specific." },
    { time: "8s", observation: "The CTA is findable, but the value prop still asks the visitor to infer too much." },
    { time: "19s", observation: "Trust rises once proof and customer language enters the scan." },
    { time: "34s", observation: "A concrete product screenshot would make the whole pitch snap into focus." }
  ],
  annotations: [
    { x: 8, y: 12, width: 46, height: 18, tone: "unclear", note: "Beautiful, but abstract." },
    { x: 62, y: 13, width: 24, height: 11, tone: "delight", note: "CTA is easy to spot." },
    { x: 14, y: 62, width: 70, height: 16, tone: "trust", note: "Proof section helps." }
  ]
};
