import { useEffect } from "react";

// 海外の医療系 SaaS・医療機器ソフト企業向けの英語の入口ページ（/en/3m2g/）。
// 数字・価格・提供範囲は日本語の /3m2g/（src/pages/ThreeM2GPage.tsx）と同じ正本から写す。
//   数字: bht-ops docs/3m2g-volume-framing.md・docs/3m2g-lp-claims-evidence.md
//   価格: bht-ops docs/pricing-2026-10.md（税別・円建て。外貨換算は載せない）
// 日本語ページの数字・価格を変えたら、このページも同時に直す。
// 書き方の決まり:
//   - compliant / certified / guarantee にあたる語は使わない（mapping / support / readiness で書く）
//   - クラウド事業者名・構成の具体名は出さない（"our standard cloud configuration"）
//   - 日本語ページに無い約束（保存期間・SLA・英語の納品物など）を足さない
const FORM_URL = "https://docs.google.com/forms/d/1qQRrWDUPCOeXklfna912YEs1b2DqPHap3zZ0lpoyjZI/viewform";
// サンプル資料（日本語・架空の事業者で生成した成果物の抜粋）
const SAMPLE_PDF = "../../docs/3m2g-sample.pdf";

// 用語の英訳の出所:
//   経産省・総務省GL: 総務省の英語報道資料（2020-08-21）の表記
//     "Safety Management Guidelines for Providers of Information Systems and Services Handling Medical Information"
//   厚労省GL: 厚労省の英語の概要資料（第6.0版）の表題 "Guidelines on Safety Management of Healthcare Information Systems"
//   MDS/SDS・対応状況表: 公式の英訳が見当たらないため一般的な訳にし、日本語名を併記する
const asks = [
  {
    term: "The “3 ministries, 2 guidelines”",
    ja: "3省2ガイドライン",
    body: "Two government guidelines issued by three ministries. The Ministry of Health, Labour and Welfare (MHLW) addresses medical institutions; the Ministry of Economy, Trade and Industry (METI) and the Ministry of Internal Affairs and Communications (MIC) address the vendors that serve them. The first asks institutions to choose vendors that follow the second.",
  },
  {
    term: "A security disclosure statement (MDS / SDS)",
    ja: "医療情報セキュリティ開示書",
    body: "A questionnaire the vendor fills in and hands to the institution: MDS for manufacturers of installed products, SDS for service providers. The MHLW guideline lists 99 confirmation items (MDS 41 + SDS 58). In sales, the form you usually receive is the industry template, JAHIS SDS Ver. 5.0, with 197 questions.",
  },
  {
    term: "An item-by-item response sheet",
    ja: "対応状況表",
    body: "Your position on each of the 416 control items in Appendix 2 of the METI/MIC guideline: applied, out of scope by design (with the reason), or planned. It is the working paper behind the disclosure statement.",
  },
];

// ISO 27001・SOC 2・HIPAA を済ませた企業が、日本向けに追加で用意するもの。
// 出所: 厚労省GL第7.0版 Q&A 企画管理編 Q19（認証は組織・適用範囲の評価）、保守委託機関編【別紙】・9章④、
//       経産省・総務省GL第2.0版 本文（国内法の適用・設置場所・国外法の適用可能性）、同 別紙2（416項目）
const deltas = [
  {
    title: "Proof per service, not per organization",
    have: "A certificate or attestation report covering your organization and a defined scope.",
    add: "Answers for the specific service the institution will use. MHLW’s Q&A notes that a certification evaluates an organization and its scope, and does not directly show the safety of the service in use.",
  },
  {
    title: "A Japan-specific item list",
    have: "Controls mapped to ISO 27001 Annex A, the SOC 2 criteria, or the HIPAA Security Rule.",
    add: "A position on each of the 416 control items in the METI/MIC guideline, cross-referenced to the MHLW guideline clauses. Your existing controls are the evidence; the mapping is the new work.",
  },
  {
    title: "The institution’s own questionnaire",
    have: "Security questionnaires answered in your own format, in English.",
    add: "The MDS/SDS form, in Japanese. For institutions that outsource system maintenance to their vendors, the MHLW guideline says to select vendors whose listed items are all “Yes” or “Not applicable”, so a single “No” creates extra risk assessment work for your customer.",
  },
  {
    title: "Where the data sits, and under whose law",
    have: "Data residency options and a list of subprocessors.",
    add: "A clear statement of where medical information is stored (region, country), that it is subject to Japanese law, and whether foreign law may apply to you as the provider. The METI/MIC guideline lists these among the minimum items for vendor selection.",
  },
  {
    title: "Two-factor authentication on a Japanese timeline",
    have: "MFA available as an option, or enforced for administrators.",
    add: "Two-factor authentication for logins to medical information systems, with April 1, 2027 as the reference date. Institutions that cannot meet it are told to choose a vendor that can at their next system renewal.",
  },
  {
    title: "Documents the institution keeps on file",
    have: "Internal policies and procedures, in English.",
    add: "Japanese rules, procedures and service documents that back each answer: operation management rules, a division-of-responsibility statement, continuity procedures, and an SLA that states who is responsible for security updates.",
  },
];

