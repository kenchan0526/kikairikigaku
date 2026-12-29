import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH5_FLOWCHART_STEPS, CH5_PROBLEMS } from '../data/chapter5';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ChapterProblemList } from '../components/common/ChapterProblemList';

const Chapter5Inner: React.FC = () => {
  const meta = getChapterMeta('ch5');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch5-flow" className="scroll-mt-48 lg:scroll-mt-40 space-y-4">
        <StepFlowchart
          title="2自由度系の運動方程式・自由振動の解法フロー"
          steps={CH5_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        <ChapterProblemList chapter={meta} problems={CH5_PROBLEMS} />
      </section>
    </div>
  );
};

export const Chapter5 = React.memo(Chapter5Inner);
export default Chapter5;
