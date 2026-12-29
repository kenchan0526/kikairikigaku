import { createContext, useContext } from 'react';

/**
 * ProblemCard 配下の問題図解などで「現在この問題の解答が隠されているか（演習モードかつ未開示）」を共有する Context。
 * デフォルト false（通常表示・カード外では常に表示）。
 */
export const ProblemAnswerRevealContext = createContext<boolean>(false);

export function useProblemAnswerHidden(): boolean {
  return useContext(ProblemAnswerRevealContext);
}
