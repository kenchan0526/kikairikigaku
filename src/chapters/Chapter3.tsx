import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH3_FLOWCHART_STEPS, CH3_PROBLEMS } from '../data/chapter3';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter3Inner: React.FC = () => {
  const meta = getChapterMeta('ch3');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch3-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="1自由度系の強制振動・任意外力・振動伝達の解法フロー"
          steps={CH3_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH3_PROBLEMS.length > 0 ? (
          CH3_PROBLEMS.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-2">
            <p className="text-sm font-bold text-navy-900">
              演習問題データは順次収録予定です
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              対応範囲：中間問題集 第3章（問3-1〜3-9）・第4章（問4-1〜4-6）・第5章（問5-1〜5-3）
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export const Chapter3 = React.memo(Chapter3Inner);
export default Chapter3;
