import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH7_GLOSSARY_ITEMS } from '../data/chapter7';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { GlossaryCard } from '../components/common/GlossaryCard';

const Chapter7Inner: React.FC = () => {
  const meta = getChapterMeta('ch7');

  return (
    <div className="space-y-6">
      <ChapterBanner chapter={meta} />

      <section
        id="ch7-guide"
        className="scroll-mt-48 lg:scroll-mt-40 rounded-2xl bg-white border border-slate-200 shadow-sm p-5 text-xs sm:text-sm text-slate-700 leading-relaxed"
      >
        <strong className="text-navy-900">この章の使い方：</strong>
        ヘッダー右上の「演習モード」を ON にすると、各カードの解答と重要語句チップがぼかされます。タップまたは Enter キーで個別に表示を確認できます。
      </section>

      <div className="space-y-4">
        {CH7_GLOSSARY_ITEMS.length > 0 ? (
          CH7_GLOSSARY_ITEMS.map((item) => (
            <GlossaryCard key={item.id} item={item} />
          ))
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-2">
            <p className="text-sm font-bold text-navy-900">
              重要用語・基礎公式の一問一答カードを順次収録予定です
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              講義資料・中間/期末問題集から抽出した用語定義・振動分類・単位換算を収録します。
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export const Chapter7 = React.memo(Chapter7Inner);
export default Chapter7;
