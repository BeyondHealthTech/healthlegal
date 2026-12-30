// 生成AIを病院に提供する事業者向けの案内ページ（/ai-vendors/）。
// 条件の出所: 保医発0305第7号（令和8年3月5日）別添3 医師事務作業補助体制加算 2(1)イ・ウ・エ、疑義解釈（令和8年3月31日）問11・13・34。
// 見本の抜粋の出所: bht/ai-vendor-pack/原稿（事業者・製品・症例・数値は架空）。原稿を直したら、ここも合わせる。
// 金額・納期・保証はこのページに書かない（料金表は /3m2g/ が正）。相談ボタンの「無料」は 2026-12-30 に Junya が了承。監修と実績の文は /3m2g/ の公開済みの記述に合わせる。
const FORM_URL = "https://docs.google.com/forms/d/1qQRrWDUPCOeXklfna912YEs1b2DqPHap3zZ0lpoyjZI/viewform";
const NOTICE_URL = "https://kouseikyoku.mhlw.go.jp/kyushu/000456074.pdf";
const QA_URL = "https://kouseikyoku.mhlw.go.jp/chugokushikoku/000479646.pdf";

const requirements = [
  {
    condition: "電子カルテなどと連動して医療情報を扱う製品は、3省2ガイドラインに準拠していること",
    question: "患者の情報はどこに保存され、誰が見られるか",
    docs: "セキュリティ開示書（SDS）、AIの説明書（データの流れ）",
  },
  {
    condition: "AIを用いる製品は、AI事業者ガイドラインに基づくリスク対策を講じた事業者が提供していること",
    question: "どの項目にどう対応し、何で裏付けられるか",
    docs: "AI事業者ガイドライン対応表、リスクと対策の一覧",
  },
  {
    condition: "すべての医師事務作業補助者に、操作方法と生成AIの適切な利用の研修を行い、全員が常時使える体制を整えること",
    question: "この製品で起きやすい誤りと、注意点は何か",
    docs: "研修教材、受講記録のひな形",
  },
];

const documents = [
  { name: "AI事業者ガイドライン対応表", body: "項目ごとの対応と、裏付けの資料。" },
  { name: "リスクと対策の一覧", body: "製品側の対策、病院側の対策、残るリスク。" },
  { name: "研修教材", body: "製品で起きやすい誤りを題材にした、練習と確認テストつきのスライド。" },
  { name: "AIの説明書", body: "使える場面と使わない場面、データの流れ、評価の結果。" },
  { name: "セキュリティ開示書（SDS）", body: "JAHIS の様式（Ver.5.0・197問）に、製品の実態で回答。" },
  { name: "提出書", body: "病院の確認事項と、答えが載っている資料の場所の一覧。" },
  { name: "病院用のひな形", body: "受講記録など、病院が記入する様式。" },
];

const matrixRows = [
  {
    id: "P-2) i",
    need: "さまざまな条件でも性能を保ち、不適切な出力を抑える",
    action: "診断・治療の提案を出さない設計にした。長い記録、略語の多い記録、記載が矛盾する記録でも評価した",
    proof: "AIの説明書 1・5・6章、リスクと対策の一覧",
    status: "対応済み",
  },
  {
    id: "P-3) i",
    need: "データや画面の偏りを検討し、入出力を定期的に評価する",
    action: "内科と外科で評価した。小児科・産科・精神科と、患者の年齢・性別による差は評価していない",
    proof: "AIの説明書 5章",
    status: "一部対応",
  },
  {
    id: "P-7) i",
    need: "個人情報の入力などについて注意を促す",
    action: "入力画面に「必要な部分だけ」「患者を確かめる」と表示し、研修でも扱う",
    proof: "画面の表示、AIの説明書 6章、研修教材",
    status: "対応済み",
  },
];

const riskRows = [
  {
    risk: "記録にない内容が下書きに入る",
    product: "各文に、もとの記録の箇所を示す。根拠のない文に印を付ける",
    hospital: "印の付いた文は、記録を確かめてから使う",
    rest: "印が付かない誤りがありうる",
  },
  {
    risk: "別の患者の記録を貼り付ける",
    product: "複数の氏名やIDがあるときに警告する",
    hospital: "貼り付ける前に、患者の氏名とIDを確かめる",
    rest: "氏名もIDもない文章では警告できない",
  },
];

const strengths = [
  { value: "416項目", body: "3省2ガイドラインの対策に、標準回答を整備済み" },
  { value: "197問", body: "SDS の設問に、標準の回答を整備済み" },
  { value: "43行", body: "AI事業者ガイドラインの対応表を整備済み" },
];

