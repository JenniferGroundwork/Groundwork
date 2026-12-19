import { useState } from "react";

const MOCHA = "#6B4F3A";
const AMBER = "#C8860A";
const CAMEL = "#C19A6B";
const CAMEL_TEXT = "#86673F"; // darker camel so small text on light backgrounds passes contrast
const IVORY = "#F5F0E8";
const DARK_MOCHA = "#3D2B1F";
const TEAL = "#5B7B7A";
const OLIVE = "#6B7A3C";
const LIGHT_TAN = "#EDE8E0";
const NA_GREY = "#8A7F74";

const EMAILJS_SERVICE_ID = "service_cyqajke";
const EMAILJS_TEMPLATE_ID = "template_aad5sz9";
const EMAILJS_PUBLIC_KEY = "ddmCOCTdL-y8LI22-";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// "Doesn't apply" answers are stored as this value and left out of every score.
const NA = "na";

const areas = [
  {
    id: 1,
    title: "Systems & Tools",
    description: "The software, platforms, and tools your team uses daily.",
    questions: [
      "Our tools and software work well together. Information doesn't have to be entered twice.",
      "We know how to use the tools we already have in a way that actually supports how the business runs.",
      "Our systems still make sense for how we operate today (not just how we started).",
      "When someone is away, our tools and systems keep things moving without them.",
    ],
  },
  {
    id: 2,
    title: "Data & Documentation",
    description: "Where your business knowledge lives and how it's shared.",
    questions: [
      "Important information (logins, contracts, processes) is stored somewhere the right people can find it when they need it.",
      "If a key team member left tomorrow, we could find what we need to keep running.",
      "Decisions and process changes are communicated clearly and/or documented.",
      "We don't rely on one person's memory or notebook to keep things on track.",
    ],
  },
  {
    id: 3,
    title: "Roles & Ownership",
    description: "Whether your team knows who does what, and actually owns it.",
    questions: [
      "Every person on the team has a clear understanding of their responsibilities.",
      "When something goes wrong, it's obvious who owns the fix.",
      "Tasks do not fall through the cracks because of confusion about who handles them.",
      "Workload isn't dependent on one or two people who always pick up the slack.",
    ],
  },
  {
    id: 4,
    title: "Leadership Visibility",
    description: "How connected leadership is to what's actually happening on the ground.",
    questions: [
      "I know what's happening in my business day to day, not just what I'm told.",
      "I find out about problems when they're happening, not after they've escalated.",
      "I'm confident the information I receive is accurate and complete, not filtered.",
      "There are no areas of the business I feel disconnected from or in the dark about.",
    ],
  },
  {
    id: 5,
    title: "Communication & Alignment",
    description: "How well information flows through your team.",
    questions: [
      "When something changes, the whole team finds out clearly and at the same time.",
      "Team members understand why they're doing what they're doing, not just what to do.",
      "There are no departments or individuals that operate like they're a separate business.",
      "New team members know where to go to get a full picture of how things work.",
    ],
  },
  {
    id: 6,
    title: "Financial Visibility",
    description: "How clearly you can see your numbers at any given moment.",
    questions: [
      "I know at any given moment whether the business is profitable.",
      "Invoicing, payments, and expenses are tracked in one place.",
      "We follow up on outstanding invoices - nothing slips through.",
      "I look at the numbers regularly, not just when something feels wrong or I need to make a big purchase.",
    ],
  },
  {
    id: 7,
    title: "Client Experience Consistency",
    description: "Whether every client gets the same quality experience every time.",
    questions: [
      "A client's experience is consistent regardless of which team member is involved.",
      "We have a clear, repeatable process from first contact to completed job or service.",
      "We handle complaints or issues with the same approach every time.",
      "We actively track client satisfaction and do something with that information.",
    ],
  },
  {
    id: 8,
    title: "Capacity & Workload",
    description: "Whether your team is resourced fairly and sustainably.",
    questions: [
      "Work is assigned based on actual capacity, not just habit or who usually does it.",
      "Team members have a way to flag when they're overloaded before it becomes a problem.",
      "We're not regularly turning down work or dropping the ball due to capacity issues.",
      "Our standards don't slip when things get busy.",
    ],
  },
  {
    id: 9,
    title: "Growth Readiness",
    description: "Whether your business could handle more without breaking.",
    questions: [
      "We could take on more clients or jobs without me having to manually keep track of everything.",
      "There are no obvious bottlenecks that could become crises under pressure.",
      "Decisions don't stall because I'm the only one who can make them.",
      "I know what's holding the business back from growing.",
    ],
  },
  {
    id: 10,
    title: "Owner Dependency & Continuity",
    description: "How much the business depends on you personally to function.",
    questions: [
      "The business would keep running smoothly if I was unavailable for two weeks.",
      "There are no processes, relationships, or decisions that are exclusively mine.",
      "Client and vendor relationships belong to the business, not just to me personally.",
      "If I wanted to take real time off, bring on help, or eventually step back, the business could keep going without me.",
    ],
  },
];

