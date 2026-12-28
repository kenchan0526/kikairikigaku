import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH1_FLOWCHART_STEPS, CH1_PROBLEMS } from '../data/chapter1';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter1Inner: React.FC = () => {
  const meta = getChapterMeta('ch1');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch1-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="力学モデル化・運動方程式の立式ステップ"
          steps={CH1_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH1_PROBLEMS.length > 0 ? (
          CH1_PROBLEMS.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-2">
            <p className="text-sm font-bold text-navy-900">
              演習問題データは順次収録予定です
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              対応範囲：中間問題集 第1章「機械のモデル化」（問1-1〜1-8）
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export const Chapter1 = React.memo(Chapter1Inner);
export default Chapter1;
