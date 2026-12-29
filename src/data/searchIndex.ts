import type { ChapterId, SearchCatalogEntry } from '../types/content';
import { CHAPTERS_META } from './chaptersMeta';

const CHAPTER_MANUAL_KEYWORDS: Record<ChapterId, string[]> = {
  ch1: [
    'モデル化',
    '運動方程式',
    'ラグランジュ',
    '等価質量',
    '等価剛性',
    '運動エネルギ',
    'ポテンシャルエネルギ',
    '散逸エネルギ',
    '剛体',
    'ばね',
    'ダンパ',
  ],
  ch2: [
    '1自由度',
    '自由振動',
    '不減衰',
    '減衰',
    '固有角振動数',
    '固有振動数',
    '特性方程式',
    '減衰比',
    '対数減衰率',
    '不足減衰',
    '臨界減衰',
    '過減衰',
  ],
  ch3: [
    '調和外力',
    '強制振動',
    '強制変位',
    '振幅倍率',
    '位相遅れ',
    '共振',
    '任意外力',
    'インパルス',
    'ステップ応答',
    'たたみ込み積分',
    '振動伝達率',
    '振動力の伝達',
  ],
  ch4: [
    '回転体',
    '回転軸',
    'ふれまわり',
    '危険速度',
    '偏心',
    '静不つり合い',
    '偶不つり合い',
    '動つり合わせ',
    '2面修正',
    'ダンカレー',
  ],
  ch5: [
    '2自由度',
    '自由振動',
    '行列形式',
    '振動数方程式',
    '固有モード',
    '直交性',
    '初期値問題',
    '連成',
  ],
  ch6: [
    '2自由度',
    '強制振動',
    '共振曲線',
    '反共振',
    '動吸振器',
    '定点理論',
    '最適同調',
    '最適減衰',
  ],
  ch7: [
    '一問一答',
    '重要用語',
    '基礎公式',
    '暗記',
    '演習モード',
    '定義',
    '単位',
  ],
};

function buildManualEntries(): SearchCatalogEntry[] {
  const entries: SearchCatalogEntry[] = [];
  for (const ch of CHAPTERS_META) {
    for (const item of ch.toc.manualItems) {
      entries.push({
        id: item.id,
        chapterId: ch.id,
        chapterLabel: ch.numberLabel,
        chapterShortTitle: ch.shortTitle ?? ch.title,
        badgeBgClass: ch.badgeBgClass,
        numberLabel: item.shortLabel,
        title: item.label,
        kind: 'manual',
        tags: ['解法マニュアル'],
        keywords: [
          ch.title,
          ch.subtitle,
          item.label,
          item.shortLabel,
          ...CHAPTER_MANUAL_KEYWORDS[ch.id],
        ],
        isReviewable: false,
      });
    }
  }
  return entries;
}

/**
 * 全章横断インクリメンタル検索 ＆ 復習リスト用カタログ
 * 問題・一問一答カードを追加したら、必ずここにもエントリを追加してください。
 */
