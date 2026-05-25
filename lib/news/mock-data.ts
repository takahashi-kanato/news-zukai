import type { NewsItem, NewsSource } from "./types";

export const NEWS_SOURCES: NewsSource[] = [
  {
    id: "nhk-domestic",
    siteName: "NHK",
    category: "国内",
    rssUrl: "https://www.nhk.or.jp/rss/news/cat0.xml",
  },
  {
    id: "nhk-international",
    siteName: "NHK",
    category: "国際",
    rssUrl: "https://www.nhk.or.jp/rss/news/cat6.xml",
  },
  {
    id: "nhk-economy",
    siteName: "NHK",
    category: "経済",
    rssUrl: "https://www.nhk.or.jp/rss/news/cat3.xml",
  },
  {
    id: "nhk-sports",
    siteName: "NHK",
    category: "スポーツ",
    rssUrl: "https://www.nhk.or.jp/rss/news/cat7.xml",
  },
  {
    id: "asahi-domestic",
    siteName: "朝日新聞",
    category: "国内",
    rssUrl: "https://www.asahi.com/rss/asahi/newsheadlines.rdf",
  },
  {
    id: "asahi-international",
    siteName: "朝日新聞",
    category: "国際",
    rssUrl: "https://www.asahi.com/rss/asahi/international.rdf",
  },
  {
    id: "nikkei-economy",
    siteName: "東洋経済オンライン",
    category: "経済",
    rssUrl: "https://toyokeizai.net/list/feed/rss",
  },
  {
    id: "techcrunch-jp",
    siteName: "The Bridge",
    category: "テクノロジー",
    rssUrl: "https://thebridge.jp/feed",
  },
  {
    id: "yahoo-all",
    siteName: "Yahoo!ニュース 総合",
    category: "国内",
    rssUrl: "https://news.yahoo.co.jp/rss/topics/domestic.xml",
    rssUrls: [
      "https://news.yahoo.co.jp/rss/topics/domestic.xml",
      "https://news.yahoo.co.jp/rss/topics/world.xml",
      "https://news.yahoo.co.jp/rss/topics/business.xml",
      "https://news.yahoo.co.jp/rss/topics/it.xml",
      "https://news.yahoo.co.jp/rss/topics/sports.xml",
      "https://news.yahoo.co.jp/rss/topics/entertainment.xml",
      "https://news.yahoo.co.jp/rss/topics/science.xml",
    ],
  },
  {
    id: "yahoo-domestic",
    siteName: "Yahoo!ニュース",
    category: "国内",
    rssUrl: "https://news.yahoo.co.jp/rss/topics/domestic.xml",
  },
  {
    id: "yahoo-international",
    siteName: "Yahoo!ニュース",
    category: "国際",
    rssUrl: "https://news.yahoo.co.jp/rss/topics/world.xml",
  },
  {
    id: "yahoo-economy",
    siteName: "Yahoo!ニュース",
    category: "経済",
    rssUrl: "https://news.yahoo.co.jp/rss/topics/business.xml",
  },
  {
    id: "yahoo-technology",
    siteName: "Yahoo!ニュース",
    category: "テクノロジー",
    rssUrl: "https://news.yahoo.co.jp/rss/topics/it.xml",
  },
  {
    id: "yahoo-sports",
    siteName: "Yahoo!ニュース",
    category: "スポーツ",
    rssUrl: "https://news.yahoo.co.jp/rss/topics/sports.xml",
  },
  // IT
  {
    id: "itmedia-news",
    siteName: "ITmedia NEWS",
    category: "IT",
    rssUrl: "https://rss.itmedia.co.jp/rss/2.0/news_bursts.xml",
  },
  {
    id: "gigazine",
    siteName: "GIGAZINE",
    category: "IT",
    rssUrl: "https://gigazine.net/news/rss_2.0/",
  },
  {
    id: "impress-watch",
    siteName: "Impress Watch",
    category: "IT",
    rssUrl: "https://www.watch.impress.co.jp/data/rss/1.0/ipw/feed.rdf",
  },
  // ゲーム
  {
    id: "famitsu",
    siteName: "AUTOMATON",
    category: "ゲーム",
    rssUrl: "https://automaton-media.com/feed/",
  },
  {
    id: "4gamer",
    siteName: "4Gamer.net",
    category: "ゲーム",
    rssUrl: "https://www.4gamer.net/rss/index.xml",
  },
  {
    id: "dengeki",
    siteName: "Game Watch",
    category: "ゲーム",
    rssUrl: "https://game.watch.impress.co.jp/data/rss/1.0/gmw/feed.rdf",
  },
  {
    id: "denfami",
    siteName: "電ファミニコゲーマー",
    category: "ゲーム",
    rssUrl: "https://news.denfaminicogamer.jp/feed",
  },
  // Google News（カテゴリ別・最大100件）
  {
    id: "gnews-domestic",
    siteName: "Google ニュース",
    category: "国内",
    rssUrl: "https://news.google.com/rss/search?q=%E6%97%A5%E6%9C%AC+%E6%94%BF%E6%B2%BB+%E7%A4%BE%E4%BC%9A&hl=ja&gl=JP&ceid=JP:ja",
  },
  {
    id: "gnews-world",
    siteName: "Google ニュース",
    category: "国際",
    rssUrl: "https://news.google.com/rss/search?q=%E5%9B%BD%E9%9A%9B+%E6%B5%B7%E5%A4%96+%E3%83%8B%E3%83%A5%E3%83%BC%E3%82%B9&hl=ja&gl=JP&ceid=JP:ja",
  },
  {
    id: "gnews-economy",
    siteName: "Google ニュース",
    category: "経済",
    rssUrl: "https://news.google.com/rss/search?q=%E7%B5%8C%E6%B8%88+%E6%A0%AA%E5%BC%8F+%E9%87%91%E8%9E%8D&hl=ja&gl=JP&ceid=JP:ja",
  },
  {
    id: "gnews-tech",
    siteName: "Google ニュース",
    category: "テクノロジー",
    rssUrl: "https://news.google.com/rss/search?q=%E3%83%86%E3%82%AF%E3%83%8E%E3%83%AD%E3%82%B8%E3%83%BC+AI+%E6%8A%80%E8%A1%93&hl=ja&gl=JP&ceid=JP:ja",
  },
  {
    id: "gnews-it",
    siteName: "Google ニュース",
    category: "IT",
    rssUrl: "https://news.google.com/rss/search?q=IT+%E3%82%B9%E3%83%9E%E3%83%BC%E3%83%88%E3%83%95%E3%82%A9%E3%83%B3+%E3%82%A2%E3%83%97%E3%83%AA&hl=ja&gl=JP&ceid=JP:ja",
  },
  {
    id: "gnews-game",
    siteName: "Google ニュース",
    category: "ゲーム",
    rssUrl: "https://news.google.com/rss/search?q=%E3%82%B2%E3%83%BC%E3%83%A0+%E3%82%B2%E3%83%BC%E3%83%9F%E3%83%B3%E3%82%B0&hl=ja&gl=JP&ceid=JP:ja",
  },
  {
    id: "gnews-sports",
    siteName: "Google ニュース",
    category: "スポーツ",
    rssUrl: "https://news.google.com/rss/search?q=%E3%82%B9%E3%83%9D%E3%83%BC%E3%83%84&hl=ja&gl=JP&ceid=JP:ja",
  },
];

