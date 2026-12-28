import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH5_FLOWCHART_STEPS, CH5_PROBLEMS } from '../data/chapter5';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter5Inner: React.FC = () => {
  const meta = getChapterMeta('ch5');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch5-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="2自由度系の運動方程式・自由振動の解法フロー"
          steps={CH5_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH5_PROBLEMS.length > 0 ? (
          CH5_PROBLEMS.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-2">
            <p className="text-sm font-bold text-navy-900">
              演習問題データは順次収録予定です
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              対応範囲：期末問題集 第3章（問3-1〜3-11）・第4章（問4-1〜4-6）
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export const Chapter5 = React.memo(Chapter5Inner);
export default Chapter5;