export const SEARCH_CATALOG: SearchCatalogEntry[] = [
  ...buildManualEntries(),
  {
    id: 'q1-1',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    numberLabel: '中間 問1-1',
    title: '建物の屋根の揺れの力学モデル化',
    kind: 'problem',
    tags: ['モデル化', '作図'],
    keywords: ['屋根の揺れ', '建物', '柱', '壁', 'ばね', 'ダンパ', '並列', 'モデル図'],
    isReviewable: true,
  },
  {
    id: 'q1-2',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    numberLabel: '中間 問1-2',
    title: '摩擦ダンパ付き1自由度系の運動方程式',
    kind: 'problem',
    tags: ['運動方程式', '摩擦ダンパ'],
    keywords: ['摩擦ダンパ', 'クーロン摩擦', 'sgn', '符号関数', 'F0', '運動方程式'],
    isReviewable: true,
  },
  {
    id: 'q1-3',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    numberLabel: '中間 問1-3',
    title: '転がり円板Aと滑車・おもりBの等価質量',
    kind: 'problem',
    tags: ['等価質量', '拘束条件', '転がり'],
    keywords: ['滑車', '円板', 'おもり', '転がり', '等価質量', '運動エネルギ', '慣性モーメント'],
    isReviewable: true,
  },
  {
    id: 'q1-4',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    numberLabel: '中間 問1-4',
    title: '中心下方aにばね接続された転がり円柱',
    kind: 'problem',
    tags: ['等価質量', '等価剛性', '転がり'],
    keywords: ['円柱', '転がり', '等価質量', '等価剛性', '弾性エネルギ', '3/2m'],
    isReviewable: true,
  },
  {
    id: 'q1-5',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    numberLabel: '中間 問1-5',
    title: '回転ジョイント固定の円板と滑らかな床の物体',
    kind: 'problem',
    tags: ['等価質量', '等価剛性', '回転固定'],
    keywords: ['回転ジョイント', '円板', 'ひも', '等価質量', '等価剛性', '3m', '5k'],
    isReviewable: true,
  },
  {
    id: 'q1-6',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    numberLabel: '中間 問1-6',
    title: '段差のある床上の2つの転がり円柱A・B',
    kind: 'problem',
    tags: ['等価剛性', '等価質量', '連成拘束'],
    keywords: ['段差', '2つの円柱', '転がり', '等価剛性', '等価質量', '7/3k', '19/2m'],
    isReviewable: true,
  },
  {
    id: 'q1-7',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    numberLabel: '中間 問1-7',
    title: '天井ばね・左壁ダッシュポット付き転がり円板',
    kind: 'problem',
    tags: ['運動方程式', '散逸エネルギ', 'ラグランジュ'],
    keywords: ['ダッシュポット', '散逸エネルギ', 'ラグランジュ', '転がり円板', '天井ばね'],
    isReviewable: true,
  },
  {
    id: 'q1-8',
    chapterId: 'ch1',
    chapterLabel: '第1章',
    chapterShortTitle: 'モデル化',
    badgeBgClass: 'bg-navy-800',
    numberLabel: '中間 問1-8',
    title: '3小球・棒・3ばねによる3自由度系の運動方程式',
    kind: 'problem',
    tags: ['多自由度', 'ラグランジュ', '内分点'],
    keywords: ['3小球', '内分点', '3自由度', 'ラグランジュ', 'ポテンシャルエネルギ', 'x2', 'x3'],
    isReviewable: true,
  },
  // 第2章（1自由度系の自由振動）
  {
    id: 'q2-1', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-1', title: '逆回転ローラ上の板の摩擦による単振動', kind: 'problem',
    tags: ['運動方程式', '動摩擦', '固有角振動数'], keywords: ['ローラ', '動摩擦', '垂直抗力', '単振動', '固有角振動数', 'μg/a'], isReviewable: true,
  },
  {
    id: 'q2-2', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-2', title: '滑車経由の鉛直ばねと縁ばねを持つ転がり円板', kind: 'problem',
    tags: ['FBD', '等価質量', '等価剛性', 'ラグランジュ'], keywords: ['FBD', 'フリーボディ', 'ダランベール', '滑車', '転がり円板', 'ラグランジアン'], isReviewable: true,
  },
  {
    id: 'q2-3', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-3', title: 'ばねで支えた半球容器付き鉛直棒の安定条件と固有角振動数', kind: 'problem',
    tags: ['安定条件', 'ラグランジュ', '微小近似'], keywords: ['半球', '安定条件', '転がり', '倒れない', '固有角振動数'], isReviewable: true,
  },
  {
    id: 'q2-4', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-4', title: '斜面上を滑らずに転がるばね付き円柱の振動', kind: 'problem',
    tags: ['斜面転がり', 'ラグランジュ', '等価剛性'], keywords: ['斜面', '傾斜角', '円柱', '転がり', '等価剛性', '固有角振動数'], isReviewable: true,
  },
  {
    id: 'q2-5', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-5', title: '転がり円板Aと滑車吊り下げおもりBの固有角振動数', kind: 'problem',
    tags: ['等価剛性', '等価質量', '固有角振動数'], keywords: ['滑車', '円板', 'おもり', '等価質量', '等価剛性', '2m'], isReviewable: true,
  },
  {
    id: 'q2-6', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-6', title: 'L字型アーム先端の2質量とばね系の固有角振動数', kind: 'problem',
    tags: ['等価剛性', '等価質量', '微小回転'], keywords: ['L字アーム', '回転ジョイント', '等価質量', '等価剛性', '固有角振動数'], isReviewable: true,
  },
  {
    id: 'q2-7', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-7', title: '振幅比1/10から減衰比・減衰係数・減衰固有角振動数を算出', kind: 'problem',
    tags: ['数値計算', '対数減衰率', '単位注意'], keywords: ['対数減衰率', '振幅比', '1/10', '減衰比', '減衰係数', '減衰固有角振動数', 'Ns/m', 'rad/s'], isReviewable: true,
  },
  {
    id: 'q2-8', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-8', title: '並列減衰系とオフセット接続の転がり円板の減衰振動', kind: 'problem',
    tags: ['運動方程式', '減衰比', '減衰固有角振動数'], keywords: ['ダッシュポット', 'ストローク速度', '転がり円板', 'オフセット', '減衰比', '減衰固有角振動数'], isReviewable: true,
  },
  {
    id: 'q2-9', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-9', title: '水槽内で粘性抵抗を受ける単振り子の減衰固有角振動数', kind: 'problem',
    tags: ['単振り子', '減衰固有角振動数', '微小振動'], keywords: ['水槽', '単振り子', '粘性抵抗', '減衰固有角振動数'], isReviewable: true,
  },
  {
    id: 'q2-10', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-10', title: '回転棒のばね・ダンパ配置と入れ替え時の過減衰応答', kind: 'problem',
    tags: ['数値計算', '過減衰', '符号誤記注記'], keywords: ['回転棒', '入れ替え', '過減衰', '特性根', '変位応答', '14.78'], isReviewable: true,
  },
  {
    id: 'q2-11', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-11', title: '空気抵抗を受ける単振り子の減衰比と抵抗比例定数', kind: 'problem',
    tags: ['単振り子', '数値計算', '対数減衰率'], keywords: ['空気抵抗', '単振り子', '0.969', '対数減衰率', '減衰比'], isReviewable: true,
  },
  {
    id: 'q2-12', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-12', title: '観測された減衰自由振動波形からωnと減衰係数cを逆算', kind: 'problem',
    tags: ['係数比較', '逆問題', '不減衰固有角振動数'], keywords: ['係数比較', '逆問題', '波形', '初期速度', '不減衰固有角振動数'], isReviewable: true,
  },
  {
    id: 'q2-13', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-13', title: '過減衰・不足減衰・臨界減衰の3パターンの自由振動応答', kind: 'problem',
    tags: ['過減衰', '不足減衰', '臨界減衰', '数値計算'], keywords: ['過減衰', '不足減衰', '臨界減衰', '初期条件', '自由振動応答'], isReviewable: true,
  },
  {
    id: 'q2-14', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-14', title: '両壁並列のばね・ダンパ系の減衰自由振動応答', kind: 'problem',
    tags: ['並列合成', '数値計算', '不足減衰'], keywords: ['両壁', '並列合成', '169', '減衰比', '減衰固有角振動数', '変位応答'], isReviewable: true,
  },
  {
    id: 'q2-15', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-15', title: '回転棒と鉛直案内質量2mの連成振動系の運動方程式と減衰比', kind: 'problem',
    tags: ['ラグランジュ', '連成拘束', '減衰比'], keywords: ['回転棒', '2m', 'L/3', '散逸エネルギ', '減衰比', 'ラグランジュ'], isReviewable: true,
  },
  {
    id: 'q2-16', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '中間 問2-16', title: '支点で回転する長さ3lのてこリンク減衰振動系', kind: 'problem',
    tags: ['ラグランジュ', '散逸エネルギ', '減衰固有角振動数'], keywords: ['リンク', 'てこ', '3l', '散逸エネルギ', '減衰固有角振動数'], isReviewable: true,
  },
  {
    id: 'q2-17', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '期末 問1-1', title: 'ばね・ダンパで支えた倒立振子の安定条件と減衰比', kind: 'problem',
    tags: ['期末問題', '倒立振子', '安定条件'], keywords: ['倒立振子', '期末', '安定条件', '4mg/l', '減衰比', 'モーメント'], isReviewable: true,
  },
  {
    id: 'q2-18', chapterId: 'ch2', chapterLabel: '第2章', chapterShortTitle: '1自由度・自由', badgeBgClass: 'bg-blue-700',
    numberLabel: '期末 問1-2', title: 'ばね・ダンパのクッション付き物体の落下衝撃応答', kind: 'problem',
    tags: ['期末問題', '落下衝撃', '非同次方程式'], keywords: ['クッション', '落下', '期末', '衝撃応答', '√2gh', '非同次'], isReviewable: true,
  },
  // 第3章（1自由度系の強制振動・任意外力・振動伝達）
  {
    id: 'q3-1', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-1', title: '2つのばねで挟まれた系の強制変位応答', kind: 'problem',
    tags: ['調和外力', '強制変位', '不減衰'], keywords: ['k1', 'k2', '強制変位', 'X0', '不減衰', '振幅'], isReviewable: true,
  },
  {
    id: 'q3-2', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-2', title: '天井ダンパ強制変位と振幅制限の減衰係数条件', kind: 'problem',
    tags: ['強制変位', 'ダッシュポット', '数値計算'], keywords: ['天井', 'ダッシュポット', '4/5', '減衰係数', '400'], isReviewable: true,
  },
  {
    id: 'q3-3', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-3', title: '並列ばね・ダンパ＋強制変位系の応答と最大振幅', kind: 'problem',
    tags: ['調和外力', '強制変位', '最大振幅'], keywords: ['平方完成', '最大振幅', 'A0', '2k', '強制振動解', '位相差'], isReviewable: true,
  },
  {
    id: 'q3-4', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-4', title: '減衰1自由度系の固有値・共振振動数・最大振幅', kind: 'problem',
    tags: ['調和外力', '共振', '数値計算'], keywords: ['固有角振動数', '減衰比', '減衰固有角振動数', '共振', '最大振幅', '0.0346'], isReviewable: true,
  },
  {
    id: 'q3-5', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-5', title: '床振動計測装置（地震計モデル）の相対変位応答', kind: 'problem',
    tags: ['強制変位', '相対変位', '計測器'], keywords: ['地震計', 'ペン', '台', '相対変位', 'xr', '床振動', '慣性外力'], isReviewable: true,
  },
  {
    id: 'q3-6', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-6', title: '上下2ダンパ構成の天井強制変位応答と減衰条件', kind: 'problem',
    tags: ['強制変位', '2ダンパ', '原本誤記注意'], keywords: ['2ダンパ', '2c', '天井', '12.9', '15.7', '200', '400', '誤記'], isReviewable: true,
  },
  {
    id: 'q3-7', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-7', title: '定常振幅と減衰比からばね定数・共振振動数を逆算', kind: 'problem',
    tags: ['調和外力', '逆算', '数値計算'], keywords: ['ばね定数', '逆算', '減衰比0.5', '10√7', '√1.5', '振幅倍率'], isReviewable: true,
  },
  {
    id: 'q3-8', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-8', title: '不減衰・減衰時の振幅倍率からkとcを同定', kind: 'problem',
    tags: ['振幅倍率', '逆算', '数値計算'], keywords: ['振幅倍率', '4.0', '2.0', '48', '2√3', 'ダンパ追加'], isReviewable: true,
  },
  {
    id: 'q3-9', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問3-9', title: '正弦波状路面を一定速度で走行する1自由度系', kind: 'problem',
    tags: ['強制変位', '重ね合わせ', '振動伝達率'], keywords: ['正弦波路面', '波長', 'L', '速度V', '重ね合わせ', '振動伝達率'], isReviewable: true,
  },
  {
    id: 'q3-10', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問4-1', title: '不減衰1自由度系のハンマー衝撃応答（インパルス）', kind: 'problem',
    tags: ['インパルス', '不減衰', '初期値'], keywords: ['ハンマー', '衝撃', '力積D', 'インパルス', '初期速度', '不減衰'], isReviewable: true,
  },
  {
    id: 'q3-11', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問4-2', title: '減衰1自由度系のハンマー衝撃応答（不足減衰・過減衰）', kind: 'problem',
    tags: ['インパルス', '過減衰', '原本誤記注意'], keywords: ['ハンマー', '12Ns', '不足減衰', '過減衰', '見出し抜け', '符号'], isReviewable: true,
  },
  {
    id: 'q3-12', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問4-3', title: 'インパルス応答波形から減衰比・固有角振動数を同定', kind: 'problem',
    tags: ['対数減衰率', '減衰比', '数値計算'], keywords: ['インパルス応答', '対数減衰率', '95%', '2.00s', '0.0082', '3.1417'], isReviewable: true,
  },
  {
    id: 'q3-13', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問4-4', title: '不減衰1自由度系の方形波1波応答（デュアメル積分）', kind: 'problem',
    tags: ['任意外力', '方形波', 'デュアメル積分'], keywords: ['方形波', 'デュアメル積分', 'たたみ込み積分', 't1', '任意外力'], isReviewable: true,
  },
  {
    id: 'q3-14', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問4-5', title: '不減衰1自由度系の三角波1波応答（デュアメル積分）', kind: 'problem',
    tags: ['任意外力', '三角波', 'デュアメル積分'], keywords: ['三角波', 'デュアメル積分', '部分積分', '任意外力', 'T'], isReviewable: true,
  },
  {
    id: 'q3-15', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問4-6', title: '方形波終了後に物体が全く振動しない加振時間条件', kind: 'problem',
    tags: ['任意外力', 'ステップ波形', '原本誤記注意'], keywords: ['ステップ波形', '残留振動ゼロ', 'T1', '2nπ/ωn', '誤記'], isReviewable: true,
  },
  {
    id: 'q3-16', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問5-1', title: '不減衰系の床強制変位とばね伝達力', kind: 'problem',
    tags: ['振動伝達', '強制変位', '不減衰'], keywords: ['振動力', '床加振', 'ばねの伸び', '伝達力', '不減衰'], isReviewable: true,
  },
  {
    id: 'q3-17', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問5-2', title: 'ばね強制変位から左壁ダッシュポットへ伝わる力Ts', kind: 'problem',
    tags: ['振動伝達', '強制変位', '原本誤記注意'], keywords: ['Ts', 'ダッシュポット', 'ckhω', '分子k抜け', '誤記', '伝達力'], isReviewable: true,
  },
  {
    id: 'q3-18', chapterId: 'ch3', chapterLabel: '第3章', chapterShortTitle: '1自由度・強制', badgeBgClass: 'bg-teal-700',
    numberLabel: '中間 問5-3', title: 'ダンパ強制変位から左壁ばねへ伝わる力Tf', kind: 'problem',
    tags: ['振動伝達', 'ダッシュポット', '強制変位'], keywords: ['Tf', '粘性減衰器', 'kAcω', 'Asinωt', '伝達力'], isReviewable: true,
  },
  // 第4章（回転軸のふれまわり振動・動つり合わせ）
  {
    id: 'q4-1', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-1', title: '錘を取り付けた円板の剛性・偏心・危険速度・重心半径', kind: 'problem',
    tags: ['危険速度', '静たわみ', '重心応答'], keywords: ['回転軸', '偏心', 'たわみ', '危険速度', '重心G', '円運動半径', 'mg/δ'], isReviewable: true,
  },
  {
    id: 'q4-2', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-2', title: '円板の重力たわみと運動方程式の導出', kind: 'problem',
    tags: ['運動方程式', '危険速度', '静たわみ'], keywords: ['回転軸', '重力たわみ', '偏心', '運動方程式', 'Mg/δ', '危険速度'], isReviewable: true,
  },
  {
    id: 'q4-3', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-3', title: '静たわみからの数値計算（剛性・偏心・危険速度・円運動半径）', kind: 'problem',
    tags: ['数値計算', '危険速度', '振幅'], keywords: ['静たわみ', '0.49mm', '140rad/s', '120rad/s', '5.42mm', '点S'], isReviewable: true,
  },
  {
    id: 'q4-4', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-4', title: '2つの対称なおもりによるふれまわりの相殺条件', kind: 'problem',
    tags: ['運動方程式', '重ね合わせ', 'つり合い'], keywords: ['加法定理', '線対称', 'おもりA', 'おもりB', '振幅0', 'MR+2mrcosφ'], isReviewable: true,
  },
  {
    id: 'q4-5', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-5', title: '逆位相のふれまわり観測値から危険速度・軸剛性を逆算', kind: 'problem',
    tags: ['逆算', '位相判定', '危険速度'], keywords: ['静不つり合い', '逆位相', '320rad/s', '276rad/s', '1.93mm', '軸剛性'], isReviewable: true,
  },
  {
    id: 'q4-6', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-6', title: 'ラグランジュ方程式による偏心小球の運動方程式と剛性同定', kind: 'problem',
    tags: ['ラグランジュ', '危険速度', '剛性同定'], keywords: ['ポテンシャルエネルギ', 'ラグランジュ', '小球', '100rad/s', '200rad/s', '5mm'], isReviewable: true,
  },
  {
    id: 'q4-7', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-7', title: '円柱回転体の2面修正（長さ 0.4 m）', kind: 'problem',
    tags: ['2面修正', '動つり合わせ', 'ベクトル'], keywords: ['2面修正', '動つり合わせ', 'モーメントつり合い', '円柱', '0.4m', 'atan2'], isReviewable: true,
  },
  {
    id: 'q4-8', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-8', title: '円柱回転体の2面修正（長さ 0.8 m）', kind: 'problem',
    tags: ['2面修正', '動つり合わせ', 'ベクトル'], keywords: ['2面修正', '動つり合わせ', 'モーメントつり合い', '円柱', '0.8m', '6.25'], isReviewable: true,
  },
  {
    id: 'q4-9', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-9', title: 'おもり追加時の危険速度と2質量による静・偶不つり合い除去', kind: 'problem',
    tags: ['危険速度', '静不つり合い', '偶不つり合い'], keywords: ['静不つり合い', '偶不つり合い', '6.0rad/s', '3.0rad/s', '5.0g', '2.5g'], isReviewable: true,
  },
  {
    id: 'q4-10', chapterId: 'ch4', chapterLabel: '第4章', chapterShortTitle: '回転軸', badgeBgClass: 'bg-amber-700',
    numberLabel: '期末 問2-10', title: '質量変更時の危険速度と非対称配置の2半径動つり合わせ', kind: 'problem',
    tags: ['危険速度', '静不つり合い', '偶不つり合い'], keywords: ['静不つり合い', '偶不つり合い', '10.0rad/s', '6.67rad/s', '4.17mm', '3.75mm'], isReviewable: true,
  },
  // 第5章（2自由度系の運動方程式・自由振動）
  {
    id: 'q5-1', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-1', title: '3ばね直列・2質点系（ばね伸びを座標とする立式）', kind: 'problem',
    tags: ['運動方程式', 'ラグランジュ', '行列形式'], keywords: ['3ばね', '直列', 'ばね伸び', 'δ1', 'δ2', '運動方程式', '2自由度'], isReviewable: true,
  },
  {
    id: 'q5-2', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-2', title: '発電機・防振ゴム・鉄板の上下振動モデル化', kind: 'problem',
    tags: ['モデル化', '作図', '防振ゴム'], keywords: ['発電機', '防振ゴム', '鉄板', '上下振動', 'モデル図', '並列', 'P0cosωt'], isReviewable: true,
  },
  {
    id: 'q5-3', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-3', title: '転がり円柱m₁と台車m₂の減衰付き2自由度系', kind: 'problem',
    tags: ['運動方程式', '散逸エネルギ', '転がり'], keywords: ['転がり円柱', '散逸エネルギ', '粘性減衰器', 'c1', 'c2', '2自由度'], isReviewable: true,
  },
  {
    id: 'q5-4', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-4', title: 'ばね付き台車と振り子（質量連成の解消）', kind: 'problem',
    tags: ['運動方程式', '質量連成', '座標変換'], keywords: ['台車', '振り子', '質量連成', '剛性連成', '絶対変位', '座標変換'], isReviewable: true,
  },
  {
    id: 'q5-5', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-5', title: '転がり円板2mと倒立棒・錘mの2自由度系', kind: 'problem',
    tags: ['運動方程式', '転がり', 'ラグランジュ'], keywords: ['転がり円板', '倒立棒', '回転ジョイント', 'ラグランジュ', '2自由度'], isReviewable: true,
  },
  {
    id: 'q5-6', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-6', title: 'ばねで結ばれた2本の倒立振り子棒', kind: 'problem',
    tags: ['運動方程式', 'ラグランジュ', '回転座標'], keywords: ['2本の棒', '倒立振り子', '回転角', 'm1', 'm2', 'k1', 'k2', 'k3'], isReviewable: true,
  },
  {
    id: 'q5-7', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-7', title: '質量無視の台車と2ばね支持の倒立棒', kind: 'problem',
    tags: ['運動方程式', '質量連成', 'ラグランジュ'], keywords: ['質量無視', '台車', '倒立棒', '3a', '9ma2', '質量連成'], isReviewable: true,
  },
  {
    id: 'q5-8', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-8', title: '天井2ばね・床1ばねで鉛直支持された円柱', kind: 'problem',
    tags: ['運動方程式', '剛性連成', 'ラグランジュ'], keywords: ['円柱', '天井ばね', '上下振動', '回転振動', '剛性連成', '2k'], isReviewable: true,
  },
  {
    id: 'q5-9', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-9', title: '自由台車Aと壁ばね付き振り子B', kind: 'problem',
    tags: ['運動方程式', '質量連成', '剛性連成'], keywords: ['自由台車', '振り子', '壁ばね', '質量連成', '剛性連成'], isReviewable: true,
  },
  {
    id: 'q5-10', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-10', title: '長さ2lの棒で結ばれた2おもりA・B（3ばね支持）', kind: 'problem',
    tags: ['運動方程式', '質量連成', '剛性連成'], keywords: ['2おもり', '3ばね', '棒', '3m', '2l', '質量連成', '剛性連成'], isReviewable: true,
  },
  {
    id: 'q5-11', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問3-11', title: '2つの転がり円板A・Bの連成振動系', kind: 'problem',
    tags: ['運動方程式', '転がり', 'ラグランジュ'], keywords: ['2つの円板', '転がり', '4m', '2r', '2k', '連成振動'], isReviewable: true,
  },
  {
    id: 'q5-12', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問4-1', title: '固有角振動数・固有モード・初期値応答（初期速度0）', kind: 'problem',
    tags: ['固有値問題', '固有モード', '初期値問題'], keywords: ['固有角振動数', '固有モード', '初期値問題', 'cos', 'ω1=1', 'ω2=2'], isReviewable: true,
  },
  {
    id: 'q5-13', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問4-2', title: '固有角振動数・固有モード・初期値応答（初期変位0）', kind: 'problem',
    tags: ['固有値問題', '固有モード', '初期値問題'], keywords: ['固有角振動数', '固有モード', '初期値問題', 'sin', 'ω1=2', 'ω2=6'], isReviewable: true,
  },
  {
    id: 'q5-14', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問4-3', title: '質量・剛性の両連成系の固有モードと初期値応答', kind: 'problem',
    tags: ['固有値問題', '固有モード', '初期値問題'], keywords: ['固有角振動数', '固有モード', '初期値問題', '両連成', 'ω1=1', 'ω2=2'], isReviewable: true,
  },
  {
    id: 'q5-15', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問4-4', title: '質量連成系の固有モードと初期変位応答', kind: 'problem',
    tags: ['固有値問題', '固有モード', '初期値問題'], keywords: ['固有角振動数', '固有モード', '初期変位', 'cos', 'ω1=2', 'ω2=3'], isReviewable: true,
  },
  {
    id: 'q5-16', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問4-5', title: '自由水平面上の2質点系（重心座標と相対座標）', kind: 'problem',
    tags: ['半定系', '重心座標', '初期値問題'], keywords: ['重心座標', '相対座標', '半定系', '等速直線運動', '単振動', '自然長'], isReviewable: true,
  },
  {
    id: 'q5-17', chapterId: 'ch5', chapterLabel: '第5章', chapterShortTitle: '2自由度・自由', badgeBgClass: 'bg-indigo-700',
    numberLabel: '期末 問4-6', title: 'ばねで結ばれた2つの転がり円柱の固有角振動数', kind: 'problem',
    tags: ['半定系', '転がり', '固有値問題'], keywords: ['転がり円柱', '半定系', '剛体移動モード', 'ω1=0', '固有角振動数'], isReviewable: true,
  },
  // 第6章（2自由度系の強制振動・動吸振器）
  {
    id: 'q6-1', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-1', title: '2自由度強制振動系の共振曲線と位相遅れ図', kind: 'problem',
    tags: ['共振曲線', '位相遅れ', '反共振', '作図'], keywords: ['共振曲線', '位相遅れ', '振幅倍率', '0°', '90°', '180°', '反共振', 'ν1', 'ν2', 'ω1', 'ω2'], isReviewable: true,
  },
  {
    id: 'q6-2', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-2', title: '両端固定の2質点系における逆向き調和外力と反共振', kind: 'problem',
    tags: ['運動方程式', '行列形式', '反共振'], keywords: ['3m', '2m', '逆向き', 'F0cosωt', '反共振'], isReviewable: true,
  },
  {
    id: 'q6-3', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-3', title: '片端固定2質点系の固有モードと床強制変位による反共振', kind: 'problem',
    tags: ['固有振動数', '固有モード', '強制変位', '反共振'], keywords: ['片端固定', '固有モード', '強制変位', 'A0sinωt', '反共振'], isReviewable: true,
  },
  {
    id: 'q6-4', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-4', title: 'ばねと壁の間に付加系を挿入した2自由度系の反共振', kind: 'problem',
    tags: ['運動方程式', '共振', '反共振'], keywords: ['付加系', '共振', '反共振', 'k1+k2', '図5-4'], isReviewable: true,
  },
  {
    id: 'q6-5', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-5', title: '可動壁で加振される台車と振り子小球の2自由度系', kind: 'problem',
    tags: ['ラグランジュ', '強制変位', '反共振', '動吸振器'], keywords: ['台車', '振り子', '可動壁', 'ラグランジュ', '振動数方程式', '反共振', '動吸振器', 'ダイナミックダンパ'], isReviewable: true,
  },
  {
    id: 'q6-6', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-6', title: '転がり円柱の上端ばね加振と振り子小球の2自由度系', kind: 'problem',
    tags: ['転がり', 'ラグランジュ', '振幅比', '反共振'], keywords: ['転がり円柱', '反時計回り', '振り子', '振幅比'], isReviewable: true,
  },
  {
    id: 'q6-7', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-7', title: '数値行列の固有値・固有モードと反共振振動数（対角質量行列）', kind: 'problem',
    tags: ['固有値', '固有モード', '反共振', '数値計算'], keywords: ['98', '200', '60', 'ω1=5', 'ω2=8', '反共振', 'ω=7', 'x2'], isReviewable: true,
  },
  {
    id: 'q6-8', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-8', title: '非対角質量行列の固有値・固有モードと強制振動振幅（ω = 2）', kind: 'problem',
    tags: ['固有値', '固有モード', '強制振幅', '動的連成'], keywords: ['117', '61', '180', 'cos2t', 'ω1=3', 'ω2=4', 'X1=5', 'X2=9', '非対角'], isReviewable: true,
  },
  {
    id: 'q6-9', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-9', title: '非対角質量行列と逆向き外力 [P₀, −P₀]ᵀ による両座標の反共振', kind: 'problem',
    tags: ['固有値', '固有モード', '反共振', '符号注意'], keywords: ['40', '50', '-P0', '2.86', '8.07', '3.16', '2.58', '反共振'], isReviewable: true,
  },
  {
    id: 'q6-10', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問5-10', title: '非対角質量行列と逆向き外力 [80, −80]ᵀ の強制振動振幅（ω = 3）', kind: 'problem',
    tags: ['固有値', '固有モード', '強制振幅', '動的連成'], keywords: ['100', '22', '80', '-80', 'cos3t', 'ω1=2', 'ω2=5', 'X1=3', 'X2=1', '非対角'], isReviewable: true,
  },
  {
    id: 'q6-11', chapterId: 'ch6', chapterLabel: '第6章', chapterShortTitle: '2自由度・強制', badgeBgClass: 'bg-emerald-700',
    numberLabel: '期末 問6-1', title: '定点理論による粘性減衰付き動吸振器の最適同調・最適減衰設計', kind: 'problem',
    tags: ['動吸振器', '定点理論', '最適同調', '最適減衰'], keywords: ['動吸振器', '定点理論', '最適同調', '最適減衰', '100kg', '3600', '20kg', '500', '50', 'μ=0.2'], isReviewable: true,
  },
  // 第7章（重要用語・基礎公式 一問一答）
  {
    id: 'g7-1', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-1]', title: '機械の定義と力学モデル化', kind: 'glossary',
    tags: ['語句暗記', 'モデル化'], keywords: ['機械の定義', '入力', '出力', '剛体', 'ばね', 'ダンパ', '1/4車体モデル'], isReviewable: true,
  },
  {
    id: 'g7-2', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-2]', title: 'ラグランジアンと散逸エネルギ', kind: 'glossary',
    tags: ['語句暗記', 'モデル化'], keywords: ['ラグランジュ', 'ラグランジアン', 'L=T-U', '散逸エネルギ', 'D', 'Qnc'], isReviewable: true,
  },
  {
    id: 'g7-3', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-3]', title: '減衰比ζによる4分類の特徴', kind: 'glossary',
    tags: ['語句暗記', '1自由度自由'], keywords: ['不減衰', '不足減衰', '減衰振動', '臨界減衰', '過減衰', 'ζ'], isReviewable: true,
  },
  {
    id: 'g7-4', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-4]', title: '対数減衰率の定義と減衰比', kind: 'glossary',
    tags: ['語句暗記', '1自由度自由'], keywords: ['対数減衰率', '振幅比', '自然対数', '減衰比', '2πζ'], isReviewable: true,
  },
  {
    id: 'g7-5', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-5]', title: '共振条件と位相差90°', kind: 'glossary',
    tags: ['語句暗記', '1自由度強制'], keywords: ['共振', '位相差', '位相遅れ', '90°', 'π/2', 'η=1'], isReviewable: true,
  },
  {
    id: 'g7-6', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-6]', title: '振動伝達率と防振条件（η > √2）', kind: 'glossary',
    tags: ['語句暗記', '1自由度強制'], keywords: ['振動伝達率', 'Tf', '防振', '√2', 'η>√2'], isReviewable: true,
  },
  {
    id: 'g7-7', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-7]', title: '回転軸の危険速度と自動調心作用', kind: 'glossary',
    tags: ['語句暗記', '回転体'], keywords: ['危険速度', '自動調心作用', 'ふれまわり', '偏心', 'OS', 'OG'], isReviewable: true,
  },
  {
    id: 'g7-8', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-8]', title: '静不つり合い・偶不つり合いと2面修正', kind: 'glossary',
    tags: ['語句暗記', '回転体'], keywords: ['静不つり合い', '偶不つり合い', '2面修正', '動つり合わせ'], isReviewable: true,
  },
  {
    id: 'g7-9', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-9]', title: '反共振と動吸振器（定点理論）', kind: 'glossary',
    tags: ['語句暗記', '動吸振器'], keywords: ['反共振', '動吸振器', 'ダイナミックダンパ', '定点理論', '最適同調', '最適減衰'], isReviewable: true,
  },
  {
    id: 'g7-10', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-10]', title: '転がり円柱の等価質量（3m/2）', kind: 'glossary',
    tags: ['基礎計算', 'モデル化'], keywords: ['等価質量', '転がり', '円柱', '3m/2', '滑らない'], isReviewable: true,
  },
  {
    id: 'g7-11', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-11]', title: '不減衰固有角振動数・固有振動数・周期', kind: 'glossary',
    tags: ['基礎計算', '1自由度自由'], keywords: ['不減衰固有角振動数', 'ωn', 'fn', '周期', 'Tn', 'Hz'], isReviewable: true,
  },
  {
    id: 'g7-12', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-12]', title: '減衰比ζと減衰固有角振動数ωd', kind: 'glossary',
    tags: ['基礎計算', '1自由度自由'], keywords: ['減衰比', 'ζ', '臨界減衰係数', '減衰固有角振動数', 'ωd'], isReviewable: true,
  },
  {
    id: 'g7-13', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-13]', title: '共振ピーク振動数と最大振幅倍率', kind: 'glossary',
    tags: ['基礎計算', '1自由度強制'], keywords: ['共振ピーク', '最大振幅倍率', '1/√2', '調和外力'], isReviewable: true,
  },
  {
    id: 'g7-14', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-14]', title: '衝撃力（力積D）による初期速度と応答', kind: 'glossary',
    tags: ['基礎計算', '1自由度強制'], keywords: ['衝撃力', '力積', 'D', '初期速度', 'インパルス応答'], isReviewable: true,
  },
  {
    id: 'g7-15', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-15]', title: '静たわみδからの危険速度（√(g/δ)）', kind: 'glossary',
    tags: ['基礎計算', '回転体'], keywords: ['静たわみ', 'δ', '危険速度', 'k=Mg/δ', 'rpm'], isReviewable: true,
  },
  {
    id: 'g7-16', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-16]', title: '動吸振器の最適同調・最適減衰条件', kind: 'glossary',
    tags: ['基礎計算', '動吸振器'], keywords: ['最適同調', '最適減衰', 'ζopt', 'copt', '質量比', '定点理論'], isReviewable: true,
  },
  {
    id: 'g7-17', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-17]', title: '微分方程式の形と解の仮定（6パターン）', kind: 'glossary',
    tags: ['参考資料', '1自由度強制'], keywords: ['微分方程式', '解の仮定', '事前配布資料', '参考資料'], isReviewable: true,
  },
  {
    id: 'g7-18', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-18]', title: '減衰比ζによる自由振動一般解の使い分け', kind: 'glossary',
    tags: ['参考資料', '1自由度自由'], keywords: ['一般解', '過減衰', '臨界減衰', '減衰振動', '不減衰'], isReviewable: true,
  },
  {
    id: 'g7-19', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-19]', title: '慣性モーメントの基準値（円板・棒・質点）', kind: 'glossary',
    tags: ['参考資料', 'モデル化'], keywords: ['慣性モーメント', '円板', '円柱', '棒', '質点', '平行軸の定理'], isReviewable: true,
  },
  {
    id: 'g7-20', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-20]', title: 'ダンカレーの実験公式とレーリーの方法', kind: 'glossary',
    tags: ['参考資料', '回転体'], keywords: ['ダンカレー', 'レーリー', '複数円板', '危険速度', '誤差3〜4%'], isReviewable: true,
  },
  {
    id: 'g7-21', chapterId: 'ch7', chapterLabel: '第7章', chapterShortTitle: '一問一答', badgeBgClass: 'bg-purple-700',
    numberLabel: '[7-21]', title: '2自由度系の固有モード直交性と反共振条件', kind: 'glossary',
    tags: ['参考資料', '2自由度'], keywords: ['2自由度', '固有モード', '直交性', '反共振', 'ν2'], isReviewable: true,
  },
];

