// src/pages/Home.tsx
// ==============================
// トップページ（Home）コンポーネント
// ここでは「図鑑ページ（/pokedex）」への遷移ボタンを表示する
// ==============================

// react-router-dom の機能をインポート
// useNavigate は「ページ遷移（ナビゲーション）」を行うための関数
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  // useNavigate() を呼び出すと、navigate という関数が使えるようになる
  // navigate("/pokedex") と書くと、「/pokedex」ページへ移動できる
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* 見出し（タイトル） */}
      <h1>ポケモン図鑑へようこそ！</h1>

      {/* サブテキスト */}
      <p>ボタンを押して図鑑ページに進もう。</p>

      {/* ボタンをクリックしたら navigate() を実行して /pokedex に遷移 */}
      <button onClick={() => navigate("/pokedex")}>図鑑をひらく</button>
    </div>
  );
}

// このコンポーネントを他のファイルで使えるようにエクスポート
export default Home;