const steps = [
  { title: "製品と手持ちの資料を確かめる", body: "作成する文書、連携する電子カルテ、データの流れ、既存の SDS や規程を伺います。" },
  { title: "足りない資料を一覧にする", body: "病院から求められている資料と照らし、新しく作るものと直すものを分けます。" },
  { title: "資料を作り、製品の実態と照らす", body: "記載に裏付けがあるかを項目ごとに確かめ、資料どうしの食い違いも直します。" },
];

const faqs = [
  {
    q: "SDS は作成済みです。対応表や研修教材だけ頼めますか？",
    a: "頼めます。お持ちの SDS や規程と記載がそろうように作成します。",
  },
  {
    q: "看護記録など、文書作成以外の製品も対象ですか？",
    a: "対象です。看護職員・看護補助者の業務効率化の施設基準でも、AIを用いる場合は、AI事業者ガイドラインに基づくリスク対策が同じように求められます（疑義解釈 問34）。",
  },
  {
    q: "一般的な生成AIの研修教材と、何が違いますか？",
    a: "その製品の画面、起きやすい誤り、使わない場面を題材にします。疑義解釈も、事業者の協力のもと、病院が使う生成AIの特性に即した内容を含めることが望ましいとしています（問13）。",
  },
  {
    q: "病院の側では、ほかに何が必要ですか？",
    a: "業務の効率化が顕著なこと、医師または医師事務作業補助者の過半数が毎週使うこと、研修と利用体制、導入前後の評価などです。新しく届け出る場合は、直近3か月以上、この数え方を使わずに同じか上位の配置区分を算定していることも必要です。詳しくは管轄の地方厚生局にご確認ください。",
  },
  {
    q: "相談に、患者の情報は必要ですか？",
    a: "必要ありません。製品の概要と、病院から求められている資料が分かれば始められます。",
  },
];

function sendEvent(name: string, params?: Record<string, unknown>) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  w.gtag?.("event", name, { page: "ai-vendors", ...params });
}

function ConsultLink({ position, className, label }: { position: string; className: string; label: string }) {
  return (
    <a
      href={FORM_URL}
      onClick={() => sendEvent("consult_form_open", { position })}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label}
    </a>
  );
}

function Status({ value }: { value: string }) {
  const tone = value === "対応済み" ? "bg-primary-50 text-primary-800" : "bg-accent-100 text-accent-700";
  return <span className={`inline-block whitespace-nowrap rounded px-2 py-0.5 text-xs font-bold ${tone}`}>{value}</span>;
}

const th = "px-4 py-3 text-left font-semibold text-slate-600 whitespace-nowrap";
const td = "px-4 py-4 align-top leading-relaxed text-slate-700";
const h2 = "text-2xl sm:text-3xl font-bold text-slate-900 leading-snug text-balance";