// Solo-specific overrides for areas 3, 4 and 5. Used when the respondent
// indicates they run the business alone (no contractors or team).
// Same diagnostic intent as the team versions, reframed for a
// business where there's no one else to have gaps or overlaps with.
const soloAreaOverrides = {
  3: {
    title: "Ownership & Follow-Through",
    description: "Whether the things only you know how to do are still safe if something happens to you.",
    questions: [
      "If you got sick for a week, the things only you know how to do would still get done, or could wait without anything breaking.",
      "When you take on a contractor or helper, it's genuinely clear what's theirs to handle versus what stays with you.",
      "The important parts of how your business runs are written down well enough that someone else could follow them.",
      "Nothing critical is 'figure it out when it comes up' - the important calls have an answer before you need it.",
    ],
  },
  4: {
    title: "Business Visibility",
    description: "How clearly you can see what's going on in your business without holding all of it in your head.",
    questions: [
      "I know what's happening in my business day to day without having to keep it all in my head.",
      "I can see what's booked, what's in progress, and what's still waiting on me in one place.",
      "I usually catch problems while they're still small and easy to fix.",
      "There's no part of the business I avoid looking at because I'm not sure what I'll find.",
    ],
  },
  5: {
    title: "Clarity for Anyone Who Touches Your Business",
    description: "Whether the people around your business, clients, contractors, future-you, could pick up what they need without a long explanation.",
    questions: [
      "A contractor, assistant, or collaborator could step in and understand what to do without a long explanation from you.",
      "Clients get the same clear experience from you every time, not something that depends on how busy or scattered you are that week.",
      "If you wanted to hand off a task tomorrow, there's something you could actually hand them, not just a verbal explanation.",
      "You're not the only place information about your business lives. Someone else, or some system, would know what you know.",
    ],
  },
};

// Single-question overrides for the "solo" gate answer (just me, or me plus
// a contractor or two). Unlike soloAreaOverrides (which swaps a whole
// area), these areas keep their original title, description, and most
// questions - only specific questions that assumed multiple team members
// (or someone other than the owner making decisions) get replaced. Keyed
// by area id, then by the index of the question being replaced.
const soloQuestionOverrides = {
  2: {
    1: "If the person who knows this best was suddenly unavailable, we could still find what we need to keep running.",
    3: "If you had to hand off tomorrow, someone could pick up where you left off without needing your memory to fill the gaps.",
  },
  7: {
    0: "A client gets the same experience every time, no matter how busy or stretched things get behind the scenes.",
  },
  8: {
    0: "Work goes to the right person on purpose, not just out of habit or convenience.",
    1: "There's a way to flag when you (or whoever's helping) are overloaded, before it becomes a problem.",
  },
  9: {
    2: "When things get busy, I don't become the bottleneck that holds everything else up.",
  },
  10: {
    1: "The things only I can do are the things only I should be doing, and the rest could be handed off if I needed to.",
  },
};

// Returns the area set to use for this respondent. businessSize is a
// two-way fork: "solo" (just me, or me plus a contractor or two) gets
// soloAreaOverrides swapped in for areas 3, 4 and 5 - at that scale,
// responsibility isn't genuinely distributed yet, so the team-framed
// questions about who-owns-what, filtered information and team-wide
// alignment don't match reality closely enough to feel like they apply.
// Only "team" (a real team working alongside you) gets the original
// team-based questions for those areas. "solo" also gets
// soloQuestionOverrides applied.
function getActiveAreas(businessSize) {
  const isTeam = businessSize === "team";
  return areas.map((a) => {
    let next = a;
    if (!isTeam && soloAreaOverrides[a.id]) {
      next = { ...next, ...soloAreaOverrides[a.id] };
    }
    if (!isTeam && soloQuestionOverrides[a.id]) {
      const overrides = soloQuestionOverrides[a.id];
      next = {
        ...next,
        questions: next.questions.map((q, i) => overrides[i] ?? q),
      };
    }
    return next;
  });
}

const ratings = [
  { value: 1, label: "Rarely true", color: "#C0392B" },
  { value: 2, label: "Sometimes true", color: "#be6415" },
  { value: 3, label: "Often true", color: AMBER },
  { value: 4, label: "Almost always true", color: OLIVE },
];