// 416 と 99 の見出し（日本語ページの volumeHeadline と同じ枠組み）
const headline = [
  { number: "416", label: "Control items", desc: "METI/MIC guideline, Appendix 2. The unit a vendor works through." },
  { number: "99", label: "Confirmation items", desc: "MHLW guideline Ver. 7.0, part for institutions that outsource maintenance: MDS 41 + SDS 58. Used to select a vendor." },
  { number: "94 / 99", label: "Answers that meet the selection criterion (our standard configuration)", desc: "No “No” answers. 15 of the 94 depend on filling figures into your rules or on agreement with the institution; the remaining 5 are decided by product functions and assessed case by case." },
];

// 416項目の行き先（日本語ページの funnel と同じ数字: 167 / 196 / 約50）
const funnel = [
  {
    count: "167",
    share: 40,
    title: "Out of scope by design",
    body: "Items that no longer apply once the architecture is chosen. Example: with no self-owned servers, 80 items fall away, physical safeguards among them. We document the reason for each exclusion.",
    bar: "bg-slate-300 text-slate-700",
    dot: "bg-slate-300",
  },
  {
    count: "196",
    share: 47,
    title: "Standard answer applies",
    body: "A response policy and configuration examples are already prepared. We confirm the fit with your setup and apply them.",
    bar: "bg-primary-200 text-primary-900",
    dot: "bg-primary-200",
  },
  {
    count: "~50",
    share: 13,
    title: "Decided for your product",
    body: "Items whose answer depends on your product’s functions and operations. We work these through with you.",
    bar: "bg-accent-500 text-white",
    dot: "bg-accent-500",
  },
];

const assets = [
  {
    number: "416",
    label: "Standard answer database",
    body: "A judgement and a response policy for every one of the 416 control items, checked item by item against Appendix 2 of the METI/MIC guideline. 343 of the items carry references to MHLW guideline clauses, 371 references in total.",
  },
  {
    number: "99 / 197",
    label: "Disclosure statement drafts",
    body: "Draft answers for the 99 MHLW confirmation items or the 197-question JAHIS SDS Ver. 5.0 form, with a note on what each conditional “Yes” requires and a list of gaps.",
  },
  {
    number: "70",
    label: "Rules, procedures and design documents",
    body: "35 rules, plans, service documents and procedures, plus 35 detailed design files written down to configuration values. Each rule traces a guideline requirement to the clause that answers it.",
  },
  {
    number: "Code",
    label: "An implementation tied to the documents",
    body: "An administration base with authentication, user management and audit logs (9 screens, 25 API routes, infrastructure as code), and a generator that produces the document pack from the same settings as the implementation.",
  },
];

