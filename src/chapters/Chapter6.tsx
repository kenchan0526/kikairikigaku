import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH6_FLOWCHART_STEPS, CH6_PROBLEMS } from '../data/chapter6';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ProblemCard } from '../components/common/ProblemCard';

const Chapter6Inner: React.FC = () => {
  const meta = getChapterMeta('ch6');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch6-flow" className="scroll-mt-44 lg:scroll-mt-36 space-y-4">
        <StepFlowchart
          title="2自由度系の強制振動・反共振・動吸振器の設計フロー"
          steps={CH6_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        {CH6_PROBLEMS.length > 0 ? (
          CH6_PROBLEMS.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))
        ) : (
          <div className="rounded-2xl bg-white border border-dashed border-slate-300 p-6 text-center space-y-2">
            <p className="text-sm font-bold text-navy-900">
              演習問題データは順次収録予定です
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              対応範囲：期末問題集 第5章（問5-1〜5-10）・第6章（問6-1）
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export const Chapter6 = React.memo(Chapter6Inner);
export default Chapter6;
