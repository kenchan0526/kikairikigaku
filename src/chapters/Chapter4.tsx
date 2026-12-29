import React from 'react';
import { getChapterMeta } from '../data/chaptersMeta';
import { CH4_FLOWCHART_STEPS, CH4_PROBLEMS } from '../data/chapter4';
import { ChapterBanner } from '../components/common/ChapterBanner';
import { StepFlowchart } from '../components/common/StepFlowchart';
import { ChapterProblemList } from '../components/common/ChapterProblemList';

const Chapter4Inner: React.FC = () => {
  const meta = getChapterMeta('ch4');

  return (
    <div className="space-y-8">
      <ChapterBanner chapter={meta} />

      <section id="ch4-flow" className="scroll-mt-48 lg:scroll-mt-40 space-y-4">
        <StepFlowchart
          title="回転軸のふれまわり・危険速度・2面修正の解法フロー"
          steps={CH4_FLOWCHART_STEPS}
        />
      </section>

      <section className="space-y-6">
        <ChapterProblemList chapter={meta} problems={CH4_PROBLEMS} />
      </section>
    </div>
  );
};

export const Chapter4 = React.memo(Chapter4Inner);
export default Chapter4;