// 料金（税別・円建て）。日本語ページの pricingTiers と同じ内容。数値を変えるときは正本（bht-ops docs/pricing-2026-10.md）を先に更新する。
const pricingTiers = [
  {
    id: "S1",
    name: "SDS Answer Pack",
    price: "¥400,000",
    lead: "5 business days (express: 3)",
    scope: "Standard answer database (416 items) + MDS/SDS mapping",
    summary: "For an SDS or MDS request you have already received: draft answers for your configuration and a gap list. The shortest route to a submittable draft.",
    includes: [
      "One 60-minute interview",
      "Draft answers for the 99 MHLW confirmation items or JAHIS SDS Ver. 5.0 (197 questions)",
      "Notes on what each “Yes” requires, including how to write a roadmap answer, and a gap list",
      "Express delivery in 3 business days: + ¥200,000",
    ],
    highlight: false,
  },
  {
    id: "S2",
    name: "Document Pack",
    price: "¥800,000",
    lead: "2–3 weeks",
    scope: "S1 + 35 rules, plans, service documents and procedures",
    summary: "The draft answers plus the rules and procedures behind them, adjusted to your service. Each “Yes” in the SDS gains a clause to point to.",
    includes: [
      "Everything in S1",
      "35 documents filled in for your service: operation management rules, access management rules, user authentication rules, DR plan, SLA and others",
      "A review sheet for the items that need a case-by-case decision",
    ],
    highlight: false,
  },
  {
    id: "S3",
    name: "Design & Document Full Package",
    price: "¥1,800,000",
    lead: "4–6 weeks",
    scope: "S2 + 35 detailed design files + architecture proposal",
    summary: "The full set including an architecture proposal. We settle which items are out of scope by design and link the design documents and rules to each other.",
    includes: [
      "Everything in S2",
      "A design proposal based on our standard cloud configuration and a review of the roughly 50 case-by-case items",
      "Detailed design documents for access control, log auditing, monitoring, network and storage, adapted to your service",
    ],
    highlight: true,
  },
  {
    id: "S4",
    name: "Implementation Kit Source License",
    price: "¥1,500,000",
    lead: "Same day after contract",
    scope: "Administration base (9 screens, 25 API routes, infrastructure as code) + document pack generator",
    summary: "The implementation that the documents describe: authentication, user management and audit logs, plus per-project document pack generation, delivered as source.",
    includes: [
      "Full source, one-time purchase (modification allowed, no redistribution, one license per operator)",
      "Initial deployment support (2 hours)",
      "¥3,000,000 when contracted together with S3",
    ],
    highlight: false,
  },
];

const pricingNotes = [
  "Prices cover the assets and their adjustment to your service. If you ask us to design or build, we quote two lines: the asset price and the development work specific to your product.",
  "Annual update (S2 and above): ¥200,000 per year. The two guidelines are revised on separate cycles; in the most recent revision, clause references changed for more than 300 of the 416 items. Includes re-judgement after a revision, replacement documents and dependency updates.",
  "Product-specific functions such as record finalization, and extensions for closed networks or PKI signatures, are quoted individually from a difference table.",
  "All prices are in Japanese yen, exclude tax, and are standard prices as of November 2026. They assume our standard cloud configuration; for other clouds or an existing setup we present the applicable scope and price after an interview.",
  "This package is not a statement that a service conforms to the guidelines.",
];

const steps = [
  { step: "1", title: "Interview", duration: "2–3 days", body: "We confirm the product, data flows and delivery model, and identify where you differ from the standard answers." },
  { step: "2", title: "Architecture proposal and gap review", duration: "1–2 weeks", body: "Together with a design proposal, we review only the items that need a case-by-case decision (around 50)." },
  { step: "3", title: "Delivery of the document set", duration: "1–2 weeks", body: "Review sheet, operational documents and detailed design documents, adjusted to your service, through to the disclosure statement for institutions." },
];

