import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH2_FLOWCHART_STEPS, CH2_PROBLEMS } from '../data/chapter2';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ChapterProblemList } from '../components/common/ChapterProblemList';

const Chapter2Inner: React.FC = () => {
  const meta = getChapterMeta('ch2');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch2-flow" className="scroll-mt-48 lg:scroll-mt-40 space-y-4">
        <StepFlowchart
          title="1自由度系の自由振動・減衰比の解法フロー"
          steps={CH2_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        <ChapterProblemList chapter={meta} problems={CH2_PROBLEMS} />
      </section>
    </div>
  );
};

export const Chapter2 = React.memo(Chapter2Inner);
export default Chapter2;
