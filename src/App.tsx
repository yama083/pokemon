// src/App.tsx
// ==============================
// アプリ全体の「ルーティング（画面切替）」を管理するコンポーネント
// React Router v6 を使用。ここでは 2 ページ（/ と /pokedex）を定義し、
// どのパスに来たらどのコンポーネントを表示するかを決めています。
// ==============================

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
// 各ページ（画面）コンポーネントを読み込み
import Home from "./pages/Home";
import Pokedex from "./pages/Pokedex";

function App() {
  return (
    // BrowserRouter: ルーターの土台。これで配下の Link / Routes / Route が動くようになる。
    // （GitHub Pages などサブディレクトリ配下にデプロイする場合は
    //   <BrowserRouter basename="/repo-name"> のように basename を設定）
    <BrowserRouter>
      {/* ざっくりしたナビゲーション（任意）
          Link は a タグのように見えるが、ページ遷移時にリロードしない（SPA 遷移） */}
      <nav style={{ padding: 12, display: "flex", gap: 12 }}>
        {/* to 属性で遷移先パスを指定 */}
        <Link to="/">Home</Link>
        <Link to="/pokedex">Pokedex</Link>
      </nav>

      {/* Routes: パスごとの「表示ルール（Route）」をまとめていれている */}
      <Routes>
        {/* Route: path にマッチしたら element のコンポーネントを表示 */}
        <Route path="/" element={<Home />} />
        <Route path="/pokedex" element={<Pokedex />} />

        {/* どの Route にもマッチしなかった場合（404）のフォールバック
            path="*" は「なんでも」の意味（キャッチオール） */}
        <Route
          path="*"
          element={<div style={{ padding: 24 }}>ページが見つかりません</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