export function findCatalogEntryById(
  id: string
): SearchCatalogEntry | undefined {
  return SEARCH_CATALOG.find((entry) => entry.id === id);
}

export function getReviewableEntriesByIds(ids: string[]): SearchCatalogEntry[] {
  const byId = new Map(
    SEARCH_CATALOG.filter((e) => e.isReviewable).map((e) => [e.id, e])
  );
  const result: SearchCatalogEntry[] = [];
  for (const id of ids) {
    const found = byId.get(id);
    if (found) result.push(found);
  }
  return result;
}

export function normalizeSearchText(raw: string): string {
  return raw.normalize('NFKC').toLowerCase().trim();
}

/**
 * 検索欄フォーカス時・0件時に表示する機械力学の代表キーワード候補
 * 全候補が searchCatalog で1件以上ヒットすることを src/__tests__/catalogIntegrity.test.ts で検証
 */
export const SEARCH_QUICK_HINTS = [
  '固有振動数',
  '減衰比',
  '対数減衰率',
  '動吸振器',
  'ふれまわり',
  '振動伝達率',
  '動つり合わせ',
  'ラグランジュ',
] as const;

export function searchCatalog(
  rawQuery: string,
  limit = 20
): SearchCatalogEntry[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  const scored: { entry: SearchCatalogEntry; score: number }[] = [];

  for (const entry of SEARCH_CATALOG) {
    const numLower = entry.numberLabel.normalize('NFKC').toLowerCase();
    const numCompact = numLower.replace(/[\s問]/g, '');
    const titleLower = entry.title.normalize('NFKC').toLowerCase();
    const haystack = [
      numLower,
      numCompact,
      titleLower,
      entry.chapterLabel,
      entry.chapterShortTitle,
      ...entry.tags,
      ...entry.keywords,
    ]
      .join(' ')
      .normalize('NFKC')
      .toLowerCase();

    if (!tokens.every((t) => haystack.includes(t))) continue;

    let score = 0;
    if (numLower === normalized || numCompact === normalized) score += 100;
    else if (numLower.includes(normalized) || numCompact.includes(normalized))
      score += 60;
    if (titleLower.includes(normalized)) score += 40;
    if (entry.isReviewable) score += 5;

    scored.push({ entry, score });
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry);
}
