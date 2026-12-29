import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH3_FLOWCHART_STEPS, CH3_PROBLEMS } from '../data/chapter3';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ChapterProblemList } from '../components/common/ChapterProblemList';

const Chapter3Inner: React.FC = () => {
  const meta = getChapterMeta('ch3');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch3-flow" className="scroll-mt-48 lg:scroll-mt-40 space-y-4">
        <StepFlowchart
          title="1自由度系の強制振動・任意外力・振動伝達の解法フロー"
          steps={CH3_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        <ChapterProblemList chapter={meta} problems={CH3_PROBLEMS} />
      </section>
    </div>
  );
};

export const Chapter3 = React.memo(Chapter3Inner);
export default Chapter3;
