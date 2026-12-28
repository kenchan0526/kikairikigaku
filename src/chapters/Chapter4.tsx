import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH4_FLOWCHART_STEPS, CH4_PROBLEMS } from '../data/chapter4';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter4Inner: React.FC = () => {
  const meta = getChapterMeta('ch4');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch4-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="回転軸のふれまわり・危険速度・2面修正の解法フロー"
          steps={CH4_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH4_PROBLEMS.length > 0 ? (
          CH4_PROBLEMS.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-2">
            <p className="text-sm font-bold text-navy-900">
              演習問題データは順次収録予定です
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              対応範囲：期末問題集 第2章「回転体の振動」（問2-1〜2-10）
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export const Chapter4 = React.memo(Chapter4Inner);
export default Chapter4;
