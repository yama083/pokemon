// Reactの機能（useState, useEffect）をインポート
import { useEffect, useState } from "react";
import "../App.css";

// PokeAPIからデータを取得する関数をインポート
import { getAllPokemonData, getPokemon } from "../utils/pokemon";

// 型定義（TypeScriptで扱うデータの形）をインポート
import type { PokemonResult, PokemonDetail } from "../utils/pokemon";

// 1匹分のポケモン情報を表示するコンポーネント
import Card from "../components/Card";

function Pokedex() {
  // 1ページ目のAPIのURL
  const initialURL = "https://pokeapi.co/api/v2/pokemon";

  // 各種ステート（状態）を定義
  const [loading, setLoading] = useState(true); // データ取得中かどうか
  const [pokemonData, setPokemonData] = useState<PokemonDetail[]>([]); // ポケモンの詳細データ一覧
  const [nextURL, setNextURL] = useState<string | null>(null); // 次のページのURL
  const [prevURL, setPrevURL] = useState<string | null>(null); // 前のページのURL

  // -------------------------------
  // 初回レンダリング時に実行される処理
  // -------------------------------
  useEffect(() => {
    // コンポーネントが画面に表示されたタイミングでデータを取得
    fetchPokemonList(initialURL);
  }, []); // ← [] は「最初の1回だけ実行する」という意味

  // -------------------------------
  // ポケモン一覧（20件ずつ）を取得する関数
  // -------------------------------
  const fetchPokemonList = async (url: string) => {
    setLoading(true); // ロード中の表示に切り替え

    try {
      // 一覧データ（20件分）を取得
      const list = await getAllPokemonData(url);

      // 各ポケモンの詳細情報を取得
      const details = await loadPokemon(list.results);

      // state にデータを保存（画面が再描画される）
      setPokemonData(details);

      // ページ切り替え用のURLも保存
      setNextURL(list.next);
      setPrevURL(list.previous);
    } catch (e) {
      // 失敗したときのエラー表示
      console.error(e);
    } finally {
      // 最後に必ずロード完了にする
      setLoading(false);
    }
  };

  // -------------------------------
  // 複数ポケモンの詳細データをまとめて取得
  // -------------------------------
  const loadPokemon = async (data: PokemonResult[]) => {
    // Promise.all → 複数の通信を同時に行う便利な関数
    return Promise.all(data.map((p) => getPokemon(p.url)));
  };

  // -------------------------------
  // ▶ 次のページを取得するボタン処理
  // -------------------------------
  const handleNextPage = () => {
    if (nextURL) {
      fetchPokemonList(nextURL);
    }
  };

  // -------------------------------
  // ◀ 前のページを取得するボタン処理
  // -------------------------------
  const handlePrevPage = () => {
    if (prevURL) {
      fetchPokemonList(prevURL);
    }
  };

  // -------------------------------
  // 画面に表示される部分（JSX）
  // -------------------------------
  return (
    <div className="App">
      {/* ロード中なら「ロード中...」と表示 */}
      {loading ? (
        <h1>・・・ロード中</h1>
      ) : (
        // ロード完了後：ポケモンカード一覧を表示
        <div className="pokemonCardContainer">
          {/* ポケモン1匹ずつ Card コンポーネントに渡す */}
          {pokemonData.map((pokemon) => (
            <Card key={pokemon.id} pokemon={pokemon} />
          ))}

          {/* ページ切り替えボタン */}
          <div className="btn">
            <button onClick={handlePrevPage} disabled={!prevURL}>
              ◀ 前へ
            </button>
            <button onClick={handleNextPage} disabled={!nextURL}>
              次へ ▶
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Pokedex;
