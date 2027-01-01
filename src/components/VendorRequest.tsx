import { useState } from "react";
import { VENDOR_FORM_URL, VENDOR_REQUEST_SUBJECT, vendorRequestBody } from "../content/vendor-request";

// 事業者への依頼文のひな形。点検の途中でも結果のあとでも使えるよう、ページの下部に常に出す。
// 文面はブラウザ内で組み立て、送信しない。

type CopyState = "idle" | "copied" | "failed";

export default function VendorRequest({ facilityName, onCopy }: { facilityName: string; onCopy: () => void }) {
  const [includeGuide, setIncludeGuide] = useState(true);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const body = vendorRequestBody({ facilityName, includeGuide });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`件名: ${VENDOR_REQUEST_SUBJECT}\n\n${body}`);
      setCopyState("copied");
      onCopy();
    } catch {
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 4000);
  };

  return (
    <section id="vendor-request" className="scroll-mt-20 px-4 sm:px-6 pb-20 print:hidden">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200 p-5 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900 mb-2">事業者への依頼文（ひな形）</h2>
        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          マニュアルは、システムを提供している事業者ごとに
          <a href={VENDOR_FORM_URL} className="text-primary-700 underline">「事業者確認用」チェックリスト（Excel）</a>
          を送り、MDS/SDS とあわせて回収するよう求めています。{"【　】"}を書き換えて、メールなどでお使いください。
        </p>

        <p className="text-sm text-slate-900 mb-3">
          <span className="font-semibold">件名: </span>
          {VENDOR_REQUEST_SUBJECT}
        </p>
        <pre
          tabIndex={0}
          aria-label="依頼文の本文"
          className="whitespace-pre-wrap [overflow-wrap:anywhere] font-sans text-sm text-slate-800 leading-relaxed bg-slate-50 border border-slate-200 rounded-lg p-4 sm:p-5 mb-4"
        >
          {body}
        </pre>

        <label className="flex items-start gap-2.5 text-sm text-slate-700 mb-5">
          <input
            type="checkbox"
            checked={includeGuide}
            onChange={(e) => setIncludeGuide(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0"
          />
          事業者向けの解説記事（HealthLegal）へのリンクを入れる
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copy}
            className="px-6 py-3 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700"
          >
            件名と本文をコピー
          </button>
          <p role="status" className="text-sm text-slate-600">
            {copyState === "copied" && "コピーしました"}
            {copyState === "failed" && "コピーできませんでした。本文を選択してコピーしてください"}
          </p>
        </div>
      </div>
    </section>
  );
}
