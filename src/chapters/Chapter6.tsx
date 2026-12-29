import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH6_FLOWCHART_STEPS, CH6_PROBLEMS } from '../data/chapter6';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ChapterProblemList } from '../components/common/ChapterProblemList';

const Chapter6Inner: React.FC = () => {
  const meta = getChapterMeta('ch6');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch6-flow" className="scroll-mt-48 lg:scroll-mt-40 space-y-4">
        <StepFlowchart
          title="2自由度系の強制振動・反共振・動吸振器の設計フロー"
          steps={CH6_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        <ChapterProblemList chapter={meta} problems={CH6_PROBLEMS} />
      </section>
    </div>
  );
};

export const Chapter6 = React.memo(Chapter6Inner);
export default Chapter6;
