// utils/pokemon.ts

//一覧API（/pokemon）の各行
export type PokemonResult = {
  name: string;

  url: string;
};

// 一覧APIのレスポンス全体
export type PokemonListResponse = {
  // 総件数
  count: number;

  // 次ページのURL（次が無いときは null）
  next: string | null;

  // 前ページのURL（前が無いときは null）
  previous: string | null;

  // 20件分の { name, url } の配列
  results: PokemonResult[];
};

// 詳細APIの一部を抜粋して型定義
export type PokemonDetail = {
  id: number;

  // ポケモン名
  name: string;

  // 画像URLを含むオブジェクト（front_default は null のこともある）
  sprites: {
    front_default: string | null;
  };

  //slot を参照したい（並べ替えや区別で使う）場合は定義必要
  types: {
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }[];

  weight: number;

  height: number;

  // アビリティ配列（hidden特性を含むことがある）
  abilities: {
    slot: number; // 並び順
    is_hidden: boolean; // 隠れ特性かどうか
    ability: {
      name: string; // 例: "overgrow"
      url: string; // そのアビリティ詳細のURL
    };
  }[];
};

// 一覧データ（20件ずつ）を取得する関数
export const getAllPokemonData = async (
  url: string
): Promise<PokemonListResponse> => {
  // fetch() はブラウザ標準の関数。
  // 引数に指定したURLへ HTTPリクエスト（通信）を送ってレスポンスを取得する。
  const res = await fetch(url);

  // res.ok は通信結果が正常かどうかを表すプロパティ。
  // （HTTPステータスが 200〜299 の場合に true）
  // 失敗していたら new Error() を投げて例外処理へ。
  if (!res.ok) throw new Error("なんだか変だぞ！"); // ← 通信エラーやURL間違いなどの検出

  // レスポンスの本文を JSON 形式として解析（デコード）する。
  // fetchの結果はテキストのままなので、.json()でオブジェクトに変換する。
  // 戻り値は Promise なので await が必要。
  // Promise<PokemonListResponse> の型注釈により、
  // 呼び出し元では「results」「next」「previous」などの補完が効く。
  return res.json();
};

// 単一ポケモンの詳細データを取得する関数
export const getPokemon = async (url: string): Promise<PokemonDetail> => {
  // 特定のポケモンの詳細データを取得（例: "https://pokeapi.co/api/v2/pokemon/25"）
  const res = await fetch(url);

  // fetch の通信がうまくいかなかったとき（例：サーバーが落ちてる・URLが違うなど）
  // JavaScript の「例外（エラー）」を発生させて、処理を止める。
  // ↓ これを "throw（スロー）する" と言う。
  // throw = 「エラーを投げる」みたいな意味。
  // こうしておくと、この関数を呼び出した側（try...catch）で
  // 「通信が失敗した！」と判断して、別の処理（エラーメッセージ表示など）ができる。
  if (!res.ok) throw new Error("なんだか変だぞ！");
  // 通信が成功した場合（res.ok === true のとき）
  //
  // APIから返ってきたデータは、最初は「文字のかたまり（JSON文字列）」になっている。
  //
  // res.json() はこの文字データを「JavaScriptのオブジェクト」に変換する関数。
  // この変換のことを「パース（parse）」と呼ぶ。
  //
  // つまり res.json() は
  // 「テキスト → 使えるデータ（オブジェクト）」に直して返すよ！という意味。
  //
  // Promise<PokemonDetail> と型を指定しておくことで、
  // 返り値に「pokemon.name」「pokemon.weight」などの型補完が効くようになる。
  return res.json();
};
