// src/components/Card.tsx
// -------------------------------
// 各ポケモンの「カード」を表示するコンポーネント
// -------------------------------

// PokemonDetail 型をインポート
// → ポケモンの名前・画像・タイプなどのデータ構造が定義されている
import type { PokemonDetail } from "../utils/pokemon";
import "./Card.css"; // カードの見た目を整えるCSS

// -------------------------------
// Card コンポーネントに渡す「props（引数）」の型を定義
// -------------------------------
// 親コンポーネント（App.tsx）から { pokemon } が渡される
type CardProps = {
  pokemon: PokemonDetail; // PokemonDetail型（1匹分のポケモン情報）
};

// -------------------------------
// React.FC（Functional Component）
// -------------------------------
// → Reactで「関数コンポーネント」を書くときの型
//   <CardProps> を指定することで、受け取るデータの型チェックが効く
const Card: React.FC<CardProps> = ({ pokemon }) => {
  return (
    <div className="card">
      {/*ポケモンの画像 */}
      <img
        src={pokemon.sprites.front_default ?? ""} // 画像URLがnullなら空文字にしてエラー防止
        alt={pokemon.name} // 代替テキスト（アクセシビリティ対策）
        width={96}
        height={96}
      />

      {/* ポケモンの名前  */}
      <div className="name">{pokemon.name}</div>

      {/* タイプ（例：くさ, どく） */}
      <div className="types">
        <div>タイプ</div>
        {/* 複数タイプをカンマ区切りで表示 */}
        {pokemon.types.map((t) => t.type.name).join(", ")}
      </div>

      {/* 詳細情報（重さ・高さ・アビリティ） */}
      <div className="info">
        {/* 重さ */}
        <div className="cardData">
          <p>重さ：{pokemon.weight}</p>
        </div>

        {/* 高さ */}
        <div className="cardData">
          <p>高さ：{pokemon.height}</p>
        </div>

        {/* アビリティ（特殊能力） */}
        <div className="cardData">
          <p>
            アビリティ：
            {/* abilities配列が存在すれば最初の要素を取り、なければ「-」を表示 */}
            {pokemon.abilities?.[0]?.ability.name ?? "-"}
          </p>
        </div>
      </div>
    </div>
  );
};

// 他ファイルで使えるようにエクスポート
export default Card;
