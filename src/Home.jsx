import { useState, useEffect } from "react";

const MOCHA      = "#6B4F3A";
const AMBER      = "#C8860A";
const CAMEL      = "#C19A6B";
const OLIVE      = "#6B7A3C";
const TEAL       = "#5B7B7A";
const TEAL_TEXT  = "#4C6968"; // darker teal so small text passes contrast
const IVORY      = "#F5F0E8";
const DARK_GREEN = "#2D4537";
const MID_GREEN  = "#243B2E";
const LIGHT_TAN  = "#EDE8DF";
const TEXT_DARK  = "#1C1C1C";
const TEXT_MID   = "#4A4A4A";
const LIME_CTA   = "#D4E89A";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Inter', sans-serif;
    background: ${IVORY};
    color: ${TEXT_DARK};
    -webkit-font-smoothing: antialiased;
  }

  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    background: ${DARK_GREEN};
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 40px;
    height: 60px;
  }
  .nav-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: ${IVORY};
  }
  .nav-wordmark {
    font-family: 'Playfair Display', serif;
    font-size: 15px;
    font-weight: 600;
    color: ${IVORY};
    letter-spacing: 0.01em;
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 32px;
    list-style: none;
  }
  .nav-links a {
    font-size: 14px;
    color: rgba(245,240,232,0.75);
    text-decoration: none;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: ${IVORY}; }
  .nav-cta {
    background: ${LIME_CTA};
    color: ${DARK_GREEN} !important;
    font-weight: 600 !important;
    padding: 8px 18px;
    border-radius: 30px;
    font-size: 13px !important;
    transition: opacity 0.2s !important;
  }
  .nav-cta:hover { opacity: 0.85; } 
 .hero {
    min-height: 100vh;
    background: ${DARK_GREEN};
    display: flex;
    align-items: center;
    padding: 100px 80px 80px;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 80% 50%, rgba(107,122,60,0.15) 0%, transparent 60%);
    pointer-events: none;
  }
  .hero-inner {
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    align-items: center;
  }
  .hero-eyebrow {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: ${CAMEL};
    margin-bottom: 20px;
  }
  .hero-h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(42px, 5vw, 64px);
    font-weight: 700;
    line-height: 1.1;
    color: ${IVORY};
    margin-bottom: 24px;
  }
  .hero-h1 em { font-style: normal; color: ${LIME_CTA}; }
  .hero-sub {
    font-size: 17px;
    line-height: 1.65;
    color: rgba(245,240,232,0.75);
    margin-bottom: 40px;
    max-width: 420px;
  }
  .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: ${LIME_CTA};
    color: ${DARK_GREEN};
    font-size: 14px;
    font-weight: 600;
    padding: 14px 26px;
    border-radius: 40px;
    text-decoration: none;
    transition: opacity 0.2s, transform 0.2s;
  }
  .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }
  .btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: transparent;
    color: ${IVORY};
    font-size: 14px;
    font-weight: 500;
    padding: 14px 26px;
    border-radius: 40px;
    border: 1.5px solid rgba(245,240,232,0.3);
    text-decoration: none;
    transition: border-color 0.2s, color 0.2s;
  }
  .btn-secondary:hover { border-color: ${IVORY}; color: ${IVORY}; }

  .hero-card {
    background: ${IVORY};
    border-radius: 20px;
    padding: 40px;
    box-shadow: 0 24px 60px rgba(0,0,0,0.25);
  }
  .hero-card-label {
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: ${TEAL_TEXT};
    margin-bottom: 20px;
  }
  .hero-card-item {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 16px 0;
    border-bottom: 1px solid rgba(107,79,58,0.1);
  }
  .hero-card-item:last-child { border-bottom: none; }
  .hero-card-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: ${MOCHA}; margin-top: 7px; flex-shrink: 0;
  }
  .hero-card-text strong {
    display: block; font-size: 14px; font-weight: 600;
    color: ${TEXT_DARK}; margin-bottom: 3px;
  }
  .hero-card-text span { font-size: 13px; color: ${TEXT_MID}; line-height: 1.5; }

  .section { padding: 100px 80px; }
  .section-inner { max-width: 1200px; margin: 0 auto; }
  .eyebrow {
    font-size: 10px; font-weight: 600; letter-spacing: 0.18em;
    text-transform: uppercase; color: ${TEAL_TEXT}; margin-bottom: 16px;
  }
  .eyebrow-light { color: ${CAMEL}; }

  .who { background: ${IVORY}; }
  .who-header {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: start;
    margin-bottom: 60px;
  }
  .who-h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(26px, 2.8vw, 38px);
    font-weight: 700;
    color: ${DARK_GREEN};
    line-height: 1.2;
  }
  .who-desc { font-size: 16px; line-height: 1.65; color: ${TEXT_MID}; }
  .industries {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  .industry-card {
    background: white;
    border-radius: 14px;
    padding: 28px 24px;
    border: 1px solid rgba(107,79,58,0.08);
    transition: box-shadow 0.2s, transform 0.2s;
  }
  .industry-card:hover {
    box-shadow: 0 8px 28px rgba(107,79,58,0.12);
    transform: translateY(-2px);
  }
  .industry-icon {
    width: 40px; height: 40px;
    background: ${LIGHT_TAN}; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 16px;
  }
  .industry-label {
    font-size: 10px; font-weight: 600; letter-spacing: 0.15em;
    text-transform: uppercase; color: ${TEAL_TEXT}; margin-bottom: 8px;
  }
  .industry-h3 {
    font-family: 'Playfair Display', serif;
    font-size: 16px; font-weight: 700; color: ${DARK_GREEN};
    line-height: 1.3; margin-bottom: 10px;
  }
  .industry-p { font-size: 13px; line-height: 1.6; color: ${TEXT_MID}; }

  .foundations { background: ${DARK_GREEN}; padding: 100px 80px; }
  .foundations-inner {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
  }
  .foundations-h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(26px, 2.8vw, 38px); font-weight: 700;
    color: ${IVORY}; line-height: 1.2; margin-bottom: 20px;
  }
  .foundations-p { font-size: 16px; line-height: 1.65; color: rgba(245,240,232,0.75); margin-bottom: 20px; }
  .foundations-cta-note { font-size: 14px; line-height: 1.6; color: rgba(245,240,232,0.65); margin-bottom: 28px; font-style: italic; }
  .foundations-card {
    background: rgba(245,240,232,0.1); border-radius: 16px; padding: 36px;
    border: 1px solid rgba(245,240,232,0.15);
  }
  .foundations-card-title { font-size: 14px; font-weight: 600; color: ${IVORY}; margin-bottom: 20px; }
  .foundations-detail { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 14px; }
  .foundations-detail:last-child { margin-bottom: 0; }
  .foundations-detail-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: ${LIME_CTA}; margin-top: 8px; flex-shrink: 0;
  }
  .foundations-detail p { font-size: 14px; line-height: 1.55; color: rgba(245,240,232,0.8); }

  .services { background: ${DARK_GREEN}; }
  .services-header { text-align: center; margin-bottom: 64px; }
  .services-h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(30px, 3.5vw, 46px);
    font-weight: 700; color: ${IVORY}; line-height: 1.15; margin-bottom: 14px;
  }
  .services-h2 em { font-style: normal; color: ${LIME_CTA}; }
  .services-desc {
    font-size: 16px; line-height: 1.65;
    color: rgba(245,240,232,0.7); max-width: 520px; margin: 0 auto;
  }
  .services-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
  .service-card {
    background: ${MID_GREEN}; border-radius: 16px; padding: 36px 32px;
    border: 1px solid rgba(245,240,232,0.06); position: relative; overflow: hidden;
  }
  .service-num {
    font-family: 'Playfair Display', serif; font-size: 64px; font-weight: 700;
    color: rgba(245,240,232,0.06); position: absolute; top: 20px; right: 24px;
    line-height: 1; pointer-events: none; z-index: 0;
  }
  .service-h3 {
    font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 700;
    color: ${IVORY}; margin-bottom: 14px; line-height: 1.2;
    position: relative; z-index: 1; margin-top: 40px;
  }
  .service-p { font-size: 14px; line-height: 1.65; color: rgba(245,240,232,0.7); margin-bottom: 24px; }
  .service-list { list-style: none; display: flex; flex-direction: column; gap: 8px; text-align: left; }
  .service-list li {
    font-size: 13px; color: rgba(245,240,232,0.6);
    display: flex; align-items: flex-start; gap: 8px;
  }
  .service-list li::before {
    content: ''; width: 5px; height: 5px; border-radius: 50%;
    background: ${CAMEL}; margin-top: 7px; flex-shrink: 0;
  }
  .service-next {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid rgba(245,240,232,0.1);
    font-size: 12px;
    line-height: 1.55;
    color: rgba(245,240,232,0.5);
  }
  .service-next strong {
    color: ${LIME_CTA};
    font-weight: 600;
  }

  .how { background: ${LIGHT_TAN}; }
  .how-header {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 60px; align-items: end; margin-bottom: 60px;
  }
  .how-h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(30px, 3.5vw, 46px); font-weight: 700;
    color: ${DARK_GREEN}; line-height: 1.15;
  }
  .how-desc { font-size: 16px; line-height: 1.65; color: ${TEXT_MID}; }
  .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .step { background: white; border-radius: 14px; padding: 32px 24px; }
  .step-num {
    font-family: 'Playfair Display', serif; font-size: 36px; font-weight: 700;
    color: ${MOCHA}; opacity: 0.4; line-height: 1; margin-bottom: 20px;
  }
  .step-h3 { font-size: 16px; font-weight: 600; color: ${DARK_GREEN}; margin-bottom: 10px; }
  .step-p { font-size: 13px; line-height: 1.6; color: ${TEXT_MID}; }

  .audit { background: ${MOCHA}; padding: 100px 80px; }
  .audit-inner {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
  }
  .audit-h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(28px, 3vw, 42px); font-weight: 700;
    color: ${IVORY}; line-height: 1.2; margin-bottom: 16px;
  }
  .audit-p { font-size: 16px; line-height: 1.65; color: rgba(245,240,232,0.75); margin-bottom: 32px; }
  .audit-price-note { font-size: 14px; line-height: 1.6; color: rgba(245,240,232,0.65); margin-bottom: 32px; }
  .audit-card {
    background: rgba(245,240,232,0.1); border-radius: 16px; padding: 36px;
    border: 1px solid rgba(245,240,232,0.15);
  }
  .audit-card-title { font-size: 14px; font-weight: 600; color: ${IVORY}; margin-bottom: 20px; }
  .audit-detail { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 14px; }
  .audit-detail-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: ${LIME_CTA}; margin-top: 8px; flex-shrink: 0;
  }
  .audit-detail p { font-size: 14px; line-height: 1.55; color: rgba(245,240,232,0.8); }

  .cta-section { background: ${DARK_GREEN}; padding: 100px 80px; }
  .cta-inner {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
  }
  .cta-h2 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(32px, 4vw, 52px); font-weight: 700;
    color: ${IVORY}; line-height: 1.15; margin-bottom: 20px;
  }
  .cta-h2 em { font-style: normal; color: ${LIME_CTA}; }
  .cta-p { font-size: 16px; line-height: 1.65; color: rgba(245,240,232,0.7); margin-bottom: 36px; }
  .cta-card { background: ${IVORY}; border-radius: 20px; padding: 40px; }
  .cta-card-title {
    font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700;
    color: ${DARK_GREEN}; margin-bottom: 24px;
  }
  .cta-point { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 16px; }
  .cta-point-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: ${OLIVE}; margin-top: 8px; flex-shrink: 0;
  }
  .cta-point p { font-size: 14px; line-height: 1.55; color: ${TEXT_MID}; }
  .cta-point strong { color: ${TEXT_DARK}; }
  .cta-divider { border: none; border-top: 1px solid rgba(107,79,58,0.12); margin: 24px 0; }
  .cta-contact { font-size: 13px; color: ${TEXT_MID}; }
  .cta-contact a { color: ${MOCHA}; text-decoration: none; font-weight: 600; }
  .cta-contact a:hover { text-decoration: underline; }

  .footer {
    background: ${DARK_GREEN}; border-top: 1px solid rgba(245,240,232,0.08);
    padding: 60px 80px 32px;
  }
  .footer-inner { max-width: 1200px; margin: 0 auto; }
  .footer-top {
    display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr;
    gap: 60px; margin-bottom: 56px;
  }
  .footer-brand p { font-size: 13px; line-height: 1.65; color: rgba(245,240,232,0.55); margin-top: 14px; max-width: 240px; }
  .footer-brand small { display: block; font-size: 12px; color: rgba(245,240,232,0.35); margin-top: 10px; }
  .footer-col-label { font-size: 10px; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase; color: rgba(245,240,232,0.35); margin-bottom: 16px; }
  .footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .footer-links a { font-size: 14px; color: rgba(245,240,232,0.65); text-decoration: none; transition: color 0.2s; }
  .footer-links a:hover { color: ${IVORY}; }
  .footer-cta-text { font-size: 13px; color: rgba(245,240,232,0.55); line-height: 1.6; margin-bottom: 16px; }
  .footer-bottom {
    display: flex; justify-content: space-between; align-items: center;
    padding-top: 24px; border-top: 1px solid rgba(245,240,232,0.08);
  }
  .footer-copy { font-size: 12px; color: rgba(245,240,232,0.6); }
  .footer-legal { display: flex; gap: 20px; }
  .footer-legal a {
    font-size: 12px; color: rgba(245,240,232,0.6); text-decoration: none;
  }
  .footer-legal a:hover { color: ${IVORY}; }

  .faq { background: ${IVORY}; }
  .faq-inner { max-width: 760px; }
  .faq-item { border-bottom: 1px solid rgba(107,79,58,0.15); padding: 18px 0; }
  .faq-item summary {
    cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 16px;
    font-size: 16px; font-weight: 600; color: ${DARK_GREEN};
  }
  .faq-item summary::-webkit-details-marker { display: none; }
  .faq-item summary::after { content: '+'; color: ${MOCHA}; font-size: 20px; line-height: 1; }
  .faq-item[open] summary::after { content: '\\2212'; }
  .faq-item p { font-size: 15px; line-height: 1.65; color: ${TEXT_MID}; margin-top: 12px; }

  @media (max-width: 900px) {
    .nav { padding: 0 20px; }
    .nav-links { gap: 0; }
    .nav-links li:not(:last-child) { display: none; }
    .hero { padding: 80px 24px 60px; }
    .hero-inner { grid-template-columns: 1fr; gap: 40px; }
    .hero-card { padding: 28px 24px; }
    .section { padding: 64px 24px; }
    .who-header { grid-template-columns: 1fr; gap: 20px; }
    .industries { grid-template-columns: 1fr 1fr; }
    .services-grid { grid-template-columns: 1fr; }
    .how-header { grid-template-columns: 1fr; gap: 20px; }
    .steps { grid-template-columns: 1fr 1fr; }
    .foundations { padding: 64px 24px; }
    .foundations-inner { grid-template-columns: 1fr; gap: 40px; }
    .audit { padding: 64px 24px; }
    .audit-inner { grid-template-columns: 1fr; gap: 40px; }
    .cta-section { padding: 64px 24px; }
    .cta-inner { grid-template-columns: 1fr; gap: 40px; }
    .footer { padding: 48px 24px 24px; }
    .footer-top { grid-template-columns: 1fr 1fr; gap: 32px; }
  }
  @media (max-width: 540px) {
    .industries { grid-template-columns: 1fr; }
    .steps { grid-template-columns: 1fr; }
    .footer-top { grid-template-columns: 1fr; }
    .footer-brand { text-align: center; }
    .footer-brand a { justify-content: center; }
    .footer-brand small { text-align: center; }
  }