const faqs = [
  {
    q: "We already hold ISO 27001 and a SOC 2 report. How much is left?",
    a: "Your existing policies and controls are the evidence behind most answers. What remains is the Japan-specific layer: a position on the 416 items, the MDS/SDS answers in Japanese, and the handful of topics those frameworks do not ask in the same way, such as jurisdiction over stored data and the two-factor authentication timeline. In the first consultation we show which of these apply to your product.",
  },
  {
    q: "Can you confirm that our service meets the guidelines?",
    a: "No. Whether a service meets them also depends on your contract with each institution and on how you operate. What the package does is put you in a position to answer each confirmation item with evidence.",
  },
  {
    q: "What language are the deliverables in?",
    a: "Japanese. Disclosure statements, rules and procedures are reviewed by Japanese institutions and distributors, so they are prepared in the language they will be read in. You can contact us and hold the first consultation in English.",
  },
  {
    q: "Does it work with our existing cloud and architecture?",
    a: "Yes. The standard answers and design documents are written for our standard cloud configuration, and the major cloud platforms offer equivalent services, so most measures carry over. After hearing your setup we present what carries over and the cost.",
  },
  {
    q: "Can it be applied to a product that is already live?",
    a: "Yes. We hear your current architecture and operations and lay out the differences from the standard answers. Taking items out of scope by design can involve architectural changes.",
  },
  {
    q: "Does it apply to software as a medical device (SaMD)?",
    a: "Yes. The guidelines apply whenever medical information is handled, whether or not the software is a medical device. Device classification and regulatory submissions are outside this package and can be discussed separately.",
  },
  {
    q: "What happens when the guidelines are revised?",
    a: "The annual update (S2 and above, ¥200,000 per year) provides re-judgement and replacement documents after a revision, as a guide within 30 days of its publication.",
  },
];

// GA4: 日本語ページと同じイベント名。page で英語ページを区別する。gtag は en/3m2g/index.html で定義。
function sendEvent(name: string, params?: Record<string, unknown>) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", name, { page: "3m2g-en", ...params });
}
const VIEW_EVENTS: Record<string, string> = { delta: "view_delta", pricing: "view_pricing", contact: "view_contact" };
function useViewEvents(ids: Record<string, string>) {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const seen = new Set<string>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const id = (e.target as HTMLElement).id;
        if (e.isIntersecting && !seen.has(id)) {
          seen.add(id);
          sendEvent(ids[id]);
        }
      }
    }, { threshold: 0.2 });
    Object.keys(ids).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
}

