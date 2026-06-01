const BOOKS = [
  {
    id: 1,
    title: "コンビニ人間",
    author: "村田沙耶香",
    publisher: "文藝春秋",
    year: 2016,
    isbn: "978-4-16-390533-4",
    tags: ["小説", "現代文学", "芥川賞", "日本文学"],
    comment: "コンビニでアルバイトを続ける36歳の女性・古倉恵子。社会の「普通」に馴染めない彼女の視点から、現代社会の同調圧力をユーモラスに描く芥川賞受賞作。",
    cover: "#B5D4F4",
    coverLabel: "コンビニ\n人間"
  },
  {
    id: 2,
    title: "嫌われる勇気",
    author: "岸見一郎 / 古賀史健",
    publisher: "ダイヤモンド社",
    year: 2013,
    isbn: "978-4-478-02581-0",
    tags: ["自己啓発", "心理学", "哲学", "アドラー"],
    comment: "哲人と青年の対話形式で綴るアドラー心理学の入門書。「すべての悩みは対人関係の悩みである」という核心から、自由に生きるための勇気を説く。",
    cover: "#FAEEDA",
    coverLabel: "嫌われる\n勇気"
  },
  {
    id: 3,
    title: "1Q84",
    author: "村上春樹",
    publisher: "新潮社",
    year: 2009,
    isbn: "978-4-10-353441-0",
    tags: ["小説", "日本文学", "SF", "ミステリ"],
    comment: "1984年、東京。ふたつの月が浮かぶ世界「1Q84」。青豆と天吾、ふたりの主人公が交差していく壮大な愛と謎の物語。",
    cover: "#EEEDFE",
    coverLabel: "1Q84"
  },
  {
    id: 4,
    title: "サピエンス全史",
    author: "ユヴァル・ノア・ハラリ",
    publisher: "河出書房新社",
    year: 2016,
    isbn: "978-4-309-22671-7",
    tags: ["ノンフィクション", "歴史", "人類学", "科学"],
    comment: "ホモ・サピエンスはいかにして地球の支配者となったのか。認知革命・農業革命・科学革命の三段階から人類の歴史を鮮やかに描き出す世界的ベストセラー。",
    cover: "#E1F5EE",
    coverLabel: "サピエンス\n全史"
  },
  {
    id: 5,
    title: "夜と霧",
    author: "ヴィクトール・E・フランクル",
    publisher: "みすず書房",
    year: 1956,
    isbn: "978-4-622-03929-2",
    tags: ["ノンフィクション", "心理学", "哲学", "古典"],
    comment: "ナチスの強制収容所を生き延びた精神科医による魂の記録。極限状態でも人間は生きる意味を見出せる——ロングセラーとして読み継がれる不朽の名著。",
    cover: "#F1EFE8",
    coverLabel: "夜と霧"
  },
  {
    id: 6,
    title: "ハリー・ポッターと賢者の石",
    author: "J.K.ローリング",
    publisher: "静山社",
    year: 1999,
    isbn: "978-4-915512-35-2",
    tags: ["小説", "ファンタジー", "海外文学", "冒険"],
    comment: "魔法使いの少年ハリーが魔法学校ホグワーツで友情と勇気を育む物語。世界中で愛され続けるファンタジーの金字塔。子供から大人まで楽しめる。",
    cover: "#FBEAF0",
    coverLabel: "ハリー\nポッター"
  },
  {
    id: 7,
    title: "ゼロ・トゥ・ワン",
    author: "ピーター・ティール",
    publisher: "NHK出版",
    year: 2014,
    isbn: "978-4-14-081570-3",
    tags: ["ビジネス", "自己啓発", "スタートアップ", "テクノロジー"],
    comment: "PayPal創業者ピーター・ティールによる起業論。「競争を避けよ」「秘密を持て」——誰も気づいていない真実から出発する0→1のイノベーション哲学。",
    cover: "#E6F1FB",
    coverLabel: "ZERO\nto ONE"
  },
  {
    id: 8,
    title: "むかしむかしあるところに、死体がありました。",
    author: "青柳碧人",
    publisher: "双葉社",
    year: 2019,
    isbn: "978-4-575-24244-3",
    tags: ["小説", "ミステリ", "日本文学", "短編"],
    comment: "桃太郎、シンデレラ、かちかち山……おなじみの昔話の世界で起きる不可解な事件を論理的に解き明かす、ユニークな本格ミステリ短編集。",
    cover: "#FAECE7",
    coverLabel: "むかしむかし\n死体が…"
  },
  {
    id: 9,
    title: "82年生まれ、キム・ジヨン",
    author: "チョ・ナムジュ",
    publisher: "筑摩書房",
    year: 2018,
    isbn: "978-4-480-83565-5",
    tags: ["小説", "海外文学", "フェミニズム", "現代文学"],
    comment: "韓国で社会現象を巻き起こした小説。平凡な女性キム・ジヨンの半生を通じて、社会に埋め込まれたジェンダー不平等を静かに、しかし力強く告発する。",
    cover: "#EAF3DE",
    coverLabel: "キム・\nジヨン"
  },
  {
    id: 10,
    title: "思考の整理学",
    author: "外山滋比古",
    publisher: "筑摩書房",
    year: 1986,
    isbn: "978-4-480-02008-1",
    tags: ["自己啓発", "哲学", "古典", "思考法"],
    comment: "「東大・京大生が最も読んだ本」として知られるロングセラー。グライダー型ではなく飛行機型の思考を——自分の頭で考え、アイデアを育てるためのヒント集。",
    cover: "#CECBF6",
    coverLabel: "思考の\n整理学"
  },
  {
    id: 11,
    title: "騎士団長殺し",
    author: "村上春樹",
    publisher: "新潮社",
    year: 2017,
    isbn: "978-4-10-353481-6",
    tags: ["小説", "日本文学", "ファンタジー"],
    comment: "肖像画家の主人公が山中の家で謎の絵画を発見し、異界へと引き込まれていく。村上春樹が放つ渾身の長編。",
    cover: "#9FE1CB",
    coverLabel: "騎士団長\n殺し"
  },
  {
    id: 12,
    title: "人間失格",
    author: "太宰治",
    publisher: "新潮社",
    year: 1948,
    isbn: "978-4-10-100201-6",
    tags: ["小説", "日本文学", "古典", "純文学"],
    comment: "「恥の多い生涯を送って来ました」——太宰治の自伝的要素を持つ告白体小説。人間への恐怖と自己破壊を描いた日本文学の金字塔。",
    cover: "#D3D1C7",
    coverLabel: "人間失格"
  },
  {
    id: 13,
    title: "FACTFULNESS",
    author: "ハンス・ロスリング",
    publisher: "日経BP",
    year: 2019,
    isbn: "978-4-822-25816-2",
    tags: ["ノンフィクション", "科学", "データ", "思考法"],
    comment: "世界は思っているより良くなっている——10の本能的な思い込みを数字で覆す。ビル・ゲイツが絶賛した「世界を正しく見る」ための必読書。",
    cover: "#FAC775",
    coverLabel: "FACT\nFULNESS"
  },
  {
    id: 14,
    title: "ノルウェイの森",
    author: "村上春樹",
    publisher: "講談社",
    year: 1987,
    isbn: "978-4-06-183496-1",
    tags: ["小説", "日本文学", "恋愛", "青春"],
    comment: "喪失と再生の物語。1960年代末の東京を舞台に、青年ワタナベが愛する人たちと向き合いながら成長していく、村上春樹の代表作。",
    cover: "#F4C0D1",
    coverLabel: "ノルウェイ\nの森"
  },
  {
    id: 15,
    title: "デザインの骨格",
    author: "山中俊治",
    publisher: "日経BP",
    year: 2011,
    isbn: "978-4-822-24823-1",
    tags: ["デザイン", "アート", "ビジネス", "テクノロジー"],
    comment: "プロダクトデザイナー・山中俊治が語るデザインの本質。モノの「骨格」を見抜く目を養う、美しく実践的なデザイン思考の入門書。",
    cover: "#85B7EB",
    coverLabel: "デザインの\n骨格"
  }
];