`;

const icons = {
  trades: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3 17L8 12M8 12L6 10L10 6L12 8M8 12L10 14L14 10L12 8M12 8L14.5 5.5C15.3 4.7 16.5 4.5 17 5C17.5 5.5 17.3 6.7 16.5 7.5L14 10" stroke="#6B4F3A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  wellness: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 17C10 17 3 13 3 8C3 5.8 4.8 4 7 4C8.2 4 9.3 4.6 10 5.5C10.7 4.6 11.8 4 13 4C15.2 4 17 5.8 17 8C17 13 10 17 10 17Z" stroke="#6B4F3A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  serviceBased: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="7" width="12" height="10" rx="1" stroke="#6B4F3A" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M7 7V5.5C7 4.7 7.7 4 8.5 4H11.5C12.3 4 13 4.7 13 5.5V7" stroke="#6B4F3A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M4 11H16" stroke="#6B4F3A" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
};

function LogoMark({ size = 34, bg = IVORY, fg = MOCHA }) {
  return (
    <div style={{ width: size, height: size, background: bg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <span style={{ fontFamily: "'Playfair Display', serif", fontSize: size * 0.58, fontWeight: 700, color: fg, lineHeight: 1, marginTop: 2 }}>g</span>
    </div>
  );
}

// FAQ content. The FAQ section also turns this into FAQPage structured data for search engines.
const FAQS = [
  ["What does it cost?", "Every build is scoped and priced on its own after we talk, so you only pay for what you need. You'll get the price in writing, in CAD, before anything starts. A 50% deposit is due when we start and the balance at handoff, by e-Transfer."],
  ["What happens after the discovery call?", "I come back to you with a written outline: what I heard, where I think we should go, and a draft of what the finished pieces will look like, so you have something real to look through. Take your time with it. For larger or more complex operations, a Systems Walkthrough may come first."],
  ["Can the scope change once we start?", "Sometimes. As I learn more about how your business runs, I may find something that changes the plan. If that happens, I'll tell you, and nothing gets added to the scope or the price unless you agree to it in writing first."],
  ["What if I already have some of this set up?", "Then I won't build it again. If something is already working, it comes out of the scope and the price drops to match."],
  ["Can I choose when the build happens?", "Yes. We'll pick dates that work around your schedule and your team, like before someone returns from leave or ahead of a busy season."],
  ["How much of my time does it take?", "Usually about two hours over the whole build: a short kickoff, then a session to review drafts and test everything together."],
  ["Do I need to buy new software?", "No. I build inside the tools you already use. If something new would help, I'll tell you, and you decide."],
  ["Do you need access to my client information?", "No. I work from a test client and temporary access, and sensitive client details stay in your system. I sign a confidentiality agreement before we start."],
  ["Will my team know how to use it?", "Yes. Handoff includes a walkthrough for you and your team, recorded for anyone who can't be there, plus a written guide so everyone follows the same steps."],
  ["Does anything go live without my approval?", "No. You review and approve everything first."],
  ["What happens after the build?", "You own all of it. You get 14 days of email support, and if anything doesn't work as described, I fix it at no cost."],
];

export default function GroundworkHome() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const industries = [
    {
      icon: icons.trades,
      label: "Trades",
      h3: "Jobs get done, but only because the right person shows up.",
      p: "Electrical, plumbing, HVAC, roofing, construction. We build the playbooks your crew can actually follow, even on the days you're not on site."
    },
    {
      icon: icons.wellness,
      label: "Wellness & Health Services",
      h3: "The practice runs on the practitioner. Growth means either burning out or turning clients away.",
      p: "Therapists, doulas, lactation consultants, clinics, studios. We help you build a business that outlasts any single provider's calendar."
    },
    {
      icon: icons.serviceBased,
      label: "Service-Based & Client-Facing Businesses",
      h3: "The work is great, but the business behind it hasn't caught up yet.",
      p: "Property management, hospitality, professional services, and other founder-led operations where the schedule, the client, or the handoff runs through one person's head."
    },
  ];

  return (
    <>
      <style>{styles}</style>


      <nav className="nav" style={{ boxShadow: scrolled ? "0 1px 20px rgba(0,0,0,0.25)" : "none" }}>
        <a href="/" className="nav-logo">
          <LogoMark />
          <span className="nav-wordmark">Groundwork Consult</span>
        </a>
        <ul className="nav-links">
          <li><a href="#services">Services</a></li>
          <li><a href="#how-it-works">How It Works</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#contact" className="nav-cta">Get in Touch</a></li>
        </ul>
      </nav>

      <section id="top" className="hero">
        <div className="hero-inner">
          <div>
            <p className="hero-eyebrow">Operations Consulting</p>
            <h1 className="hero-h1">
              Stop relying <br />
              on <em>memory.</em><br />
              Start running<br />
              on systems.
            </h1>
            <p className="hero-sub">
              We work with founder-led businesses when the way they operate isn't keeping up with what they're trying to build. That shows up most often in trades, wellness and health services, and other client-facing operations - anywhere that the schedule, administration and operations run through one person's head. We come in, build the foundation from the ground up, and hand it back.<br />
              Fixed scope: We're not taking over, we're preparing you to keep moving forward.
            </p>
            <div className="hero-actions">
              <a href="/self-assessment" className="btn-primary">Take the Free Self-Assessment &rarr;</a>
              <a href="/book" className="btn-secondary">Book a Discovery Call</a>
              <a href="mailto:jennifer@groundworkconsult.ca" className="btn-secondary">Send an Email</a>
            </div>
          </div>
          <div className="hero-card">
            <p className="hero-card-label">What you get</p>
            <div className="hero-card-item">
              <div className="hero-card-dot" />
              <div className="hero-card-text">
                <strong>A defined scope, a clear price</strong>
                <span>You know exactly what you are getting before we start. No surprises mid-engagement.</span>
              </div>
            </div>
            <div className="hero-card-item">
              <div className="hero-card-dot" />
              <div className="hero-card-text">
                <strong>Deliverables you can actually use</strong>
                <span>SOPs, process maps, and automations built for how the work really gets done.</span>
              </div>
            </div>
            <div className="hero-card-item">
              <div className="hero-card-dot" />
              <div className="hero-card-text">
                <strong>Remote-first</strong>
                <span>Based in Ontario. On-site when it matters. Serving Canada and the US.</span>
              </div>
            </div>
            <div className="hero-card-item">
              <div className="hero-card-dot" />
              <div className="hero-card-text">
                <strong>You own everything</strong>
                <span>No lock-in. No ongoing fees. We build it, hand it over, and it is yours.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="track-record" className="section who">
        <div className="section-inner">
          <div className="who-header" style={{ marginBottom: 0 }}>
            <div>
              <p className="eyebrow">Who's Behind This</p>
<h2 className="who-h2">I've run operations and built the systems that make things work. Now, I build them for my clients.</h2>            </div>
            <div>
              <p className="who-desc">
                I spent nearly a decade in leadership roles at the University of Toronto, most recently as Assistant Dean, Administration & Operations at St. Michael's College, federated with U of T. I managed an operating budget, built systems and automated workflows from scratch, and ran a team where a documentation gap didn't announce itself. It just sat there until something broke, sometimes days or weeks later, and nobody knew why. That's what I look for now, no matter the size of the business in front of me.
              </p>
              <p className="who-desc" style={{ marginTop: 16 }}>
                I've often been told in my past roles that I'm diplomatic - direct without being harsh. Now, with my own clients, that's how I continue to operate. I care that you and your business are doing well, and I show that by building things that actually work.
              </p>
              <p className="who-desc" style={{ marginTop: 16 }}>
                I find issues fast, but I recognize that the fastest read isn't always the right one. I'll tell you what I see and want you to push back if it's off. The goal is finding what works for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="foundations" className="foundations">
        <div className="foundations-inner">
          <div>
            <p className="eyebrow eyebrow-light">Just You, or You Plus a Few</p>
            <h2 className="foundations-h2">You didn't start your business to become its accountant, office manager, and IT department. But out of necessity, you're wearing all the hats.</h2>
            <p className="foundations-p">
              Most people go into business because they're excellent at the work they do, not because they want to run the back end of a company. If it's just you, or you and a couple of contractors, the SOPs and role clarity that bigger teams need don't apply the same way. Your needs will likely be different: your processes mapped out, the gaps you can't see because you're too close to them found and fixed, and the administrative work that's eating away your time actually handled. Same foundation, built for the size you're at right now.
            </p>
            <p className="foundations-cta-note">
              Not sure if this is you, or if you need one of the Builds instead? That's what the discovery call is for.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="/book" className="btn-primary">Book a Discovery Call &rarr;</a>
              <a href="mailto:jennifer@groundworkconsult.ca" className="btn-secondary">Send an Email</a>
            </div>
          </div>
          <div className="foundations-card">
            <p className="foundations-card-title">What the Foundations Build covers</p>
            {[
              "Your client experience, start to finish, mapped and cleaned up",
              "The blind spots in your pricing, process, and client handling, the stuff you can't see because you're too close to it, found and fixed",
              "Whatever's eating the most non-billable time, organized and built into a repeatable system",
              "A foundation that's ready if you choose to bring on help or a team later"
            ].map(item => (
              <div key={item} className="foundations-detail">
                <div className="foundations-detail-dot" />
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="who-we-help" className="section who">
        <div className="section-inner">
          <div className="who-header">
            <div>
              <p className="eyebrow">Who We Help</p>
              <h2 className="who-h2">Owning a business should mean having options. When it only works because you're in the room, you haven't built freedom yet - you've built yourself a job.</h2>
            </div>
            <div>
              <p className="who-desc">
                Maybe some of your processes are written down. Maybe you've got a system that mostly works, or a contractor who can handle things without you walking them through it every time. That's real progress. At the same time, it still doesn't mean the business can run without you. Sometimes the process exists but you're the only one who actually follows it. Sometimes the fix isn't more structure, it's getting what's in your head out of it, so it's not resting entirely on your memory. The real question isn't whether you've done some of the groundwork to set yourself up for success. It's whether your business keeps operating when you step away, or if your time off means returning to an overfilled inbox and a week of catch-up.
              </p>
            </div>
          </div>
          <div className="industries">
            {industries.map((ind) => (
              <div key={ind.label} className="industry-card">
                <div className="industry-icon">{ind.icon}</div>
                <p className="industry-label">{ind.label}</p>
                <h3 className="industry-h3">{ind.h3}</h3>
                <p className="industry-p">{ind.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="section services">
        <div className="section-inner">
          <div className="services-header">
            <p className="eyebrow eyebrow-light">The Builds</p>
            <h2 className="services-h2">Four ways to fix <em>what's not working.</em></h2>
            <p className="services-desc">
              Every build is scoped and priced on its own. No bundles, no add-ons you didn't ask for. You choose what your business needs right now, and that's what we build.
            </p>
            <p className="services-desc" style={{ marginTop: 16 }}>
              Running solo, or with a contractor or two? Foundations Build (above) is likely the better starting point. These four are built for businesses with a team to hand things off to.
            </p>
          </div>
          <div className="services-grid">
            {[
              {
                num: "01",
                h3: "SOP & Handoff Build",
                p: "The processes that only work because you're the one doing them, and the gaps in them you can't see from the inside. We find what's missing, not just what's already there, and document the core processes you tell us matter most.",
                bullets: ["SOPs for the processes you define", "Written for the person doing the job", "Clear enough to hand off tomorrow", "Team training and updates may be scoped separately"],
                next: "Once the gaps are found and the process is documented, the next question is usually who owns it. That's the Job Description & Role Clarity Build."
              },
              {
                num: "02",
                h3: "Job Description & Role Clarity Build",
                p: "When two people think they own the same task (or nobody thinks they own it), that's a role clarity problem, not a people problem. We write clear job descriptions for the roles you need defined.",
                bullets: ["Written JDs for defined roles", "Clear ownership, no overlap", "Built from how the role actually works", "Hiring and onboarding may be scoped separately"],
                next: "Once roles are clear, the next gap that usually shows up is the client-facing side. That's the Client Journey Build."
              },
              {
                num: "03",
                h3: "Client Journey & Onboarding Build",
                p: "From first contact to first invoice, we map what actually happens and build the onboarding around it, using the tools you already have.",
                bullets: ["Full client journey mapped", "Onboarding built in your existing tools", "Consistent experience, every client", "New software purchases may be scoped separately"],
                next: "Once the journey is mapped, the repetitive parts of it are usually worth automating. That's the Backend & Automation Setup."
              },
              {
                num: "04",
                h3: "Backend & Automation Setup",
                p: "The tools you're already paying for, actually talking to each other. We connect and automate what you have so your team stops doing by hand what software should be doing for them.",
                bullets: ["Connects and automates existing tools", "Built around your current stack", "Fewer manual handoffs, fewer dropped balls", "Full migrations and new integrations may be scoped separately"],
                next: "Automations only hold if the process behind them is documented. If that's not in place, we'll flag it and see what could help your team.",
                scopeNote: "If something's outside the scope of what we're building together, we'll tell you. If we know someone who's good for it, we'll point you their way."
              }
            ].map((svc) => (
              <div key={svc.h3} className="service-card">
                <div className="service-num">{svc.num}</div>
                <h3 className="service-h3">{svc.h3}</h3>
                <p className="service-p">{svc.p}</p>
                <ul className="service-list">
                  {svc.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
                <p className="service-next">{svc.next}</p>
                {svc.scopeNote && <p className="service-next" style={{ marginTop: 10 }}>{svc.scopeNote}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section how">
        <div className="section-inner">
          <div className="how-header">
            <div>
              <p className="eyebrow">How It Works</p>
              <h2 className="how-h2">Fixed scope. Clear deliverables. No surprises.</h2>
            </div>
            <p className="how-desc">
              Every engagement has a defined start and a defined end, but what we build stays. You know what it costs before we begin, and when we are done, your team can run it without us.
            </p>
          </div>
          <div className="steps">
            {[
              { num: "01", h3: "Self-Assessment", p: "Start with our free self-assessment. Takes about 15 minutes and gives you an instant scorecard of where things stand." },
              { num: "02", h3: "Discovery Call", p: "Free, about 30 to 45 minutes. We talk through your results, ask about your business, and tell you honestly if we're the right fit." },
              { num: "03", h3: "Your Outline", p: "After our call, I'll come back to you with what I heard and where I think we should go, along with a draft of what the finished pieces could look like. If your operation is bigger or more complex, we'll start with a Systems Walkthrough so I'm not guessing." },
              { num: "04", h3: "The Build", p: "If there's a fix worth making, you pick the build that matches. Scoped and priced on its own, with a clear start and a clear end. You own it when we're done." }
            ].map((step) => (
              <div key={step.num} className="step">
                <div className="step-num">{step.num}</div>
                <h3 className="step-h3">{step.h3}</h3>
                <p className="step-p">{step.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="audit" className="audit">
        <div className="audit-inner">
          <div>
            <p className="eyebrow eyebrow-light">The Systems Walkthrough</p>
            <h2 className="audit-h2">You already know something's not working. We'll help you name exactly what, and what to do about it.</h2>
            <p className="audit-price-note">
  For larger or more complex operations, where one conversation can't cover everything, the Systems Walkthrough comes before the outline. It's one to a few sessions where we go through what's actually happening together, and I won't hand you a recommendation until I'm clear on what's going on. You'll leave with an honest read on what's working, what's not, and a short written list of what I'd build if you asked me to.
</p>
<p className="audit-price-note">
  The walkthrough is paid, and the fee comes off any build you book afterward, so you're only paying for the work you actually need. If you're running solo or with a small team, you likely won't need one, and we'll go straight from our call to your outline.
</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="/book" className="btn-primary">Book a Discovery Call &rarr;</a>
              <a href="mailto:jennifer@groundworkconsult.ca" className="btn-secondary">Send an Email</a>
            </div>
          </div>
          <div className="audit-card">
            <p className="audit-card-title">What we look at</p>
            {["Systems & Tools", "Data & Documentation", "Roles & Ownership", "Communication & Handoffs", "Client & Customer Experience", "Capacity & Workload", "Owner Dependency"].map(area => (
              <div key={area} className="audit-detail">
                <div className="audit-detail-dot" />
                <p>{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="section faq">
        <div className="section-inner faq-inner">
          <p className="eyebrow">FAQ</p>
          <h2 className="how-h2" style={{ marginBottom: 32 }}>Questions worth asking.</h2>
          {FAQS.map(([q, a]) => (
            <details key={q} className="faq-item">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          }) }} />
        </div>
      </section>

      <section id="contact" className="cta-section">
        <div className="cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">Get Started</p>
            <h2 className="cta-h2">Ready to build<br />the <em>foundation?</em></h2>
            <p className="cta-p">
              Start with the free self-assessment to see where things stand. From there, a discovery call helps us figure out what you actually need, and I'll follow up with a written outline. If you prefer to reach out through email, follow the link below.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href="/self-assessment" className="btn-primary">Take the Free Self-Assessment &rarr;</a>
              <a href="/book" className="btn-secondary">Book a Discovery Call</a>
              <a href="mailto:jennifer@groundworkconsult.ca" className="btn-secondary">Send an Email</a>
            </div>
          </div>
          <div className="cta-card">
            <h3 className="cta-card-title">Here is what a discovery call actually is.</h3>
            {[
              ["About 30 to 45 minutes.", "We'll talk through your self-assessment results and how your business actually runs."],
              ["No pitch.", "We will tell you honestly if we are the right fit. If we're not, we will tell you that too."],
              ["If there's a fit,", "I'll send you a written outline with what I heard, where I think we should go and a draft of the finished pieces, so you have something real to look through before you decide. Larger operations may start with a Systems Walkthrough."],
              ["Every build is scoped and priced on its own,", "with a defined start and end. If I learn something along the way that changes the plan, I'll tell you, and nothing changes without your okay in writing."],
              ["Ongoing support is never the default.", "If it makes sense after the build, we'll talk about what that looks like. A check-in is available too: short, fixed term, no obligation to renew."]
            ].map(([bold, rest]) => (
              <div key={bold} className="cta-point">
                <div className="cta-point-dot" />
                <p><strong>{bold}</strong> {rest}</p>
              </div>
            ))}
            <hr className="cta-divider" />
            <p className="cta-contact" style={{ marginBottom: 6, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "#999" }}>Based in Canada</p>
            <p className="cta-contact">Serving clients across Canada and the US. Remote-first. On-site when it matters.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
                <LogoMark />
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 600, color: IVORY }}>Groundwork Consult</span>
              </a>
              <p>Operational systems for founder-led businesses that have outgrown how they started.</p>
              <small>Based in Canada &middot; groundworkconsult.ca</small>
            </div>
            <div>
              <p className="footer-col-label">What We Build</p>
              <ul className="footer-links">
                <li><a href="#foundations">Foundations Build</a></li>
                <li><a href="#services">SOP & Handoff</a></li>
                <li><a href="#services">Role Clarity</a></li>
                <li><a href="#services">Client Journey</a></li>
                <li><a href="#services">Backend & Automation</a></li>
              </ul>
            </div>
            <div>
              <p className="footer-col-label">Company</p>
              <ul className="footer-links">
                <li><a href="#contact">Contact</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="/tools">Tools</a></li>
              </ul>
            </div>
            <div>
              <p className="footer-col-label">Ready to Start?</p>
              <p className="footer-cta-text">Take the free self-assessment, or book a short discovery call to see if we are the right fit.</p>
              <a href="/self-assessment" className="btn-primary" style={{ fontSize: 13, padding: "10px 20px" }}>Take the Self-Assessment</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="footer-copy">&copy; 2026 Groundwork Consult. All rights reserved.</p>
            <div className="footer-legal">
              <a href="/privacy">Privacy</a>
              <a href="/terms">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}