function getStatus(score) {
  if (score === null) return { label: "Not scored", color: NA_GREY, bg: LIGHT_TAN };
  if (score <= 1.5) return { label: "Needs Attention", color: "#C0392B", bg: "#FDECEA" };
  if (score <= 2.5) return { label: "Work to Do", color: "#be6415", bg: "#FEF3E2" };
  if (score <= 3.2) return { label: "On Track", color: AMBER, bg: "#FEF9EC" };
  return { label: "Strong", color: OLIVE, bg: "#EFF4E8" };
}

// One description per score band, matching the getStatus thresholds.
function getOverallSummary(score) {
  if (score <= 1.5) {
    return "A lot of your business is probably running on memory, workarounds, and you personally holding it together. That's really common when a business grows faster than the systems behind it, and it's also where a few changes tend to make the biggest difference.";
  }
  if (score <= 2.5) {
    return "Some things are working well, and there are still important parts of how the business runs that depend on memory, manual follow-up, or one person remembering to do them.";
  }
  if (score <= 3.2) {
    return "You've got a reasonably solid setup. The areas below are where things could run more consistently and take up less of your time.";
  }
  return "Your business has good foundations in place, so the next step is usually connecting the systems you already have, cutting out extra steps, and getting ready to take on more.";
}

const readinessOptions = [
  { value: "ready", label: "Yes, I know what needs fixing and I'd like help putting it in place" },
  { value: "unsure", label: "I know something isn't working, I'm just not sure what the fix is" },
  { value: "exploring", label: "I'm looking into ways to make things run better" },
  { value: "curious", label: "I mostly wanted to see where things stand" },
];

async function sendResultsEmail(params) {
  await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, EMAILJS_PUBLIC_KEY);
}

