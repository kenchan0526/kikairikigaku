import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Printer,
  Share2,
  Sigma,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import type { ChapterId } from '../../types/content';
import {
  buildFormulaPrintUrl,
  isIosStandalonePwa,
  parseFormulaPrintParams,
} from '../../utils/printHelper';
import { MathTex } from '../common/MathTex';

export interface FormulaSheetViewProps {
  onSelectChapter: (chapterId: ChapterId) => void;
}

/**
 * 全章横断の公式シート（A4印刷対応・章ごと改ページデフォルトON・iOS PWAガイド付き）
 * 準拠資料：2026年度 機械力学および演習 中間・期末試験参考資料（事前配布版）、講義補足資料
 */
const FormulaSheetViewInner: React.FC<FormulaSheetViewProps> = ({
  onSelectChapter,
}) => {
  const initialPrintParams = useMemo(
    () =>
      parseFormulaPrintParams(
        typeof window !== 'undefined' ? window.location.search : ''
      ),
    []
  );
  const [pageBreakPerChapter, setPageBreakPerChapter] = useState(
    initialPrintParams.pageBreak
  );
  const [printFallbackMode, setPrintFallbackMode] = useState<
    null | 'ios-pwa' | 'blocked' | 'autoprint-tap'
  >(null);
  const [copied, setCopied] = useState(false);

  const isIosPwa = useMemo(() => isIosStandalonePwa(), []);
  const canShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const printCheckTimerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);
  const beforePrintCleanupRef = useRef<(() => void) | null>(null);

  const printUrl = useMemo(
    () =>
      typeof window !== 'undefined'
        ? buildFormulaPrintUrl(
            `${window.location.origin}${window.location.pathname}`,
            pageBreakPerChapter
          )
        : '#formulas',
    [pageBreakPerChapter]
  );

  useEffect(() => {
    return () => {
      if (printCheckTimerRef.current !== null) {
        window.clearTimeout(printCheckTimerRef.current);
      }
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      beforePrintCleanupRef.current?.();
      beforePrintCleanupRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!initialPrintParams.autoprint || isIosPwa) return;
    if (typeof window === 'undefined') return;

    window.history.replaceState(null, '', `${window.location.pathname}#formulas`);

    let cancelled = false;
    let printTriggered = false;
    let openTimer: number | null = null;
    let fallbackTimer: number | null = null;

    const handleBeforePrint = () => {
      printTriggered = true;
    };
    window.addEventListener('beforeprint', handleBeforePrint);

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    void fontsReady.then(() => {
      if (cancelled) return;
      openTimer = window.setTimeout(() => {
        if (cancelled) return;
        try {
          window.print();
        } catch {
          setPrintFallbackMode('autoprint-tap');
          return;
        }
        fallbackTimer = window.setTimeout(() => {
          if (!cancelled && !printTriggered && document.hasFocus()) {
            setPrintFallbackMode('autoprint-tap');
          }
        }, 700);
      }, 350);
    });

    return () => {
      cancelled = true;
      window.removeEventListener('beforeprint', handleBeforePrint);
      if (openTimer !== null) window.clearTimeout(openTimer);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
    };
  }, [initialPrintParams.autoprint, isIosPwa]);

  const handlePrint = useCallback(() => {
    if (printCheckTimerRef.current !== null) {
      window.clearTimeout(printCheckTimerRef.current);
      printCheckTimerRef.current = null;
    }
    beforePrintCleanupRef.current?.();
    beforePrintCleanupRef.current = null;

    if (isIosPwa) {
      setPrintFallbackMode('ios-pwa');
      return;
    }

    setPrintFallbackMode(null);
    let printTriggered = false;

    const handleBeforePrint = () => {
      printTriggered = true;
    };
    window.addEventListener('beforeprint', handleBeforePrint, { once: true });
    beforePrintCleanupRef.current = () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
    };

    try {
      window.print();
    } catch {
      beforePrintCleanupRef.current?.();
      beforePrintCleanupRef.current = null;
      setPrintFallbackMode('blocked');
      return;
    }

    printCheckTimerRef.current = window.setTimeout(() => {
      printCheckTimerRef.current = null;
      beforePrintCleanupRef.current?.();
      beforePrintCleanupRef.current = null;
      if (!printTriggered && document.hasFocus()) {
        setPrintFallbackMode('blocked');
      }
    }, 700);
  }, [isIosPwa]);

  const handleCopyPrintUrl = useCallback(async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(printUrl);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = printUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copiedTimerRef.current = null;
      }, 2500);
    }
  }, [printUrl]);

  const handleSharePrintUrl = useCallback(() => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      return;
    }
    void navigator
      .share({
        title: SITE_CONFIG.printTitles.formulaSheet,
        url: printUrl,
      })
      .catch(() => undefined);
  }, [printUrl]);

  return (
    <div
      className={`formula-sheet-root space-y-6 print:space-y-3 ${
        pageBreakPerChapter ? 'formula-page-break-chapters' : ''
      }`}
    >
      {/* 印刷時専用タイトルヘッダー */}
      <div className="hidden print:block border-b-2 border-navy-900 pb-2 mb-3">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-lg font-extrabold text-navy-900 leading-tight">
              {SITE_CONFIG.printTitles.formulaSheet}
            </h1>
            <p className="text-[8.5pt] text-slate-600 mt-0.5">
              {SITE_CONFIG.academicYearLabel}
            </p>
          </div>
          <span className="text-[8pt] font-semibold text-slate-500">
            A4縦 印刷用
          </span>
        </div>
      </div>

      {/* 画面用イントロバナー（印刷非表示） */}
      <section className="print:hidden rounded-2xl bg-gradient-to-br from-navy-900 via-slate-900 to-teal-950 text-white p-5 sm:p-8 shadow-md space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-400/20 border border-teal-200/35 text-teal-100">
              <Sigma className="w-3.5 h-3.5" />
              FORMULA SHEET ／ 完全版・A4印刷対応
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              全章横断 主要公式・試験参考資料シート
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
              2026年度 機械力学および演習の中間・期末試験参考資料（事前配布版）と講義補足資料に基づく主要公式を全6計算章に集約しました。そのままA4で印刷／PDF保存すると、章ごとに改ページされて見やすく出力できます。
            </p>
          </div>

          <div className="flex flex-col items-stretch lg:items-end gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-navy-900 font-bold text-sm shadow-sm hover:bg-teal-50 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-teal-700" />
              A4印刷 / PDF保存
            </button>
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer select-none px-1">
              <input
                type="checkbox"
                checked={pageBreakPerChapter}
                onChange={(e) => setPageBreakPerChapter(e.target.checked)}
                className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <span>章ごとに改ページして印刷（推奨）</span>
            </label>
            <p className="text-[11px] text-teal-100/90 leading-snug lg:text-right px-1">
              ※全6章をまとめて印刷します（上のチェックで章ごとの改ページを切替）
            </p>
            {isIosPwa && (
              <p className="text-[11px] text-teal-200/95 leading-snug lg:text-right px-1">
                ※ホーム画面PWAではiOS仕様によりSafari経由で印刷します
              </p>
            )}
          </div>
        </div>

        {printFallbackMode === 'autoprint-tap' && (
          <div
            role="status"
            className="flex items-start justify-between gap-3 rounded-xl bg-teal-500/20 border border-teal-200/40 px-4 py-3 text-xs text-teal-50"
          >
            <p>
              Safari で印刷用ページを開きました。上の「A4印刷 / PDF保存」ボタンをタップして印刷／PDF保存してください。
            </p>
            <button
              type="button"
              onClick={() => setPrintFallbackMode(null)}
              aria-label="案内を閉じる"
              className="shrink-0 p-1 rounded-lg hover:bg-white/15 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {(printFallbackMode === 'ios-pwa' || printFallbackMode === 'blocked') && (
          <div
            role="alert"
            className="rounded-xl bg-white text-slate-800 border border-amber-300 shadow-md p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-navy-900">
                  {printFallbackMode === 'ios-pwa'
                    ? 'iPhone / iPad のホーム画面アプリでは印刷ボタンが使えません'
                    : 'お使いの環境では印刷画面を開けませんでした'}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  下のボタンから Safari で開くか URL をコピーして貼り付けると、そのまま A4 印刷・PDF 保存ができます。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrintFallbackMode(null)}
                aria-label="案内を閉じる"
                className="shrink-0 p-1 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyPrintUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-xs font-bold cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>コピーしました！Safariに貼り付けて開く</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>印刷用URLをコピー</span>
                  </>
                )}
              </button>
              {canShare && (
                <button
                  type="button"
                  onClick={handleSharePrintUrl}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs font-bold cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>共有メニューを開く</span>
                </button>
              )}
              <a
                href={printUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-bold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>別タブ（Safariビュー）で開く</span>
              </a>
            </div>
          </div>
        )}
      </section>

      {/* 第1章：力学モデル化・運動方程式 */}
      <section
        id="formulas-ch1"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-navy-800 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-navy-800 text-white text-xs font-bold">
              第1章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              機械の力学モデル化・運動方程式
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch1')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
          >
            第1章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">1. ラグランジュ方程式</div>
            <MathTex
              tex="\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}}\right) + \frac{\partial D}{\partial \dot{q}} - \frac{\partial L}{\partial q} = Q_{\mathrm{nc}}"
              display
            />
            <p className="text-xs text-slate-600">
              <MathTex tex="L = T - U" />、<MathTex tex="D = \frac{1}{2}c\dot{x}^2" />（散逸エネルギ）、<MathTex tex="Q_{\mathrm{nc}}" />：非保存一般化力。
            </p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">2. 等価質量・等価剛性・等価減衰</div>
            <MathTex
              tex="T = \frac{1}{2}\hat{m}\dot{x}^2,\quad U = \frac{1}{2}\hat{k}x^2,\quad D = \frac{1}{2}\hat{c}\dot{x}^2"
              display
            />
            <p className="text-xs text-slate-600">
              転がり円柱（滑らない）：<MathTex tex="x = \pm r\theta \Rightarrow \hat{m} = \frac{3}{2}m" />。
            </p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">3. ばねの合成・摩擦ダンパ</div>
            <MathTex tex="k_{\text{並列}} = k_1 + k_2,\qquad \frac{1}{k_{\text{直列}}} = \frac{1}{k_1} + \frac{1}{k_2}" display />
            <MathTex tex="m\ddot{x} + F_0\operatorname{sgn}\dot{x} + kx = 0\;\text{（クーロン摩擦）}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">4. 問題集記載の慣性モーメント</div>
            <MathTex
              tex="I_{\text{円板}} = \frac{1}{2}MR^2,\quad I_{\text{棒端点}} = \frac{1}{3}mL^2,\quad I_{\text{質点}} = ml^2"
              display
            />
            <p className="text-xs text-slate-600">
              円板・円柱は重心周り、一様な棒は端点周りの値（問題集より）。
            </p>
          </div>
        </div>
      </section>

      {/* 第2章：1自由度系の自由振動 */}
      <section
        id="formulas-ch2"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-blue-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-700 text-white text-xs font-bold">
              第2章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              1自由度系の自由振動
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch2')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
          >
            第2章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">1. 固有角振動数・減衰比・減衰固有角振動数</div>
            <MathTex tex="\omega_n = \sqrt{\frac{k}{m}},\qquad \zeta = \frac{c}{2\sqrt{mk}},\qquad \omega_d = \omega_n\sqrt{1-\zeta^2}" display />
            <p className="text-xs text-slate-600">
              特性根：<MathTex tex="\lambda_{1,2} = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}" />。
            </p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">2. 減衰比による一般解の分類</div>
            <MathTex tex="0 < \zeta < 1:\; x = e^{-\zeta\omega_n t}\left(a\cos\omega_d t + b\sin\omega_d t\right)" display />
            <MathTex tex="\zeta = 1:\; x = (A + Bt)e^{-\omega_n t},\qquad \zeta > 1:\; x = Ae^{\lambda_1 t} + Be^{\lambda_2 t}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">3. 対数減衰率と減衰比</div>
            <MathTex tex="\delta_{\text{log}} = \ln\frac{x_i}{x_{i+1}} = \frac{2\pi\zeta}{\sqrt{1-\zeta^2}} \implies \zeta = \frac{\delta_{\text{log}}}{\sqrt{\delta_{\text{log}}^2 + (2\pi)^2}}" display />
            <p className="text-xs text-slate-600">
              減衰が十分小さいときは <MathTex tex="\zeta \approx \delta_{\text{log}}/(2\pi)" />。
            </p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">4. 仮定解（事前配布資料）</div>
            <MathTex tex="A\ddot{x} + Bx = 0 \Rightarrow x = a\cos\lambda t \;\text{または}\; b\sin\lambda t" display />
            <MathTex tex="A\ddot{x} + B\dot{x} + Cx = 0 \Rightarrow x = ae^{\lambda t}" display />
          </div>
        </div>
      </section>

      {/* 第3章：1自由度系の強制振動・任意外力・振動伝達 */}
      <section
        id="formulas-ch3"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-teal-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-teal-700 text-white text-xs font-bold">
              第3章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              1自由度系の強制振動・任意外力・振動伝達
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch3')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline cursor-pointer"
          >
            第3章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">1. 調和外力応答・位相差</div>
            <MathTex tex="x = \frac{x_{\mathrm{st}}}{\sqrt{(1-\eta^2)^2 + (2\zeta\eta)^2}}\cos(\omega t - \phi),\quad \tan\phi = \frac{2\zeta\eta}{1-\eta^2}" display />
            <p className="text-xs text-slate-600">
              <MathTex tex="x_{\mathrm{st}} = P_0/k,\; \eta = \omega/\omega_n" />。共振点 <MathTex tex="\eta = 1" /> で位相差 <MathTex tex="90^\circ" />。
            </p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">2. 共振ピークと振動伝達率</div>
            <MathTex tex="\omega_{\text{peak}} = \omega_n\sqrt{1 - 2\zeta^2},\qquad X_{\max} = \frac{x_{\mathrm{st}}}{2\zeta\sqrt{1-\zeta^2}}" display />
            <MathTex tex="T_f = \sqrt{\frac{1 + (2\zeta\eta)^2}{(1-\eta^2)^2 + (2\zeta\eta)^2}} \quad (\eta > \sqrt{2} \text{ で } T_f < 1)" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">3. ステップ・インパルス応答（事前配布資料）</div>
            <MathTex tex="x_{\text{step}} = \frac{R}{k}\left[1 - e^{-\zeta\omega_n t}\left(\cos\omega_d t + \frac{\zeta}{\sqrt{1-\zeta^2}}\sin\omega_d t\right)\right]" display />
            <MathTex tex="x_{\text{imp}} = \frac{D}{m\omega_d}e^{-\zeta\omega_n t}\sin\omega_d t" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">4. 任意外力応答（デュアメル積分）</div>
            <MathTex tex="x = \frac{1}{m\omega_d}\int_0^t R(\tau)e^{-\zeta\omega_n(t-\tau)}\sin\omega_d(t-\tau)\,d\tau" display />
            <p className="text-xs text-slate-600">
              不減衰では <MathTex tex="\zeta = 0, \omega_d = \omega_n" /> を代入して積分する。
            </p>
          </div>
        </div>
      </section>

      {/* 第4章：回転軸のふれまわり振動・動つり合わせ */}
      <section
        id="formulas-ch4"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-amber-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-amber-700 text-white text-xs font-bold">
              第4章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              回転軸のふれまわり振動・動つり合わせ
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch4')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline cursor-pointer"
          >
            第4章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">1. 軸中心 S・重心 G の応答（事前配布資料）</div>
            <MathTex tex="x_S = \frac{\eta^2}{1-\eta^2}r\cos\omega t,\quad y_S = \frac{\eta^2}{1-\eta^2}r\sin\omega t" display />
            <MathTex tex="x_G = \frac{1}{1-\eta^2}r\cos\omega t,\quad y_G = \frac{1}{1-\eta^2}r\sin\omega t" display />
            <p className="text-xs text-slate-600">
              <MathTex tex="\omega \gg \omega_n" /> で重心振幅は 0 に近づく（自動調心作用）。
            </p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">2. 危険速度（単一円板・ダンカレー・レーリー）</div>
            <MathTex tex="\omega_n = \sqrt{\frac{k}{M}} = \sqrt{\frac{g}{\delta}},\qquad \frac{1}{\Omega^2} = \frac{1}{\omega_0^2} + \frac{1}{\omega_1^2} + \cdots + \frac{1}{\omega_N^2}" display />
            <MathTex tex="\Omega = \sqrt{\frac{g\sum M_i y_i}{\sum M_i y_i^2}}\;\text{（レーリーの方法）}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 md:col-span-2">
            <div className="font-bold text-navy-900 text-sm">3. 2面修正のつり合い条件（事前配布資料）</div>
            <MathTex tex="\frac{b\mathbf{M}_1 + d\mathbf{M}_2}{l} = -\mathbf{U}_{R_1},\qquad \frac{a\mathbf{M}_1 + c\mathbf{M}_2}{l} = -\mathbf{U}_{R_2}" display />
            <p className="text-xs text-slate-600">
              静不つり合い（質量モーメントのベクトル和＝0）と偶不つり合い（任意修正面周りのモーメントのベクトル和＝0）を同時に解消する。
            </p>
          </div>
        </div>
      </section>

      {/* 第5章：2自由度系の運動方程式・自由振動 */}
      <section
        id="formulas-ch5"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-indigo-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-indigo-700 text-white text-xs font-bold">
              第5章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              2自由度系の運動方程式・自由振動
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch5')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
          >
            第5章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">1. 行列形式と振動数方程式</div>
            <MathTex tex="\mathbf{A}\begin{bmatrix}\ddot{x}_1\\\ddot{x}_2\end{bmatrix} + \mathbf{B}\begin{bmatrix}x_1\\x_2\end{bmatrix} = \begin{bmatrix}0\\0\end{bmatrix}" display />
            <MathTex tex="\det\!\left(\mathbf{B} - \lambda^2\mathbf{A}\right) = 0 \implies \omega_1 < \omega_2" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">2. 自由振動の一般解・モード重ね合わせ</div>
            <MathTex tex="\begin{bmatrix}x_1\\x_2\end{bmatrix} = \alpha\begin{bmatrix}1\\r_1\end{bmatrix}\sin(\omega_1 t + \phi_1) + \beta\begin{bmatrix}1\\r_2\end{bmatrix}\sin(\omega_2 t + \phi_2)" display />
            <p className="text-xs text-slate-600">
              異なる固有モードは質量行列 <MathTex tex="\mathbf{A}" />・剛性行列 <MathTex tex="\mathbf{B}" /> に関して直交する。
            </p>
          </div>
        </div>
      </section>

      {/* 第6章：2自由度系の強制振動・動吸振器 */}
      <section
        id="formulas-ch6"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-emerald-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-emerald-700 text-white text-xs font-bold">
              第6章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              2自由度系の強制振動・動吸振器
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch6')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
          >
            第6章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">1. 2自由度調和外力応答と反共振</div>
            <MathTex tex="\begin{bmatrix}x_1\\x_2\end{bmatrix} = \frac{P_0}{k_1}\frac{\begin{bmatrix}1 - (\omega/\nu_2)^2\\1\end{bmatrix}}{\left(1 - \omega^2/\omega_1^2\right)\left(1 - \omega^2/\omega_2^2\right)}\cos\omega t" display />
            <p className="text-xs text-slate-600">
              <MathTex tex="\omega = \nu_2 = \sqrt{k_2/m_2}" /> のとき主系（物体1）に反共振が生じる。
            </p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
            <div className="font-bold text-navy-900 text-sm">2. 動吸振器の定点理論（最適設計）</div>
            <MathTex tex="\mu = \frac{m_2}{m_1},\qquad \frac{\nu_2}{\nu_1} = \frac{1}{1+\mu}" display />
            <MathTex tex="\zeta_{\mathrm{opt}} = \frac{c_{\mathrm{opt}}}{2m_2\nu_1} = \sqrt{\frac{3\mu}{8(1+\mu)^3}}" display />
            <p className="text-xs text-slate-600">
              <MathTex tex="\nu_1 = \sqrt{k_1/m_1}" />、最適同調後に <MathTex tex="k_2 = m_2\nu_2^2" /> と <MathTex tex="c_{\mathrm{opt}}" /> を求める。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export const FormulaSheetView = React.memo(FormulaSheetViewInner);
export default FormulaSheetView;
