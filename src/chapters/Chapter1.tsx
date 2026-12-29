import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH1_FLOWCHART_STEPS, CH1_PROBLEMS } from '../data/chapter1';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ChapterProblemList } from '../components/common/ChapterProblemList';

const Chapter1Inner: React.FC = () => {
  const meta = getChapterMeta('ch1');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch1-flow" className="scroll-mt-48 lg:scroll-mt-40 space-y-4">
        <StepFlowchart
          title="力学モデル化・運動方程式の立式ステップ"
          steps={CH1_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        <ChapterProblemList chapter={meta} problems={CH1_PROBLEMS} />
      </section>
    </div>
  );
};

export const Chapter1 = React.memo(Chapter1Inner);
export default Chapter1;