export default function AiVendorsPage() {
  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="../" className="text-xl font-bold text-primary-700">HealthLegal</a>
          <nav aria-label="ページ内" className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#requirements" className="hover:text-primary-700">病院が確かめること</a>
            <a href="#documents" className="hover:text-primary-700">作成する資料</a>
            <a href="#sample" className="hover:text-primary-700">見本</a>
            <a href="#faq" className="hover:text-primary-700">よくある質問</a>
          </nav>
          <a
            href="#contact"
            className="px-5 py-2 bg-primary-600 text-white text-sm font-semibold rounded-lg hover:bg-primary-700 transition-colors"
          >
            お問い合わせ
          </a>
        </div>
      </header>

      <main>
        <section className="py-20 sm:py-24 px-6 bg-gradient-to-b from-primary-50 to-white">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-primary-700 font-bold mb-5">生成AIを病院に提供する事業者の方へ</p>
            <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 leading-tight mb-6">
              <span className="inline-block">AI事業者ガイドライン</span>
              <span className="inline-block">への対応を、</span>
              <br />
              <span className="inline-block">病院に示せる</span>
              <span className="inline-block">資料に</span>
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              医師事務作業補助体制加算では、生成AIの文書作成補助システムを導入して要件を満たす病院が、補助者1人を1.2人と数えられるようになりました（令和8年度改定）。
              その要件に、事業者のリスク対策と職員の研修が入っています。対応表、研修教材、SDS の作成を支援します。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <ConsultLink
                position="hero"
                label="30分の無料相談を申し込む"
                className="inline-flex px-6 sm:px-8 py-4 bg-accent-500 text-white text-base sm:text-lg font-semibold rounded-lg hover:bg-accent-600 transition-colors shadow-lg shadow-accent-500/25"
              />
              <a
                href="#sample"
                className="inline-flex px-6 py-4 border border-primary-300 bg-white text-primary-700 text-base font-semibold rounded-lg hover:bg-primary-50 transition-colors"
              >
                資料の見本を見る
              </a>
            </div>
          </div>
        </section>

        <section id="requirements" className="scroll-mt-20 py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className={`${h2} mb-4`}>病院が届出の前に確かめる、3つの条件</h2>
            <p className="text-slate-600 leading-relaxed max-w-3xl mb-10">
              1.2人と数える条件のうち、次の3つは製品と事業者に関わります。資料で答えられると、病院は確認を進めやすくなります。
            </p>
            <div className="border-t-2 border-slate-900">
              <div className="hidden md:grid grid-cols-[5fr_4fr_4fr] gap-8 py-3 text-sm font-semibold text-slate-500 border-b border-slate-200">
                <p>病院に求められる条件</p>
                <p>事業者に確かめること</p>
                <p>答えになる資料</p>
              </div>
              {requirements.map((r) => (
                <div key={r.docs} className="grid grid-cols-1 md:grid-cols-[5fr_4fr_4fr] gap-3 md:gap-8 py-6 border-b border-slate-200">
                  <p className="font-bold text-slate-900 leading-relaxed">{r.condition}</p>
                  <p className="text-slate-600 leading-relaxed">
                    <span className="md:hidden block text-xs font-semibold text-slate-500">事業者に確かめること</span>
                    {r.question}
                  </p>
                  <p className="font-semibold text-primary-700 leading-relaxed">
                    <span className="md:hidden block text-xs font-semibold text-slate-500">答えになる資料</span>
                    {r.docs}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm text-slate-500 leading-relaxed">
              条件は要約。出典:{" "}
              <a href={NOTICE_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-700">
                令和8年3月5日 保医発0305第7号
              </a>
              、
              <a href={QA_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary-700">
                令和8年3月31日 疑義解釈
              </a>
              。中央と右の列は HealthLegal の整理で、病院の届出様式とは別の説明資料です。
            </p>
          </div>
        </section>

        <section id="documents" className="scroll-mt-20 py-20 px-6 bg-slate-50">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10">
            <div>
              <h2 className={`${h2} mb-4`}>作成する資料は7点</h2>
              <p className="text-slate-600 leading-relaxed">
                お持ちの資料は生かし、足りないものだけ作ることもできます。
              </p>
            </div>
            <dl className="divide-y divide-slate-200 border-y border-slate-200">
              {documents.map((d) => (
                <div key={d.name} className="grid grid-cols-1 sm:grid-cols-[15rem_1fr] gap-1 sm:gap-6 py-4">
                  <dt className="font-bold text-slate-900">{d.name}</dt>
                  <dd className="text-slate-600 leading-relaxed">{d.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="sample" className="scroll-mt-20 py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className={`${h2} mb-4`}>資料の見本</h2>
            <p className="text-slate-600 leading-relaxed max-w-3xl mb-12">
              退院時要約の下書きを作る、架空の製品の例です。事業者・症例・数値も架空です。
            </p>

            <h3 className="text-xl font-bold text-slate-900 mb-2">AI事業者ガイドライン対応表</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              「対応済み」の一言で終わらせず、項目ごとに裏付けを示します。評価していない範囲も書くので、病院は使い始めの確認を計画できます。
            </p>
            <div className="overflow-x-auto rounded-lg border border-slate-200" tabIndex={0} role="region" aria-label="AI事業者ガイドライン対応表の見本">
              <table className="w-full min-w-[52rem] text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th scope="col" className={th}>番号</th>
                    <th scope="col" className={th}>求められること</th>
                    <th scope="col" className={th}>対応</th>
                    <th scope="col" className={th}>裏付け</th>
                    <th scope="col" className={th}>状況</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {matrixRows.map((r) => (
                    <tr key={r.id}>
                      <td className={`${td} whitespace-nowrap font-semibold`}>{r.id}</td>
                      <td className={`${td} w-[26%]`}>{r.need}</td>
                      <td className={`${td} w-[36%]`}>{r.action}</td>
                      <td className={td}>{r.proof}</td>
                      <td className={td}><Status value={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mt-14 mb-2">リスクと対策の一覧</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              製品が防ぐことと、病院が確かめることを分けて書きます。導入後の役割分担の話し合いに、そのまま使えます。
            </p>
            <div className="overflow-x-auto rounded-lg border border-slate-200" tabIndex={0} role="region" aria-label="リスクと対策の一覧の見本">
              <table className="w-full min-w-[48rem] text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th scope="col" className={th}>起こりうる問題</th>
                    <th scope="col" className={th}>製品側の対策</th>
                    <th scope="col" className={th}>病院にお願いする対策</th>
                    <th scope="col" className={th}>残るリスク</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {riskRows.map((r) => (
                    <tr key={r.risk}>
                      <td className={`${td} font-semibold w-[22%]`}>{r.risk}</td>
                      <td className={`${td} w-[28%]`}>{r.product}</td>
                      <td className={`${td} w-[27%]`}>{r.hospital}</td>
                      <td className={td}>{r.rest}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mt-14 mb-2">研修教材</h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              一般論ではなく、その製品で起きる誤りを探す練習を入れます。下は、答え合わせの場面です。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 rounded-lg border border-slate-200 overflow-hidden">
              <div className="p-6 sm:p-8 bg-slate-50">
                <p className="text-sm font-semibold text-slate-500 mb-3">AIの下書き</p>
                <p className="text-lg text-slate-900 leading-loose">
                  68歳男性。<mark className="bg-accent-100 px-1 font-bold">左</mark>大腿骨頸部骨折のため入院し、入院3日目に手術を行った。術後は
                  <mark className="bg-accent-100 px-1 font-bold">発熱なく経過した</mark>。20日目に退院した。退院時処方は鎮痛薬（頓用）。
                </p>
              </div>
              <div className="p-6 sm:p-8 border-t md:border-t-0 md:border-l border-slate-200">
                <p className="text-sm font-semibold text-slate-500 mb-3">元の記録と違うところ</p>
                <dl className="space-y-3 text-slate-700">
                  <div><dt className="font-bold text-slate-900">取り違え</dt><dd>「左」ではなく「右」</dd></div>
                  <div><dt className="font-bold text-slate-900">記録と違う内容</dt><dd>術後5日目に37.8℃の発熱があった</dd></div>
                  <div><dt className="font-bold text-slate-900">抜け</dt><dd>ペニシリンで発疹が出た既往</dd></div>
                </dl>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-5 rounded-lg bg-primary-50 px-6 py-6 sm:px-8">
              <p className="font-bold text-slate-900 leading-relaxed">見本の全体（7点）は、オンライン相談でご覧いただけます。</p>
              <ConsultLink
                position="sample"
                label="相談を申し込む"
                className="shrink-0 self-start sm:self-auto inline-flex px-6 py-3 bg-accent-500 text-white font-semibold rounded-lg hover:bg-accent-600 transition-colors"
              />
            </div>
          </div>
        </section>

        <section className="py-20 px-6 bg-primary-950 text-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold leading-snug mb-10 text-balance">ゼロから書かず、整備済みの回答から始めます</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {strengths.map((s) => (
                <div key={s.value} className="flex flex-col-reverse justify-end gap-2">
                  <dt className="text-primary-100 leading-relaxed">{s.body}</dt>
                  <dd className="text-4xl font-bold">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-10 text-primary-100 leading-relaxed">
              メドテック企業での CTO 経験を持ち、SaMD の薬事対応、クラウドセキュリティ構築、プロダクト開発を実務で担ってきたメンバーが、標準回答と文書ひな形を監修しています。
              大学病院との共同研究から事業化した医用画像 AI の SaaS で、416項目の判定と SDS の整備を行った実績があります。
            </p>
            <p className="mt-4 text-primary-100 leading-relaxed">
              規程類の整備や、認証・監査ログの実装まで必要な場合は、
              <a href="../3m2g/" className="text-white font-semibold underline underline-offset-4 hover:text-accent-300">
                3省2ガイドライン対応パッケージ
              </a>
              で対応します。
            </p>
          </div>
        </section>

        <section className="py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto">
            <h2 className={`${h2} mb-10`}>進め方</h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-primary-600 pt-5">
                  <p className="text-primary-700 font-bold mb-1">{i + 1}</p>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="scroll-mt-20 py-20 px-6 bg-slate-50">
          <div className="max-w-3xl mx-auto">
            <h2 className={`${h2} mb-8`}>よくある質問</h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-bold text-slate-900">
                    <span>{f.q}</span>
                    <span aria-hidden="true" className="text-primary-600 transition-transform group-open:rotate-45 text-xl leading-none">＋</span>
                  </summary>
                  <p className="mt-3 text-slate-700 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-16 py-20 px-6 bg-slate-900">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 text-balance">まず、足りない資料の洗い出しから</h2>
            <p className="text-slate-300 mb-10 max-w-xl mx-auto leading-relaxed">
              製品の概要と、病院から求められている資料をお聞かせください。
            </p>
            <ConsultLink
              position="contact"
              label="30分の無料相談を申し込む"
              className="inline-flex px-6 sm:px-8 py-4 bg-accent-500 text-white text-base sm:text-lg font-semibold rounded-lg hover:bg-accent-600 transition-colors shadow-lg shadow-accent-500/25"
            />
          </div>
        </section>
      </main>

      <footer className="py-8 px-6 bg-slate-950">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400 text-sm mb-3">
            <a href="../privacy/" className="text-slate-300 underline hover:text-white">プライバシーポリシー</a>
          </p>
          <p className="text-slate-400 text-sm" suppressHydrationWarning>&copy; {new Date().getFullYear()} HealthLegal</p>
        </div>
      </footer>
    </>
  );
}