export const MOCK_NEWS_ITEMS: NewsItem[] = [
  // NHK 国内
  {
    id: "nhk-d-1",
    sourceId: "nhk-domestic",
    title: "首相、物価高騰対策の緊急パッケージを発表",
    imageUrl: "https://picsum.photos/seed/nhk-d-1/800/400",
    description:
      "政府は18日、物価高騰に対応するための緊急経済対策パッケージを発表しました。電気・ガス代の補助を今秋まで延長するほか、低所得者世帯への給付金を実施する方向で調整を進めます。首相は記者会見で「国民の生活を守るため全力を尽くす」と述べ、与野党からは早期の国会審議を求める声があがっています。対策総額は約3.5兆円規模になる見通しです。",
    pubDate: "2026-05-18T09:15:00+09:00",
    link: "https://www3.nhk.or.jp/news/",
  },
  {
    id: "nhk-d-2",
    sourceId: "nhk-domestic",
    title: "東京都知事選、主要候補者が出揃う",
    description:
      "7月12日に予定される東京都知事選に向け、主要政党の候補者が出揃いました。現職の小池知事は3選を目指して立候補を表明。対する野党側は統一候補を擁立する方針を固め、調整を進めています。争点は少子化対策・防災・AI産業誘致などが中心になる見込みです。",
    pubDate: "2026-05-17T14:30:00+09:00",
    link: "https://www3.nhk.or.jp/news/",
  },
  {
    id: "nhk-d-3",
    sourceId: "nhk-domestic",
    title: "新幹線延伸、北陸ルート最終決定へ　与党が調整",
    description:
      "北陸新幹線の敦賀以西ルートをめぐり、与党プロジェクトチームは小浜・京都ルートを軸に最終調整に入ったことが分かりました。2031年の大阪延伸を目指し、年内に着工方針を決定する見通しです。地元自治体からは工事中の観光・地域振興策を求める声も上がっています。",
    pubDate: "2026-05-17T11:00:00+09:00",
    link: "https://www3.nhk.or.jp/news/",
  },
  // NHK 国際
  {
    id: "nhk-i-1",
    sourceId: "nhk-international",
    title: "米中首脳会談、台湾問題で鋭く対立",
    description:
      "アメリカのバイデン大統領と中国の習近平国家主席はスイスで会談し、台湾問題や南シナ海の軍事的緊張を巡り意見を交わしました。米側は現状変更に反対する立場を改めて強調し、中国側は内政干渉だと反発。経済・貿易分野では制裁の段階的緩和について引き続き協議することで一致しました。",
    pubDate: "2026-05-18T07:00:00+09:00",
    link: "https://www3.nhk.or.jp/news/",
  },
  {
    id: "nhk-i-2",
    sourceId: "nhk-international",
    title: "ウクライナ停戦交渉、欧州各国が仲介へ",
    description:
      "ウクライナとロシアの停戦に向けた交渉に向け、フランスとドイツを中心とする欧州主要国が仲介役を担う枠組みが固まりつつあります。ゼレンスキー大統領は「領土の完全回復」を前提とする立場を崩していませんが、欧州側は「現実的な妥協点を探るべき」と促しています。",
    pubDate: "2026-05-17T20:00:00+09:00",
    link: "https://www3.nhk.or.jp/news/",
  },
  {
    id: "nhk-i-3",
    sourceId: "nhk-international",
    title: "インド総選挙、モディ首相率いるBJPが第1党維持",
    description:
      "インドで実施された下院総選挙の開票が進み、ナレンドラ・モディ首相率いるインド人民党（BJP）が過半数を確保し、4期目の政権継続が確実となりました。ただし前回より議席を減らしており、連立協議の行方が注目されます。経済成長戦略や農業補助金政策が主な争点でした。",
    pubDate: "2026-05-17T08:00:00+09:00",
    link: "https://www3.nhk.or.jp/news/",
  },
  // NHK 経済
  {
    id: "nhk-e-1",
    sourceId: "nhk-economy",
    title: "日銀、追加利上げを決定　政策金利0.75%に",
    imageUrl: "https://picsum.photos/seed/nhk-e-1/800/400",
    description:
      "日本銀行は18日の金融政策決定会合で、政策金利を0.5%から0.75%に引き上げることを決定しました。賃金と物価の好循環が続いていると判断したためです。植田総裁は会見で「経済・物価は概ね見通し通りに推移している」と述べました。市場では年内にさらに1回の利上げを予想する見方も出ており、円相場は一時144円台まで上昇しました。",
    pubDate: "2026-05-18T14:00:00+09:00",
    link: "https://www3.nhk.or.jp/news/",
  },
  {
    id: "nhk-e-2",
    sourceId: "nhk-economy",
    title: "4月消費者物価、前年比2.8%上昇",
    description:
      "総務省が発表した4月の消費者物価指数は、生鮮食品を除いたコアCPIが前年同月比2.8%上昇しました。エネルギー価格の下落が一服する一方、食料品や外食費の上昇が続いています。日銀の物価目標2%を9か月連続で上回っており、追加利上げの根拠の一つとなっています。",
    pubDate: "2026-05-17T08:30:00+09:00",
    link: "https://www3.nhk.or.jp/news/",
  },
  // NHK スポーツ
  {
    id: "nhk-s-1",
    sourceId: "nhk-sports",
    title: "大谷翔平、今季20号本塁打　ドジャースが首位浮上",
    description:
      "MLB・ドジャースの大谷翔平選手は17日（日本時間18日）、マーリンズ戦で今季20号本塁打を放ちました。チームもこの試合を9対3で制し、ナ・リーグ西地区の首位に浮上しています。大谷選手は打率.312、打点60と二刀流の活躍が続いており、MVP候補の筆頭として注目を集めています。",
    pubDate: "2026-05-18T10:30:00+09:00",
    link: "https://www3.nhk.or.jp/sports/",
  },
  {
    id: "nhk-s-2",
    sourceId: "nhk-sports",
    title: "パリ五輪代表、サッカー日本代表メンバー発表",
    description:
      "日本サッカー協会は2028年ロサンゼルス五輪に向けたU-23日本代表メンバー18名を発表しました。欧州クラブ所属の選手を多く含む顔ぶれとなり、監督は「攻撃的なスタイルでメダルを目指す」と意気込みを語りました。",
    pubDate: "2026-05-17T15:00:00+09:00",
    link: "https://www3.nhk.or.jp/sports/",
  },
  // 朝日新聞 国内
  {
    id: "asahi-d-1",
    sourceId: "asahi-domestic",
    title: "少子化対策、児童手当を第3子から倍増へ　政府案",
    description:
      "政府は少子化対策の一環として、第3子以降の児童手当を現行の月3万円から6万円に倍増する方向で検討に入りました。2027年度からの実施を目指しており、財源は社会保険料の一部を充当する案が有力です。野党や経済界からは財源の透明性を求める声が上がっています。",
    pubDate: "2026-05-18T06:00:00+09:00",
    link: "https://www.asahi.com/",
  },
  {
    id: "asahi-d-2",
    sourceId: "asahi-domestic",
    title: "能登復興、仮設住宅撤去めぐり住民と県が対立",
    description:
      "2024年の能登半島地震から2年が経過するなか、石川県が仮設住宅の撤去スケジュールを示したことに対し、住民からは「復興住宅の整備が追いついていない」と反発の声が上がっています。県は個別相談に応じる方針を示しましたが、解決策の見通しは立っていません。",
    pubDate: "2026-05-17T10:00:00+09:00",
    link: "https://www.asahi.com/",
  },
  // 朝日新聞 国際
  {
    id: "asahi-i-1",
    sourceId: "asahi-international",
    title: "ガザ停戦合意、国連安保理で採択",
    description:
      "国連安全保障理事会は17日、ガザ地区での恒久停戦と人道支援の全面解禁を求める決議案を採択しました。米国が拒否権を行使せず賛成に回ったことで採択が実現し、イスラエル・ハマス双方に対して即時停戦への対応を求めました。ただし具体的な履行手続きは今後の交渉に委ねられています。",
    pubDate: "2026-05-18T05:00:00+09:00",
    link: "https://www.asahi.com/",
  },
  // 日本経済新聞 経済
  {
    id: "nikkei-e-1",
    sourceId: "nikkei-economy",
    title: "トヨタ、EV新工場を国内に建設　投資額3000億円",
    imageUrl: "https://picsum.photos/seed/nikkei-e-1/800/400",
    description:
      "トヨタ自動車は2028年稼働を目標に、愛知県豊田市に電気自動車専用の新工場を建設すると発表しました。投資総額は約3000億円で、年間生産能力は30万台を予定しています。次世代全固体電池搭載モデルを中心に生産し、国内EV市場の拡大と雇用創出に貢献する方針です。",
    pubDate: "2026-05-18T07:00:00+09:00",
    link: "https://www.nikkei.com/",
  },
  {
    id: "nikkei-e-2",
    sourceId: "nikkei-economy",
    title: "半導体ラピダス、量産ライン試験稼働を前倒し",
    description:
      "国産半導体の製造を目指すラピダスは、2nm（ナノメートル）世代の半導体量産ラインの試験稼働を当初計画より半年前倒しする方針を固めました。北海道千歳市の工場建設は順調に進んでおり、政府の補助金と民間投資合計で約3兆円が投じられています。量産開始は2027年末を目指します。",
    pubDate: "2026-05-17T09:00:00+09:00",
    link: "https://www.nikkei.com/",
  },
  {
    id: "nikkei-e-3",
    sourceId: "nikkei-economy",
    title: "日経平均株価、4万5000円台を回復",
    description:
      "18日の東京株式市場で日経平均株価は前日比520円高の4万5280円で引け、約3か月ぶりに4万5000円台を回復しました。日銀の追加利上げが決定されたものの、円高の進行が限定的で輸出関連株を中心に買いが集まりました。米国市場での半導体株上昇も追い風となっています。",
    pubDate: "2026-05-18T15:30:00+09:00",
    link: "https://www.nikkei.com/",
  },
  // TechCrunch Japan テクノロジー
  {
    id: "tc-1",
    sourceId: "techcrunch-jp",
    title: "OpenAI、新モデル「GPT-6」を正式発表　推論能力が大幅向上",
    imageUrl: "https://picsum.photos/seed/tc-1/800/400",
    description:
      "OpenAIは17日、最新の大規模言語モデル「GPT-6」を正式に発表しました。数学・科学分野の推論能力が前世代比で約3倍向上したとされ、コード生成精度も大きく改善されています。マルチモーダル処理では動画の理解・生成にも対応し、API経由での利用は来月より順次開始予定です。月額課金と従量課金の2プランが提供されます。",
    pubDate: "2026-05-18T10:00:00+09:00",
    link: "https://jp.techcrunch.com/",
  },
  {
    id: "tc-2",
    sourceId: "techcrunch-jp",
    title: "Anthropic、Claudeの音声通話機能をベータ公開",
    description:
      "AIスタートアップのAnthropicは、会話型AIアシスタント「Claude」に音声通話機能を追加し、ベータ版を公開しました。スマートフォンアプリから直接音声で会話できるほか、会議の議事録自動生成にも対応します。月額20ドルのPROプラン加入者を対象に先行提供し、一般提供は夏を予定しています。",
    pubDate: "2026-05-17T13:00:00+09:00",
    link: "https://jp.techcrunch.com/",
  },
  {
    id: "tc-3",
    sourceId: "techcrunch-jp",
    title: "ソフトバンク、国内AIデータセンター投資を1兆円規模に拡大",
    description:
      "ソフトバンクグループは、国内のAIインフラ整備に向けたデータセンター投資を今後3年間で1兆円規模に拡大すると発表しました。北海道・九州を含む4か所に大型施設を新設し、主に生成AIの学習・推論に特化したGPUクラスターを整備します。再生可能エネルギーの活用も積極的に進める方針です。",
    pubDate: "2026-05-17T08:00:00+09:00",
    link: "https://jp.techcrunch.com/",
  },
  // Yahoo!ニュース 国内
  {
    id: "yahoo-d-1",
    sourceId: "yahoo-domestic",
    title: "政府、マイナンバーカード活用の医療DX推進法案を閣議決定",
    description:
      "政府は18日、マイナンバーカードを活用した医療DX（デジタルトランスフォーメーション）推進法案を閣議決定しました。2027年度を目標に全国の医療機関で電子処方箋を標準化し、患者の同意のもと医療情報を一元管理できる仕組みを構築します。デジタル庁が司令塔役を担い、関係省庁が連携して進めます。",
    pubDate: "2026-05-18T10:00:00+09:00",
    link: "https://news.yahoo.co.jp/",
  },
  {
    id: "yahoo-d-2",
    sourceId: "yahoo-domestic",
    title: "関東甲信越で今年初の真夏日　東京都心で32度記録",
    description:
      "気象庁によると、18日の関東甲信越地方は高気圧に覆われて気温が上昇し、東京都心で今年初めて30度以上の真夏日となりました。最高気温は32.1度を記録し、5月中旬としては過去10年で最高水準です。熱中症への警戒を呼びかけており、各地でスポット冷却施設が開放されています。",
    pubDate: "2026-05-18T14:20:00+09:00",
    link: "https://news.yahoo.co.jp/",
  },
  // Yahoo!ニュース 国際
  {
    id: "yahoo-i-1",
    sourceId: "yahoo-international",
    title: "ブラジル大統領、アマゾン保護区の拡大を宣言",
    description:
      "ブラジルのルーラ大統領は17日、アマゾン熱帯雨林の保護区を現行比30%拡大すると宣言しました。違法採掘や農地転換による森林破壊を食い止めるため、衛星監視システムの強化と厳罰化を組み合わせた新たな政策パッケージを発表。EU・米国との環境外交強化も同時に進める方針です。",
    pubDate: "2026-05-17T22:00:00+09:00",
    link: "https://news.yahoo.co.jp/",
  },
  // Yahoo!ニュース 経済
  {
    id: "yahoo-e-1",
    sourceId: "yahoo-economy",
    title: "円相場、144円台後半に上昇　日銀利上げ受け",
    description:
      "18日の東京外国為替市場で円相場は1ドル＝144円台後半まで上昇しました。日本銀行が同日の政策決定会合で追加利上げを決定したことを受け、日米金利差縮小を見込んだ円買いが進みました。輸出企業の株価には下押し圧力がかかっていますが、輸入物価の低下を通じた消費改善への期待も広がっています。",
    pubDate: "2026-05-18T16:00:00+09:00",
    link: "https://news.yahoo.co.jp/",
  },
  // Yahoo!ニュース テクノロジー
  {
    id: "yahoo-t-1",
    sourceId: "yahoo-technology",
    title: "生成AI利用、国内企業の導入率が初めて50%超え　調査",
    description:
      "民間調査機関の調査によると、国内企業における生成AI（人工知能）の業務利用率が初めて50%を超えたことが分かりました。特に文書作成・要約・コード生成の用途での活用が急増しています。一方でセキュリティリスクへの懸念からガイドラインを整備していない企業も6割以上に上り、課題も浮き彫りになっています。",
    pubDate: "2026-05-18T09:00:00+09:00",
    link: "https://news.yahoo.co.jp/",
  },
  // ITmedia NEWS
  {
    id: "itmedia-1",
    sourceId: "itmedia-news",
    title: "Microsoftが「Windows 12」を正式発表　AI機能をOS全体に統合",
    description:
      "Microsoftは17日、次世代OS「Windows 12」を正式に発表しました。Copilot AIがOSのコアに統合され、音声・テキスト・画像でシームレスに操作できる新UXが特徴です。検索・ファイル整理・会議の文字起こしなどが自動化され、最小要件はメモリ16GBに引き上げられます。2027年初頭に一般提供開始予定です。",
    pubDate: "2026-05-18T11:00:00+09:00",
    link: "https://www.itmedia.co.jp/news/",
  },
  {
    id: "itmedia-2",
    sourceId: "itmedia-news",
    title: "Googleフォト、AIによる自動動画生成機能を日本でも提供開始",
    description:
      "Googleは、写真管理アプリ「Googleフォト」の新機能「Memories Movie」の日本語対応を開始しました。保存された写真・動画をAIが自動で選別し、BGM付きのショートムービーを生成します。ナレーションのカスタマイズや公開範囲の設定も可能で、Pixelスマートフォンでは4K出力にも対応します。",
    pubDate: "2026-05-17T10:30:00+09:00",
    link: "https://www.itmedia.co.jp/news/",
  },
  {
    id: "itmedia-3",
    sourceId: "itmedia-news",
    title: "サイバー攻撃の国内被害額、過去最大の2300億円に　警察庁調査",
    description:
      "警察庁が公表した2025年度のサイバー攻撃被害状況によると、国内企業・機関への被害総額が過去最大の約2300億円に達したことが分かりました。ランサムウェア被害が前年比1.6倍に増加しており、中小企業を狙った標的型攻撃が急増しています。政府は来月、官民連携のサイバー防衛センター設立を発表する予定です。",
    pubDate: "2026-05-17T14:00:00+09:00",
    link: "https://www.itmedia.co.jp/news/",
  },
  // GIGAZINE
  {
    id: "gigazine-1",
    sourceId: "gigazine",
    title: "本当に「頭がよくなる」のか？ブレインコンピューターインターフェースの最前線",
    description:
      "Neuralink・Synchron・Precision Neuroscienceらが競うBCI（脳-コンピューター接続）市場が急拡大しています。麻痺患者のコミュニケーション支援から、健常者の記憶増強・集中力向上まで、用途は広がり続けています。倫理的課題として「神経プライバシー」の概念が浮上しており、各国で規制整備の議論が始まっています。",
    pubDate: "2026-05-18T08:00:00+09:00",
    link: "https://gigazine.net/",
  },
  {
    id: "gigazine-2",
    sourceId: "gigazine",
    title: "OpenStreetMapのデータをAIで3D都市モデルに変換するツールが登場",
    description:
      "オープンソースコミュニティが、OpenStreetMapの地図データをもとにリアルタイムで3D都市モデルを生成するツール「OSM3D-Gen」を公開しました。建物の高さ推定・植生の自動配置・照明シミュレーションに対応しており、都市計画・ゲーム開発・VRコンテンツ制作への応用が期待されています。",
    pubDate: "2026-05-17T12:00:00+09:00",
    link: "https://gigazine.net/",
  },
  // Impress Watch
  {
    id: "impress-1",
    sourceId: "impress-watch",
    title: "NVIDIA「GeForce RTX 6090」発表　VRAM 48GB・性能は前世代比2.4倍",
    imageUrl: "https://picsum.photos/seed/impress-1/800/400",
    description:
      "NVIDIAは新世代GPU「GeForce RTX 6090」を発表しました。Blackwell Next世代アーキテクチャを採用し、VRAM容量は48GBに拡大。4K/240fps・8K/120fpsのゲームプレイに加え、ローカルでの大規模AI推論も想定した設計です。参考価格は約30万円で、6月末より順次発売予定です。",
    pubDate: "2026-05-18T02:00:00+09:00",
    link: "https://pc.watch.impress.co.jp/",
  },
  {
    id: "impress-2",
    sourceId: "impress-watch",
    title: "Snapdragon X Elite搭載の国内向けWindowsノートが続々登場　各社比較",
    description:
      "Qualcomm製のAI PC向けSoC「Snapdragon X Elite」を搭載したWindowsラップトップが、富士通・NEC・レノボ・Dellから相次いで発売されます。バッテリー駆動30時間超・薄型軽量・AI処理性能が特徴で、従来のIntel/AMDモデルとの性能・価格・互換性をまとめました。",
    pubDate: "2026-05-17T09:00:00+09:00",
    link: "https://pc.watch.impress.co.jp/",
  },
  // ファミ通.com
  {
    id: "famitsu-1",
    sourceId: "famitsu",
    title: "任天堂「Nintendo Switch 2」、6月5日発売決定　価格は49,980円",
    imageUrl: "https://picsum.photos/seed/famitsu-1/800/400",
    description:
      "任天堂は、次世代据え置き・携帯ゲーム機「Nintendo Switch 2」を6月5日に発売すると正式に発表しました。価格は49,980円（税込）。8インチ有機ELディスプレイ・最大4K出力・新型Joy-Con「マグネット接続式」を採用。ローンチタイトルには「マリオカート ワールド」「ゼルダの伝説 エコーズ2」が予定されています。",
    pubDate: "2026-05-18T10:00:00+09:00",
    link: "https://www.famitsu.com/",
  },
  {
    id: "famitsu-2",
    sourceId: "famitsu",
    title: "「モンスターハンターワイルズ」DLC第1弾、5月27日配信　新モンスター3体追加",
    description:
      "カプコンは、2025年に発売されたアクションRPG「モンスターハンターワイルズ」の大型DLC第1弾「深淵の咆哮」を5月27日に配信すると発表しました。新フィールド「溶岩洞窟地帯」と新モンスター3体（グラビモスXX・ナルガクルガ亜種・テオ・テスカトル）が追加されます。価格は2,200円（税込）です。",
    pubDate: "2026-05-17T11:00:00+09:00",
    link: "https://www.famitsu.com/",
  },
  {
    id: "famitsu-3",
    sourceId: "famitsu",
    title: "「ファイナルファンタジーXVII」、2027年発売に向けた最新映像を公開",
    description:
      "スクウェア・エニックスは「ファイナルファンタジーXVII」の最新トレーラーをState of Play内で公開しました。舞台は完全新規の世界で、主人公「アリア」が魔法と科学が融合した都市を旅する物語が描かれています。PS5・PC向けに2027年内発売予定で、日本語・英語ほか12言語に対応します。",
    pubDate: "2026-05-17T07:00:00+09:00",
    link: "https://www.famitsu.com/",
  },
  // 4Gamer.net
  {
    id: "4gamer-1",
    sourceId: "4gamer",
    title: "Valve「Steam Deck 2」スペック詳細が判明　AMD「Strix Halo」採用で大幅性能向上",
    description:
      "Valveの次世代携帯ゲーミングPC「Steam Deck 2」のスペック詳細がリーク情報と公式認可レビューにより明らかになりました。AMDの「Strix Halo」APUを採用し、現行機比で約3倍のGPU性能を実現。7インチOLED・RAM 32GB・SSD 512GB（最大1TB）を標準構成とし、価格は約7万円台が予想されています。",
    pubDate: "2026-05-18T09:30:00+09:00",
    link: "https://www.4gamer.net/",
  },
  {
    id: "4gamer-2",
    sourceId: "4gamer",
    title: "「Elden Ring」フロム・ソフトウェアの新作RPGが正式発表",
    description:
      "フロム・ソフトウェアとバンダイナムコエンターテインメントは、新作アクションRPGのティザートレーラーを公開しました。「エルデンリング」に続く新IPとみられ、東洋と西洋の神話を融合した世界観が示唆されています。対応プラットフォームはPS5・Xbox Series X|S・PCで、詳細は今夏の「Tokyo Game Show 2026」で発表予定です。",
    pubDate: "2026-05-17T20:00:00+09:00",
    link: "https://www.4gamer.net/",
  },
  // 電撃オンライン
  {
    id: "dengeki-1",
    sourceId: "dengeki",
    title: "「ブルーアーカイブ」2周年記念イベント開催　限定キャラ「ホシノ（水着）」登場",
    description:
      "Yostarがサービスする「ブルーアーカイブ」で、2周年を記念した大型イベント「夏の終わりのキヴォトス」が5月20日より開催されます。イベント限定キャラとして「ホシノ（水着）」が登場するほか、過去のストーリーを振り返る特設コンテンツや豪華ログインボーナスが用意されています。",
    pubDate: "2026-05-18T12:00:00+09:00",
    link: "https://dengekionline.com/",
  },
  {
    id: "dengeki-2",
    sourceId: "dengeki",
    title: "「勇者パーティーを追放されたビーストテイマー」TVアニメ第2期、2026年秋放送決定",
    description:
      "人気ライトノベル原作のTVアニメ「勇者パーティーを追放されたビーストテイマー」第2期が2026年秋クールに放送決定しました。制作はJ.C.STAFF、監督は引き続き田中雄一氏が担当します。原作の「聖域編」をベースとした全13話構成となる予定で、主要キャスト陣も続投します。",
    pubDate: "2026-05-17T16:00:00+09:00",
    link: "https://dengekionline.com/",
  },
  // Yahoo!ニュース スポーツ
  {
    id: "yahoo-s-1",
    sourceId: "yahoo-sports",
    title: "なでしこジャパン、W杯アジア最終予選で首位通過",
    description:
      "サッカー女子日本代表（なでしこジャパン）は17日、2027年女子W杯アジア最終予選の最終節で韓国と2対0で勝利し、グループ首位で本大会出場を決めました。得点王に輝いた長谷川唯選手は「チーム全員で勝ち取った切符。本大会でも頂点を目指す」とコメントしました。",
    pubDate: "2026-05-17T23:30:00+09:00",
    link: "https://news.yahoo.co.jp/",
  },
];