export default function SelfAssessment() {
  const [currentArea, setCurrentArea] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [started, setStarted] = useState(false);
  const [businessSize, setBusinessSize] = useState(null); // null | "solo" | "team"

  const [readiness, setReadiness] = useState(null);
  const [frustration, setFrustration] = useState("");

  const [emailName, setEmailName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [emailStatus, setEmailStatus] = useState(null); // null | "sending" | "sent" | "error"
  const [emailError, setEmailError] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const activeAreas = getActiveAreas(businessSize);

  const totalAnswered = Object.keys(answers).length;
  const totalQuestions = activeAreas.reduce((acc, a) => acc + a.questions.length, 0);

  function setAnswer(areaId, qIdx, value) {
    setAnswers((prev) => ({ ...prev, [`${areaId}-${qIdx}`]: value }));
  }

  // Average of the numeric answers only. Returns null if every question in
  // the area was marked "Doesn't apply", so that area drops out of scoring.
  function getAreaScore(areaId) {
    const area = activeAreas.find((a) => a.id === areaId);
    const vals = area.questions
      .map((_, i) => answers[`${areaId}-${i}`])
      .filter((v) => typeof v === "number");
    if (!vals.length) return null;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  function areaComplete(areaId) {
    const area = activeAreas.find((a) => a.id === areaId);
    return area.questions.every((_, i) => answers[`${areaId}-${i}`] !== undefined);
  }

  const allComplete = activeAreas.every((a) => areaComplete(a.id));

  const scoredAreas = activeAreas.filter((a) => getAreaScore(a.id) !== null);

  const sortedAreas = [...scoredAreas].sort((a, b) => getAreaScore(a.id) - getAreaScore(b.id));

  function getOverallScore() {
    if (!scoredAreas.length) return 0;
    return scoredAreas.reduce((acc, a) => acc + getAreaScore(a.id), 0) / scoredAreas.length;
  }

  // Mirrors the three outcomes of the Systems Walkthrough:
  // broad gaps -> a build, contained gaps -> a self-serve tool, solid -> no fix needed right now.
  function getRoute() {
    const weakCount = scoredAreas.filter((a) => getAreaScore(a.id) <= 2.5).length;
    if (weakCount >= 4) return "broad";
    if (weakCount >= 1) return "narrow";
    return "solid";
  }

  function buildScorecard() {
    return activeAreas.map((area) => {
      const score = getAreaScore(area.id);
      const status = getStatus(score);
      return score === null
        ? `${area.title}: Not scored (marked as not applicable)`
        : `${area.title}: ${score.toFixed(1)} / 4.0   ${status.label}`;
    }).join("\n");
  }

  function buildPriorities() {
    return sortedAreas.slice(0, 3)
      .map((a, i) => `${i + 1}.  ${a.title}`)
      .join("\n");
  }

  async function handleSendEmail() {
    if (!emailName.trim() || !emailAddress.trim()) return;
    if (honeypot) return; // bots fill hidden fields; people don't
    if (!EMAIL_PATTERN.test(emailAddress.trim())) {
      setEmailError("That email address doesn't look right. Check it and try again.");
      return;
    }
    if (emailName.trim().length > 100) {
      setEmailError("Please keep your name under 100 characters.");
      return;
    }
    setEmailError("");

    setEmailStatus("sending");
    try {
      await sendResultsEmail({
        to_name: emailName.trim(),
        to_email: emailAddress.trim(),
        overall_score: getOverallScore().toFixed(1),
        scorecard: buildScorecard(),
        priorities: buildPriorities(),
        business_size: businessSize === "team" ? "Team" : "Solo / small",
        readiness: readinessOptions.find((o) => o.value === readiness)?.label || "Not answered",
        frustration: frustration.trim() || "Not answered",
      });
      setEmailStatus("sent");
    } catch {
      setEmailStatus("error");
    }
  }

  if (!started) {
    return (
      <div style={{ minHeight: "100vh", background: IVORY, fontFamily: "'Georgia', serif", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
        <div style={{ maxWidth: 620, width: "100%", textAlign: "center" }}>
          <div style={{ marginBottom: 8, fontSize: 11, letterSpacing: "0.2em", color: CAMEL_TEXT, textTransform: "uppercase", fontFamily: "sans-serif" }}>Groundwork Consult</div>
          <h1 style={{ fontSize: 38, color: DARK_MOCHA, margin: "0 0 12px", lineHeight: 1.2, fontWeight: 700 }}>The Operational<br />Self-Assessment</h1>
          <div style={{ width: 48, height: 3, background: AMBER, margin: "0 auto 24px" }} />
          <p style={{ fontSize: 16, color: MOCHA, lineHeight: 1.7, marginBottom: 32, fontFamily: "sans-serif" }}>
            If you know something isn't working in your business and you're not sure what, this assessment will help you see where things are getting stuck and where to start.
          </p>
          <div style={{ background: "white", borderRadius: 12, padding: "28px 32px", marginBottom: 32, textAlign: "left", border: `1px solid ${LIGHT_TAN}` }}>
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {[["10 areas", "of your operation"], ["40 questions", "honest self-scoring"], ["~10 minutes", "to complete"], ["Clear output", "prioritized next steps"]].map(([val, desc]) => (
                <div key={val} style={{ flex: "1 1 120px" }}>
                  <div style={{ fontSize: 17, fontWeight: 700, color: DARK_MOCHA, marginBottom: 2 }}>{val}</div>
                  <div style={{ fontSize: 12, color: CAMEL_TEXT, fontFamily: "sans-serif" }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
          <p style={{ fontSize: 13, color: CAMEL_TEXT, marginBottom: 28, fontFamily: "sans-serif", fontStyle: "italic" }}>
            This self-assessment asks you to be honest and reflective of where you and your business stand. The more accurate you are, the more useful your results will be. If a question doesn't fit how your business works, you can mark it as not applicable.
          </p>
          <div style={{ background: "white", borderRadius: 12, padding: "24px 28px", marginBottom: 28, textAlign: "left", border: `1px solid ${LIGHT_TAN}` }}>
            <p style={{ fontSize: 14, color: DARK_MOCHA, fontWeight: 600, margin: "0 0 14px", fontFamily: "sans-serif" }}>Before we start, how does your business run day to day?</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { value: "solo", label: "Just me, or me plus a contractor or two I bring in when needed" },
                { value: "team", label: "A team of people working alongside me" },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setBusinessSize(opt.value)}
                  style={{
                    textAlign: "left", padding: "12px 16px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontFamily: "sans-serif", fontWeight: 600,
                    border: `2px solid ${businessSize === opt.value ? MOCHA : LIGHT_TAN}`,
                    background: businessSize === opt.value ? MOCHA : "white",
                    color: businessSize === opt.value ? IVORY : DARK_MOCHA,
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={() => setStarted(true)}
            disabled={!businessSize}
            style={{
              background: businessSize ? MOCHA : LIGHT_TAN, color: businessSize ? IVORY : CAMEL, border: "none", borderRadius: 8, padding: "16px 48px", fontSize: 16,
              cursor: businessSize ? "pointer" : "default", letterSpacing: "0.05em", fontFamily: "sans-serif", fontWeight: 600,
            }}
          >
            Begin Assessment →
          </button>
        </div>
      </div>
    );
  }

  if (showResults) {
    const overallScore = getOverallScore();
    const weakest = sortedAreas.slice(0, 3);
    // Only show strengths that aren't already listed as priorities.
    const strongest = sortedAreas.slice(3).slice(-2).reverse();
    const route = getRoute();
    const isSolo = businessSize !== "team";

    const wantsHelp = readiness === "ready" || readiness === "unsure";
    const browsing = readiness === "exploring" || readiness === "curious";
    const callFirst = wantsHelp || (!browsing && route !== "narrow");

    const ctaCopy = {
      broad: isSolo
        ? "Your answers point to gaps across several parts of the business, which usually means a lot of it is still living in your head. That's what the Foundations Build is for. If you'd like help sorting it out, book a discovery call and we'll talk through your results. I'll follow up with a written outline of what I'd recommend and next steps."
        : "Your answers point to gaps across several parts of the business. If you'd like help sorting it out, book a discovery call and we'll talk through your results. I'll follow up with a written outline of build recommendations and next steps.",
      narrow: "Your gaps are mostly contained to one or two areas, so you might not need a full build. One of the self-serve tools could be enough to get things moving, and if you'd rather talk it through, you can still book a discovery call.",
      solid: "Your business is in good shape right now. If you'd like to look at connecting your systems or getting ready to take on more work, I'm happy to talk it through.",
    }[route];

    const primaryBtn = { display: "inline-block", background: AMBER, color: "white", borderRadius: 8, padding: "14px 36px", fontSize: 15, textDecoration: "none", fontWeight: 600, letterSpacing: "0.03em" };
    const secondaryBtn = { display: "inline-block", background: "transparent", color: IVORY, border: `1.5px solid rgba(245,240,232,0.4)`, borderRadius: 8, padding: "14px 36px", fontSize: 15, textDecoration: "none", fontWeight: 600, letterSpacing: "0.03em" };

    return (
      <div style={{ minHeight: "100vh", background: IVORY, fontFamily: "sans-serif", padding: "40px 20px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", color: CAMEL_TEXT, textTransform: "uppercase", marginBottom: 8, fontFamily: "sans-serif" }}>Groundwork Consult</div>
            <h1 style={{ fontSize: 32, color: DARK_MOCHA, margin: "0 0 12px", fontFamily: "Georgia, serif", fontWeight: 700 }}>Your Assessment Results</h1>
            <div style={{ width: 48, height: 3, background: AMBER, margin: "0 auto 16px" }} />
            <p style={{ color: MOCHA, fontSize: 15, maxWidth: 480, margin: "0 auto" }}>Based on your responses, here's an honest picture of where your business stands operationally right now.</p>
          </div>

          {/* Overall score */}
          <div style={{ background: DARK_MOCHA, borderRadius: 12, padding: "28px 32px", marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
              <div style={{ textAlign: "center", minWidth: 100 }}>
                <div style={{ fontSize: 36, fontWeight: 700, color: IVORY, fontFamily: "Georgia, serif", lineHeight: 1 }}>{overallScore.toFixed(1)}</div>
                <div style={{ fontSize: 11, color: AMBER, letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 4 }}>out of 4.0</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 18, color: IVORY, fontFamily: "Georgia, serif", marginBottom: 6 }}>Overall Operational Score</div>
                <div style={{ fontSize: 14, color: CAMEL, lineHeight: 1.6 }}>{getOverallSummary(overallScore)}</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: CAMEL, marginTop: 16, fontStyle: "italic" }}>
              These results are based on your own answers, so think of them as a starting point for a conversation rather than a formal audit.
            </div>
          </div>

          {/* All areas scorecard */}
          <div style={{ background: "white", borderRadius: 12, padding: "24px 28px", marginBottom: 24, border: `1px solid ${LIGHT_TAN}` }}>
            <h2 style={{ fontSize: 16, color: DARK_MOCHA, margin: "0 0 20px", fontFamily: "Georgia, serif", fontWeight: 700 }}>Scorecard by Area</h2>
            {activeAreas.map((area) => {
              const score = getAreaScore(area.id);
              const status = getStatus(score);
              const pct = score === null ? 0 : (score / 4) * 100;
              return (
                <div key={area.id} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: DARK_MOCHA, fontWeight: 600 }}>{area.title}</span>
                    <span style={{ fontSize: 12, color: status.color, background: status.bg, padding: "2px 10px", borderRadius: 20, fontWeight: 600 }}>{status.label}</span>
                  </div>
                  <div style={{ height: 8, background: LIGHT_TAN, borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: status.color, borderRadius: 4, transition: "width 0.6s ease" }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Top priorities */}
          {weakest.length > 0 && (
            <div style={{ background: "white", borderRadius: 12, padding: "24px 28px", marginBottom: 24, border: `1px solid ${LIGHT_TAN}` }}>
              <h2 style={{ fontSize: 16, color: DARK_MOCHA, margin: "0 0 6px", fontFamily: "Georgia, serif", fontWeight: 700 }}>Where to Start Looking</h2>
              <p style={{ fontSize: 13, color: CAMEL_TEXT, margin: "0 0 20px" }}>These are your lowest-scoring areas, which is usually the best place to start. What matters most right now might still be something else, and that's worth talking through.</p>
              {weakest.map((area, i) => {
                const score = getAreaScore(area.id);
                const status = getStatus(score);
                return (
                  <div key={area.id} style={{ display: "flex", gap: 16, marginBottom: 16, padding: "16px", background: status.bg, borderRadius: 8, borderLeft: `4px solid ${status.color}`, textAlign: "left" }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: status.color, fontFamily: "Georgia, serif", minWidth: 28 }}>{i + 1}</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: DARK_MOCHA, marginBottom: 4 }}>{area.title}</div>
                      <div style={{ fontSize: 13, color: MOCHA, lineHeight: 1.6 }}>{area.description}</div>
                      <div style={{ fontSize: 12, color: status.color, marginTop: 6, fontWeight: 600 }}>Score: {score.toFixed(1)} / 4.0</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Strengths */}
          {strongest.length > 0 && (
            <div style={{ background: "white", borderRadius: 12, padding: "24px 28px", marginBottom: 24, border: `1px solid ${LIGHT_TAN}` }}>
              <h2 style={{ fontSize: 16, color: DARK_MOCHA, margin: "0 0 6px", fontFamily: "Georgia, serif", fontWeight: 700 }}>Where You're Strong</h2>
              <p style={{ fontSize: 13, color: CAMEL_TEXT, margin: "0 0 16px" }}>These areas are working. Protect them as you make changes elsewhere.</p>
              {strongest.map((area) => {
                const score = getAreaScore(area.id);
                return (
                  <div key={area.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#EFF4E8", borderRadius: 8, marginBottom: 8, borderLeft: `4px solid ${OLIVE}` }}>
                    <span style={{ fontSize: 14, color: DARK_MOCHA, fontWeight: 600 }}>{area.title}</span>
                    <span style={{ fontSize: 13, color: OLIVE, fontWeight: 700 }}>{score.toFixed(1)} / 4.0</span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Readiness + biggest frustration */}
          <div style={{ background: "white", borderRadius: 12, padding: "28px 32px", marginBottom: 24, border: `1px solid ${LIGHT_TAN}` }}>
            <h2 style={{ fontSize: 16, color: DARK_MOCHA, margin: "0 0 16px", fontFamily: "Georgia, serif", fontWeight: 700 }}>Would you like help with any of this?</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
              {readinessOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setReadiness(opt.value)}
                  style={{
                    textAlign: "left", padding: "12px 16px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontFamily: "sans-serif", fontWeight: 600,
                    border: `2px solid ${readiness === opt.value ? MOCHA : LIGHT_TAN}`,
                    background: readiness === opt.value ? MOCHA : "white",
                    color: readiness === opt.value ? IVORY : DARK_MOCHA,
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <label htmlFor="frustration" style={{ display: "block", fontSize: 14, color: DARK_MOCHA, fontWeight: 600, marginBottom: 6 }}>
              What's taking up the most time or causing the most frustration in your business right now? <span style={{ fontWeight: 400, color: CAMEL_TEXT }}>(optional)</span>
            </label>
            <p style={{ fontSize: 12, color: CAMEL_TEXT, margin: "0 0 10px" }}>Your answer is included with your results if you email them below.</p>
            <textarea
              id="frustration"
              maxLength={1000}
              rows={4}
              value={frustration}
              onChange={(e) => setFrustration(e.target.value)}
              style={{ width: "100%", boxSizing: "border-box", padding: "12px 16px", borderRadius: 8, border: `1px solid ${LIGHT_TAN}`, fontSize: 14, fontFamily: "sans-serif", color: DARK_MOCHA, outline: "none", background: IVORY, resize: "vertical" }}
            />
          </div>

          {/* Email capture */}
          <div style={{ background: "white", borderRadius: 12, padding: "28px 32px", marginBottom: 24, border: `1px solid ${LIGHT_TAN}` }}>
            <h2 style={{ fontSize: 16, color: DARK_MOCHA, margin: "0 0 6px", fontFamily: "Georgia, serif", fontWeight: 700 }}>Email yourself a copy</h2>
            <p style={{ fontSize: 13, color: CAMEL_TEXT, margin: "0 0 20px" }}>Get your full scorecard in your inbox so you can come back to it, or bring it with you if we end up talking.</p>

            {emailStatus === "sent" ? (
              <p style={{ fontSize: 14, color: OLIVE, fontWeight: 600 }}>Sent! Check your inbox. Reach out to jennifer@groundworkconsult.ca if you don't see it within a few minutes.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  aria-label="Your name"
                  maxLength={100}
                  placeholder="Your name"
                  value={emailName}
                  onChange={(e) => setEmailName(e.target.value)}
                  style={{ padding: "12px 16px", borderRadius: 8, border: `1px solid ${LIGHT_TAN}`, fontSize: 14, fontFamily: "sans-serif", color: DARK_MOCHA, outline: "none", background: IVORY }}
                />
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  aria-label="Your email address"
                  aria-invalid={emailError ? "true" : "false"}
                  maxLength={254}
                  placeholder="Your email address"
                  value={emailAddress}
                  onChange={(e) => { setEmailAddress(e.target.value); if (emailError) setEmailError(""); }}
                  style={{ padding: "12px 16px", borderRadius: 8, border: `1px solid ${LIGHT_TAN}`, fontSize: 14, fontFamily: "sans-serif", color: DARK_MOCHA, outline: "none", background: IVORY }}
                />
                {/* Honeypot: hidden from people, bots fill it in */}
                <input
                  type="text"
                  name="company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
                />
                {emailError && (
                  <p role="alert" style={{ fontSize: 13, color: "#C0392B", margin: 0 }}>{emailError}</p>
                )}
                <button
                  onClick={handleSendEmail}
                  disabled={!emailName.trim() || !emailAddress.trim() || emailStatus === "sending"}
                  style={{
                    padding: "12px 24px", borderRadius: 8, border: "none", fontSize: 14, fontWeight: 600, fontFamily: "sans-serif", cursor: emailName.trim() && emailAddress.trim() ? "pointer" : "default",
                    background: emailName.trim() && emailAddress.trim() ? MOCHA : LIGHT_TAN,
                    color: emailName.trim() && emailAddress.trim() ? IVORY : CAMEL,
                  }}
                >
                  {emailStatus === "sending" ? "Sending..." : "Email my results"}
                </button>
                {emailStatus === "error" && (
                  <p role="alert" style={{ fontSize: 13, color: "#C0392B", margin: 0 }}>Something went wrong and your results weren't sent. Your answers are still here, so you can try again, or reach out to jennifer@groundworkconsult.ca.</p>
                )}
                <p style={{ fontSize: 12, color: CAMEL_TEXT, margin: 0 }}>
                  Your email is only used to send your results, and I'll only follow up if you ask me to. You won't be added to a mailing list. <a href="/privacy" style={{ color: MOCHA }}>Privacy policy</a>
                </p>
              </div>
            )}
          </div>

          {/* CTA */}
          <div style={{ background: MOCHA, borderRadius: 12, padding: "32px", textAlign: "center" }}>
            <h2 style={{ fontSize: 22, color: IVORY, margin: "0 0 12px", fontFamily: "Georgia, serif" }}>What's next</h2>
            <p style={{ color: CAMEL, fontSize: 14, margin: "0 0 24px", lineHeight: 1.7 }}>{ctaCopy}</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              {callFirst ? (
                <>
                  <a href="/book" style={primaryBtn}>Book a Discovery Call</a>
                  {route === "broad" ? (
                    <a href="mailto:jennifer@groundworkconsult.ca" style={secondaryBtn}>Send an Email</a>
                  ) : (
                    <a href="/tools" style={secondaryBtn}>Browse the Tools</a>
                  )}
                </>
              ) : (
                <>
                  <a href="/tools" style={primaryBtn}>Browse the Tools</a>
                  <a href="/book" style={secondaryBtn}>Book a Discovery Call</a>
                </>
              )}
            </div>
            <div style={{ marginTop: 16, fontSize: 12, color: CAMEL }}>jennifer@groundworkconsult.ca · groundworkconsult.ca</div>
          </div>

        </div>
      </div>
    );
  }

  const area = activeAreas[currentArea];
  const progress = (totalAnswered / totalQuestions) * 100;

  return (
    <div style={{ minHeight: "100vh", background: IVORY, fontFamily: "sans-serif", padding: "0 0 60px" }}>
      {/* Header */}
      <div style={{ background: DARK_MOCHA, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 13, color: CAMEL, letterSpacing: "0.08em", fontFamily: "Georgia, serif" }}>Groundwork Consult</div>
        <div style={{ fontSize: 12, color: CAMEL }}>{totalAnswered} of {totalQuestions} answered</div>
      </div>

      {/* Progress bar */}
      <div style={{ height: 4, background: LIGHT_TAN }}>
        <div style={{ height: "100%", width: `${progress}%`, background: AMBER, transition: "width 0.3s ease" }} />
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "32px 20px" }}>
        {/* Area nav */}
        <div style={{ display: "flex", gap: 6, marginBottom: 32, flexWrap: "wrap" }}>
          {activeAreas.map((a, i) => {
            const complete = areaComplete(a.id);
            const active = i === currentArea;
            return (
              <button key={a.id} onClick={() => setCurrentArea(i)} style={{
                padding: "5px 12px", borderRadius: 20, fontSize: 11, cursor: "pointer", fontWeight: 600, letterSpacing: "0.03em", border: "none",
                background: active ? MOCHA : complete ? "#EFF4E8" : LIGHT_TAN,
                color: active ? IVORY : complete ? OLIVE : CAMEL_TEXT,
              }}>
                {complete ? "✓ " : ""}{a.id}. {a.title.split(" ")[0]}
              </button>
            );
          })}
        </div>

        {/* Area header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, letterSpacing: "0.15em", color: CAMEL_TEXT, textTransform: "uppercase", marginBottom: 6 }}>Area {area.id} of {activeAreas.length}</div>
          <h2 style={{ fontSize: 28, color: DARK_MOCHA, margin: "0 0 8px", fontFamily: "Georgia, serif", fontWeight: 700 }}>{area.title}</h2>
          <div style={{ width: 36, height: 2, background: AMBER, marginBottom: 12 }} />
          <p style={{ fontSize: 14, color: MOCHA, margin: 0, lineHeight: 1.6 }}>{area.description}</p>
        </div>

        {/* Rating legend */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
          {ratings.map((r) => (
            <div key={r.value} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: MOCHA }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: r.color }} />
              <span>{r.value} - {r.label}</span>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: MOCHA }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: NA_GREY }} />
            <span>N/A - Doesn't apply to my business</span>
          </div>
        </div>

        {/* Questions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 36 }}>
          {area.questions.map((q, i) => {
            const key = `${area.id}-${i}`;
            const selected = answers[key];
            return (
              <div key={i} style={{ background: "white", borderRadius: 10, padding: "20px 24px", border: `1px solid ${LIGHT_TAN}`, transition: "all 0.2s" }}>
                <p style={{ fontSize: 14, color: DARK_MOCHA, margin: "0 0 14px", lineHeight: 1.6 }}>{q}</p>
                <div style={{ display: "flex", gap: 8 }}>
                  {ratings.map((r) => (
                    <button key={r.value} onClick={() => setAnswer(area.id, i, r.value)} style={{
                      flex: 1, padding: "10px 4px", borderRadius: 8, border: `2px solid ${selected === r.value ? r.color : LIGHT_TAN}`,
                      background: selected === r.value ? r.color : "white", color: selected === r.value ? "white" : CAMEL_TEXT,
                      cursor: "pointer", fontSize: 13, fontWeight: 700, transition: "all 0.15s",
                    }}>
                      {r.value}
                    </button>
                  ))}
                  <button onClick={() => setAnswer(area.id, i, NA)} aria-label="Doesn't apply" style={{
                    flex: 1, padding: "10px 4px", borderRadius: 8, border: `2px solid ${selected === NA ? NA_GREY : LIGHT_TAN}`,
                    background: selected === NA ? NA_GREY : "white", color: selected === NA ? "white" : CAMEL_TEXT,
                    cursor: "pointer", fontSize: 12, fontWeight: 700, transition: "all 0.15s",
                  }}>
                    N/A
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button onClick={() => setCurrentArea((p) => Math.max(0, p - 1))} disabled={currentArea === 0} style={{
            padding: "12px 24px", borderRadius: 8, border: `1px solid ${LIGHT_TAN}`, background: "white", color: currentArea === 0 ? LIGHT_TAN : MOCHA,
            cursor: currentArea === 0 ? "default" : "pointer", fontSize: 14, fontWeight: 600,
          }}>← Previous</button>

          {currentArea < activeAreas.length - 1 ? (
            <button onClick={() => setCurrentArea((p) => p + 1)} style={{
              padding: "12px 28px", borderRadius: 8, border: "none", background: MOCHA, color: IVORY, cursor: "pointer", fontSize: 14, fontWeight: 600,
            }}>Next Area →</button>
          ) : (
            <button onClick={() => setShowResults(true)} disabled={!allComplete} style={{
              padding: "12px 28px", borderRadius: 8, border: "none",
              background: allComplete ? AMBER : LIGHT_TAN, color: allComplete ? "white" : CAMEL,
              cursor: allComplete ? "pointer" : "default", fontSize: 14, fontWeight: 600,
            }}>
              {allComplete ? "See My Results →" : `${totalQuestions - totalAnswered} questions remaining`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}