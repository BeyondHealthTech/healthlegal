export default function Footer() {
  return (
    <footer className="py-8 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-slate-400 text-sm mb-3">
          <a
            href="./articles/"
            className="text-slate-300 underline hover:text-white"
          >
            解説記事一覧
          </a>
        </p>
        <p className="text-slate-400 text-sm mb-3">
          <a
            href="./privacy/"
            className="text-slate-300 underline hover:text-white"
          >
            プライバシーポリシー・利用者情報の外部送信
          </a>
        </p>
        <p className="text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} HealthLegal
        </p>
      </div>
    </footer>
  );
}