const ALL_TAGS = [...new Set(BOOKS.flatMap(b => b.tags))].sort();

const SWIPE_BOOKS = BOOKS.slice(0, 10);

function getLikedBooks() {
  const ids = JSON.parse(localStorage.getItem('likedBooks') || '[]');
  return BOOKS.filter(b => ids.includes(b.id));
}

function isLiked(bookId) {
  const ids = JSON.parse(localStorage.getItem('likedBooks') || '[]');
  return ids.includes(bookId);
}

function toggleLike(bookId) {
  const ids = JSON.parse(localStorage.getItem('likedBooks') || '[]');
  const idx = ids.indexOf(bookId);
  if (idx === -1) {
    ids.push(bookId);
  } else {
    ids.splice(idx, 1);
  }
  localStorage.setItem('likedBooks', JSON.stringify(ids));
  return idx === -1;
}

function getRecommendations(likedIds, passedIds) {
  const liked = BOOKS.filter(b => likedIds.includes(b.id));
  const tagCounts = {};
  liked.forEach(b => b.tags.forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1; }));
  const usedIds = [...likedIds, ...passedIds];
  const scored = BOOKS.filter(b => !usedIds.includes(b.id)).map(b => {
    const score = b.tags.reduce((s, t) => s + (tagCounts[t] || 0), 0);
    return { ...b, score };
  });
  return scored.sort((a, b) => b.score - a.score).slice(0, 4);
}
