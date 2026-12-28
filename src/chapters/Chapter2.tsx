import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH2_FLOWCHART_STEPS, CH2_PROBLEMS } from '../data/chapter2';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter2Inner: React.FC = () => {
  const meta = getChapterMeta('ch2');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch2-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="1自由度系の自由振動・減衰比の解法フロー"
          steps={CH2_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH2_PROBLEMS.length > 0 ? (
          CH2_PROBLEMS.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-2">
            <p className="text-sm font-bold text-navy-900">
              演習問題データは順次収録予定です
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              対応範囲：中間問題集 第2章（問2-1〜2-16）／ 期末問題集 第1章（問1-1〜1-2）
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export const Chapter2 = React.memo(Chapter2Inner);
export default Chapter2;