function ConsultButton({ position, large }: { position: string; large?: boolean }) {
  return (
    <a
      href={FORM_URL}
      onClick={() => sendEvent("consult_form_open", { position })}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex justify-center items-center bg-accent-500 text-white font-semibold rounded-lg hover:bg-accent-600 transition-colors ${
        large ? "px-8 py-4 text-lg shadow-lg shadow-accent-500/25" : "px-6 py-3"
      }`}
    >
      Book a free consultation
    </a>
  );
}

export default function ThreeM2GEnPage() {
  useViewEvents(VIEW_EVENTS);
  return (
    <div lang="en">
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
          <a href="../../" className="text-lg sm:text-xl font-bold text-primary-700">HealthLegal</a>
          <nav aria-label="On this page" className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#asks" className="hover:text-primary-700">What you are asked for</a>
            <a href="#delta" className="hover:text-primary-700">What Japan adds</a>
            <a href="#assets" className="hover:text-primary-700">What you get</a>
            <a href="#pricing" className="hover:text-primary-700">Pricing</a>
            <a href="#faq" className="hover:text-primary-700">FAQ</a>
          </nav>
          <div className="flex items-center gap-3 sm:gap-4">
            <a href="../../3m2g/" lang="ja" hrefLang="ja" className="text-sm font-semibold text-slate-600 hover:text-primary-700 whitespace-nowrap">日本語</a>
            <a href="#contact" className="px-3 sm:px-5 py-2 bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 transition-colors whitespace-nowrap">
              <span className="sm:hidden">Contact</span>
              <span className="hidden sm:inline">Free consultation</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="py-20 sm:py-24 px-6 bg-gradient-to-b from-primary-50 to-white">
          <div className="max-w-4xl mx-auto text-center">
            <p className="inline-flex items-center px-5 py-2.5 bg-primary-100 border border-primary-200 text-primary-800 rounded-full text-sm sm:text-base font-bold mb-8">
              Japan market entry for healthcare SaaS and medical software
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 leading-tight mb-6">
              You have covered ISO 27001, SOC 2 and HIPAA.
              <br />
              Japanese hospitals will ask for more.
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              To sell a service that handles medical information in Japan, you answer two government guidelines:
              416 control items and a 99-item security disclosure, in Japanese.
              We map what you already have to those items and prepare the documents hospitals and distributors ask for.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 bg-accent-500 text-white text-lg font-semibold rounded-lg hover:bg-accent-600 transition-colors shadow-lg shadow-accent-500/25"
              >
                Book a free consultation
              </a>
              <a
                href="#delta"
                className="inline-flex items-center px-6 py-4 border border-primary-300 bg-white text-primary-700 text-base font-semibold rounded-lg hover:bg-primary-50 transition-colors"
              >
                See what Japan adds
              </a>
            </div>
          </div>
        </section>

        {/* 病院・販売代理店から求められる3つ */}
        <section id="asks" className="scroll-mt-20 py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-4">
              What hospitals and distributors will ask you for
            </h2>
            <p className="text-slate-600 text-center leading-relaxed max-w-3xl mx-auto mb-12">
              The request usually arrives during procurement, from the institution or from your Japanese distributor.
              It comes as three things.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {asks.map((a, i) => (
                <div key={a.term} className="bg-slate-50 rounded-xl p-7 border border-slate-200">
                  <p className="text-primary-600 font-bold text-sm mb-2">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug mb-1">{a.term}</h3>
                  <p lang="ja" className="text-sm text-slate-500 mb-3">{a.ja}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-xl border border-slate-200 p-6 text-sm text-slate-600 leading-relaxed">
              <p className="font-semibold text-slate-900 mb-2">The two guidelines, by name</p>
              <ul className="space-y-2">
                <li>
                  <span className="font-semibold text-slate-800">MHLW:</span> Guidelines on Safety Management of Healthcare Information Systems, Ver. 7.0 (June 2026){" "}
                  <span lang="ja" className="text-slate-500">医療情報システムの安全管理に関するガイドライン 第7.0版</span>
                </li>
                <li>
                  <span className="font-semibold text-slate-800">METI / MIC:</span> Safety Management Guidelines for Providers of Information Systems and Services Handling Medical Information, Ver. 2.0 (March 2025){" "}
                  <span lang="ja" className="text-slate-500">医療情報を取り扱う情報システム・サービスの提供事業者における安全管理ガイドライン 第2.0版</span>
                </li>
              </ul>
              <p className="mt-3 text-xs text-slate-500">
                Both are published in Japanese. The disclosure statement and the response sheet have no official English names; the translations on this page are ours.
              </p>
            </div>
          </div>
        </section>

        {/* 差分: 既にあるもの → 日本向けに足すもの */}
        <section id="delta" className="scroll-mt-20 py-20 px-6 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <p className="text-center text-sm font-bold tracking-wider text-primary-700 mb-3">THE DELTA</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-4">
              What Japan adds to ISO 27001, SOC 2 and HIPAA
            </h2>
            <p className="text-slate-600 text-center leading-relaxed max-w-3xl mx-auto mb-10">
              The security work you have done carries over as evidence.
              What is new is the unit of proof, the item list, the language, and a few topics those frameworks do not ask in the same way.
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="hidden md:grid grid-cols-[14rem_1fr_1.4fr] bg-slate-100 text-sm font-bold text-slate-700">
                <p className="px-5 py-3" />
                <p className="px-5 py-3">What you already have</p>
                <p className="px-5 py-3 text-primary-800">What you add for Japan</p>
              </div>
              {deltas.map((d) => (
                <div key={d.title} className="grid grid-cols-1 md:grid-cols-[14rem_1fr_1.4fr] border-t border-slate-200 first:border-t-0 md:first:border-t">
                  <p className="px-5 pt-5 md:py-5 font-bold text-slate-900 leading-snug">{d.title}</p>
                  <p className="px-5 py-2 md:py-5 text-sm text-slate-600 leading-relaxed">
                    <span className="md:hidden text-xs font-bold text-slate-500 block mb-0.5">What you already have</span>
                    {d.have}
                  </p>
                  <p className="px-5 pb-5 pt-2 md:py-5 bg-primary-50/60 text-sm text-slate-900 leading-relaxed">
                    <span className="md:hidden text-xs font-bold text-primary-700 block mb-0.5">What you add for Japan</span>
                    {d.add}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-slate-500 leading-relaxed">
              Sources: MHLW guideline Ver. 7.0 (part for institutions that outsource maintenance, with its annex of MDS/SDS confirmation items) and its Q&amp;A; METI/MIC guideline Ver. 2.0, main text and Appendix 2.
            </p>
          </div>
        </section>

        {/* 416 と 99 */}
        <section id="numbers" className="scroll-mt-20 py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-4">
              416 items to work through, 99 to answer
            </h2>
            <p className="text-slate-600 text-center leading-relaxed max-w-3xl mx-auto mb-10">
              The goal is to meet the selection criterion the MHLW guideline gives institutions: every confirmation item answered “Yes” or “Not applicable”.
              The 416 control items are the work behind those answers.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {headline.map((h) => (
                <div key={h.label} className="rounded-xl bg-primary-50 border border-primary-100 p-5 text-center">
                  <p className="text-3xl font-bold text-primary-700 tabular-nums">{h.number}</p>
                  <p className="font-semibold text-slate-900 mt-1 leading-snug">{h.label}</p>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">{h.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-14 text-xl font-bold text-slate-900 text-center mb-3">
              Of the 416 items, about 50 need a decision specific to your product
            </h3>
            <p className="text-slate-600 text-center leading-relaxed max-w-3xl mx-auto mb-8">
              We hold a standard answer for every item, so the work becomes a review of differences.
            </p>
            <div
              className="hidden sm:flex w-full h-16 rounded-xl overflow-hidden border border-slate-200"
              role="img"
              aria-label="Breakdown of the 416 items: 167 out of scope by design, 196 covered by a standard answer, about 50 decided for your product"
            >
              {funnel.map((f) => (
                <div key={f.title} className={`flex items-center justify-center font-bold tabular-nums text-2xl ${f.bar}`} style={{ width: `${f.share}%` }}>
                  {f.count}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6">
              {funnel.map((f) => (
                <div key={f.title}>
                  <p className="flex items-baseline gap-2 mb-1">
                    <span aria-hidden="true" className={`inline-block w-3 h-3 rounded-sm shrink-0 ${f.dot}`} />
                    <span className="text-2xl font-bold text-slate-900 tabular-nums">{f.count}</span>
                    <span className="text-sm text-slate-500">({f.share}%)</span>
                  </p>
                  <p className="font-bold text-slate-900 mb-1">{f.title}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-slate-500">Counts are for our standard cloud configuration. Yours are confirmed in the interview.</p>
          </div>
        </section>

        {/* 提供アセット */}
        <section id="assets" className="scroll-mt-20 py-20 px-6 bg-slate-50">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-4">What you get</h2>
            <p className="text-slate-600 text-center leading-relaxed max-w-3xl mx-auto mb-12">
              Assets built and verified on a real product: a medical-imaging AI service that grew out of joint research with a university hospital.
              All 416 items were judged against its implementation and documents in 10 business days.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assets.map((a) => (
                <div key={a.label} className="bg-white rounded-xl p-7 border border-slate-200">
                  <p className="text-3xl font-bold text-primary-600 tabular-nums mb-2">{a.number}</p>
                  <p className="font-bold text-slate-900 mb-2">{a.label}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{a.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col md:flex-row items-center gap-6 rounded-2xl border border-primary-200 bg-white p-6 sm:p-8">
              <div className="flex-1">
                <p className="text-xs font-bold tracking-wider text-primary-700 mb-1">SAMPLE (PDF, 10 PAGES, IN JAPANESE)</p>
                <p className="text-lg font-bold text-slate-900 mb-2">See what the deliverables look like</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Excerpts of a feature map, a security disclosure statement (SDS Ver. 5.0), a response sheet and operation management rules, generated for a fictional company.
                </p>
              </div>
              <a
                href={SAMPLE_PDF}
                onClick={() => sendEvent("sample_download", { position: "assets" })}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
              >
                Open the sample
              </a>
            </div>
          </div>
        </section>

        {/* 料金 */}
        <section id="pricing" className="scroll-mt-20 py-20 px-6 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-4">Pricing</h2>
            <p className="text-slate-600 text-center leading-relaxed max-w-3xl mx-auto mb-12">
              Four plans by scope, the same as on our Japanese page.
              For a pilot or a first hospital, S1 or S2 prepares the answers institutions ask for; S3 and S4 follow when you commit to the market.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {pricingTiers.map((t) => (
                <div
                  key={t.id}
                  className={`rounded-xl p-7 border flex flex-col bg-white ${
                    t.highlight ? "border-primary-500 shadow-lg shadow-primary-500/10 ring-1 ring-primary-500" : "border-slate-200 shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold tracking-wider text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full">{t.id}</span>
                    {t.highlight && <span className="text-xs font-bold text-white bg-primary-600 px-2.5 py-1 rounded-full">Recommended</span>}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{t.name}</h3>
                  <p className="text-xs text-slate-500 mb-4">{t.scope}</p>
                  <p className="flex items-baseline gap-1.5 mb-1">
                    <span className="text-3xl font-bold text-slate-900 tabular-nums">{t.price}</span>
                    <span className="text-xs text-slate-500">excl. tax</span>
                  </p>
                  <p className="text-sm font-semibold text-primary-600 mb-4">Lead time: {t.lead}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{t.summary}</p>
                  <ul className="space-y-2 border-t border-slate-200 pt-4 mt-auto">
                    {t.includes.map((d) => (
                      <li key={d} className="flex gap-2 text-sm text-slate-600 leading-relaxed">
                        <svg className="w-4 h-4 text-primary-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <ul className="mt-10 max-w-4xl mx-auto space-y-2">
              {pricingNotes.map((n) => (
                <li key={n} className="text-sm text-slate-500 leading-relaxed flex gap-2">
                  <span aria-hidden="true" className="shrink-0">*</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 進め方 */}
        <section className="py-20 px-6 bg-slate-50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-12">How it works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((s) => (
                <div key={s.step} className="bg-white rounded-xl p-7 border border-slate-200 shadow-sm">
                  <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold mb-4">{s.step}</div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{s.title}</h3>
                  <p className="text-primary-600 text-sm font-semibold mb-3">{s.duration}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500 text-center mt-8">
              Where to start is proposed in the free consultation, after hearing where your product stands.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 py-20 px-6 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-10">Frequently asked questions</h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group bg-slate-50 rounded-xl border border-slate-200 px-6 py-5">
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-bold text-slate-900">
                    <span>{f.q}</span>
                    <span aria-hidden="true" className="text-primary-600 transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-4 text-slate-700 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 問い合わせ（既存の Google フォーム。項目が日本語なので記入の手引きを添える） */}
        <section id="contact" className="scroll-mt-20 py-20 px-6 bg-slate-900">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Start with the size of your gap</h2>
            <p className="text-slate-300 mb-10 max-w-xl mx-auto leading-relaxed">
              Tell us about your product. In the first consultation, free of charge, we show which items fall out of scope by design
              and roughly how many remain for a case-by-case decision.
            </p>
            <ConsultButton position="contact" large />
            <div className="mt-10 text-left rounded-xl border border-slate-700 bg-slate-800/60 p-6">
              <p className="text-sm font-semibold text-white mb-3">The form is in Japanese. You can fill it in in English.</p>
              <dl className="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-x-4 gap-y-2 text-sm">
                <dt lang="ja" className="text-slate-400">会社名</dt>
                <dd className="text-slate-200">Company name</dd>
                <dt lang="ja" className="text-slate-400">相談内容</dt>
                <dd className="text-slate-200">Topic. Choose <span lang="ja">ガイドライン対応</span> (guideline support).</dd>
                <dt lang="ja" className="text-slate-400">お名前</dt>
                <dd className="text-slate-200">Your name</dd>
                <dt lang="ja" className="text-slate-400">プロダクトの状態</dt>
                <dd className="text-slate-200">
                  Product stage. For a product already on the market, choose <span lang="ja">開発済み・運用中</span> (built and in operation).
                </dd>
                <dt lang="ja" className="text-slate-400">ご希望のサポート範囲</dt>
                <dd className="text-slate-200">
                  Support wanted. If unsure, choose <span lang="ja">まだ決まっていない</span> (not decided yet).
                </dd>
                <dt lang="ja" className="text-slate-400">詳細・ご質問</dt>
                <dd className="text-slate-200">Details and questions. Mention your target market timing and any request you have received from a hospital or distributor.</dd>
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 px-6 bg-slate-950">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} HealthLegal</p>
          <a href="../../privacy/" className="hover:text-white">Privacy policy <span lang="ja">(日本語)</span></a>
        </div>
      </footer>
    </div>
  );
}
