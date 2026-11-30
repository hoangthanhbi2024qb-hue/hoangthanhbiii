import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Clock,
  RefreshCw,
  Send,
} from 'lucide-react';
import { PreparedQuestion, StudentInfo } from '../types/quiz';
import { QUIZ_DURATION_SECONDS } from '../data/questions';
import { MathText } from './MathText';

interface QuizActiveProps {
  student: StudentInfo;
  questions: PreparedQuestion[];
  attemptKey: number;
  onSubmitQuiz: (
    answers: Record<number, number>,
    elapsedSeconds: number,
    autoSubmitted: boolean,
    tabLeaveCount: number
  ) => void;
  onGenerateNewQuiz: () => void;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export const QuizActive: React.FC<QuizActiveProps> = ({
  student,
  questions,
  attemptKey,
  onSubmitQuiz,
  onGenerateNewQuiz,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(QUIZ_DURATION_SECONDS);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showNewQuizModal, setShowNewQuizModal] = useState(false);
  const [tabLeaveCount, setTabLeaveCount] = useState(0);
  const [showTabWarningModal, setShowTabWarningModal] = useState(false);
  const hasSubmittedRef = React.useRef(false);
  const tabLeaveCountRef = React.useRef(0);
  const lastLeaveTimestampRef = React.useRef(0);
  const isAwayRef = React.useRef(false);
  const hasPendingWarningRef = React.useRef(false);

  useEffect(() => {
    hasSubmittedRef.current = false;
    tabLeaveCountRef.current = 0;
    lastLeaveTimestampRef.current = 0;
    isAwayRef.current = false;
    hasPendingWarningRef.current = false;
    setCurrentIndex(0);
    setAnswers({});
    setRemainingSeconds(QUIZ_DURATION_SECONDS);
    setShowSubmitModal(false);
    setShowNewQuizModal(false);
    setTabLeaveCount(0);
    setShowTabWarningModal(false);
  }, [attemptKey]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [attemptKey]);

  useEffect(() => {
    const recordLeave = () => {
      if (hasSubmittedRef.current) return;
      if (isAwayRef.current) return;

      const now = Date.now();
      isAwayRef.current = true;

      if (now - lastLeaveTimestampRef.current < 1000) {
        return;
      }

      lastLeaveTimestampRef.current = now;
      hasPendingWarningRef.current = true;
      setTabLeaveCount((prev) => {
        const next = prev + 1;
        tabLeaveCountRef.current = next;
        return next;
      });
    };

    const handleVisibilityChange = () => {
      if (hasSubmittedRef.current) return;
      if (document.hidden) {
        recordLeave();
      } else {
        isAwayRef.current = false;
        if (hasPendingWarningRef.current) {
          hasPendingWarningRef.current = false;
          setShowTabWarningModal(true);
        }
      }
    };

    const handleWindowBlur = () => {
      recordLeave();
    };

    const handleWindowFocus = () => {
      if (hasSubmittedRef.current || document.hidden) return;
      isAwayRef.current = false;
      if (hasPendingWarningRef.current) {
        hasPendingWarningRef.current = false;
        setShowTabWarningModal(true);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, [attemptKey]);

  useEffect(() => {
    if (remainingSeconds === 0 && !hasSubmittedRef.current) {
      hasSubmittedRef.current = true;
      onSubmitQuiz(answers, QUIZ_DURATION_SECONDS, true, tabLeaveCountRef.current);
    }
  }, [remainingSeconds, answers, onSubmitQuiz]);

  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredIndices = questions
    .map((q, idx) => (answers[q.id] === undefined ? idx + 1 : null))
    .filter((v): v is number => v !== null);

  const isLowTime = remainingSeconds <= 120;

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleConfirmSubmit = () => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;
    setShowSubmitModal(false);
    const elapsed = Math.max(1, QUIZ_DURATION_SECONDS - remainingSeconds);
    onSubmitQuiz(answers, elapsed, false, tabLeaveCountRef.current);
  };

  const handleRequestNewQuiz = () => {
    if (answeredCount > 0) {
      setShowNewQuizModal(true);
    } else {
      onGenerateNewQuiz();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h1 className="font-display truncate text-sm font-bold tracking-tight text-sky-900 sm:text-base">
              KIỂM TRA 15 PHÚT - TOÁN 10: BÀI 1. MỆNH ĐỀ
            </h1>
            <p className="truncate text-xs text-slate-500 sm:text-sm">
              {student.fullName} · Lớp {student.className}
            </p>
          </div>

          <div
            aria-live="polite"
            className={`flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 sm:px-3.5 sm:py-2 ${
              isLowTime
                ? 'border-red-300 bg-red-50 text-red-800'
                : 'border-sky-200 bg-sky-50 text-sky-900'
            }`}
          >
            <Clock
              className={`h-4 w-4 shrink-0 ${isLowTime ? 'text-red-600' : 'text-sky-700'}`}
              aria-hidden="true"
            />
            <div className="flex items-baseline gap-1.5">
              {isLowTime && (
                <span className="hidden text-xs font-semibold sm:inline">Sắp hết giờ</span>
              )}
              <span className="font-mono-tabular text-base font-semibold sm:text-lg">
                {formatClock(remainingSeconds)}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[1fr_290px]">
        <section aria-label="Nội dung câu hỏi" className="space-y-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 text-xs font-medium text-slate-500 sm:text-sm">
              <span>
                Câu {currentIndex + 1} / {questions.length} · {currentQuestion.topic}
              </span>
              <span className="font-mono-tabular text-slate-600">2 điểm</span>
            </div>

            <div className="mt-5 text-base leading-relaxed font-medium text-slate-900 sm:text-[17px]">
              <MathText text={currentQuestion.prompt} />
            </div>

            <div
              role="radiogroup"
              aria-label={`Các lựa chọn cho câu ${currentIndex + 1}`}
              className="mt-6 space-y-3"
            >
              {currentQuestion.options.map((option, optIdx) => {
                const isSelected = answers[currentQuestion.id] === optIdx;
                return (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                    className={`flex min-h-[52px] w-full items-start gap-3.5 rounded-lg border px-4 py-3.5 text-left transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-1 cursor-pointer ${
                      isSelected
                        ? 'border-sky-600 bg-sky-50/80 text-slate-900'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-sky-300 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`font-mono-tabular mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-sm font-semibold transition-colors ${
                        isSelected
                          ? 'border-sky-700 bg-sky-700 text-white'
                          : 'border-slate-300 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {option.label}
                    </span>
                    <span className="flex-1 pt-0.5 text-[15px] leading-relaxed sm:text-base">
                      <MathText text={option.text} />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Câu trước</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))
                  }
                  className="flex min-h-[44px] items-center gap-1.5 rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Câu tiếp theo</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(true)}
                  className="flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Nộp bài</span>
                </button>
              )}
            </div>
          </div>
        </section>

        <aside aria-label="Bảng điều hướng câu hỏi" className="lg:sticky lg:top-24">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-sm font-bold text-slate-900">
                Bảng điều hướng
              </h2>
              <span className="font-mono-tabular text-xs font-medium text-slate-600">
                Đã làm {answeredCount}/{questions.length}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {questions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Đi tới câu ${idx + 1}${isAnswered ? ', đã trả lời' : ', chưa trả lời'}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`font-mono-tabular flex min-h-[44px] items-center justify-center rounded-lg border text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 cursor-pointer ${
                      isAnswered
                        ? 'border-sky-700 bg-sky-700 text-white hover:bg-sky-800'
                        : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-sky-400 hover:bg-white'
                    } ${isCurrent ? 'ring-2 ring-sky-600 ring-offset-2' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="inline-block h-3 w-3 rounded-xs bg-sky-700" aria-hidden="true" />
                <span>Đã làm</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="inline-block h-3 w-3 rounded-xs border border-slate-300 bg-slate-50"
                  aria-hidden="true"
                />
                <span>Chưa làm</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="inline-block h-3 w-3 rounded-xs border-2 border-sky-600 bg-white"
                  aria-hidden="true"
                />
                <span>Đang xem</span>
              </div>
            </div>

            {tabLeaveCount > 0 && (
              <div className="mt-4 flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                <span className="flex items-center gap-1.5 font-medium">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>Số lần rời trang</span>
                </span>
                <span className="font-mono-tabular font-semibold">{tabLeaveCount} lần</span>
              </div>
            )}

            <div className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Nộp bài</span>
              </button>

              <button
                type="button"
                onClick={handleRequestNewQuiz}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap cursor-pointer"
              >
                <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Tạo đề mới</span>
              </button>
            </div>
          </div>
        </aside>
      </main>

      {showSubmitModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
            <h2 id="submit-modal-title" className="font-display text-lg font-bold text-slate-900">
              Xác nhận nộp bài kiểm tra
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Bạn đã hoàn thành{' '}
              <strong className="font-mono-tabular text-slate-900">
                {answeredCount}/{questions.length}
              </strong>{' '}
              câu hỏi. Sau khi nộp bài, hệ thống sẽ dừng đồng hồ và chấm điểm ngay lập tức.
            </p>

            {unansweredIndices.length > 0 && (
              <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                <span>
                  Các câu chưa chọn đáp án:{' '}
                  <strong className="font-semibold">
                    Câu {unansweredIndices.join(', Câu ')}
                  </strong>
                  . Bạn có chắc chắn muốn nộp bài không?
                </span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap cursor-pointer"
              >
                Quay lại làm tiếp
              </button>
              <button
                type="button"
                onClick={handleConfirmSubmit}
                className="min-h-[44px] rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap cursor-pointer"
              >
                Xác nhận nộp bài
              </button>
            </div>
          </div>
        </div>
      )}

      {showNewQuizModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-quiz-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg">
            <h2 id="new-quiz-modal-title" className="font-display text-lg font-bold text-slate-900">
              Tạo đề kiểm tra mới?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Các đáp án bạn đang chọn sẽ bị xóa, hệ thống sẽ rút ngẫu nhiên 5 câu hỏi mới và đặt
              lại thời gian đếm ngược 15:00.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowNewQuizModal(false)}
                className="min-h-[44px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowNewQuizModal(false);
                  onGenerateNewQuiz();
                }}
                className="min-h-[44px] rounded-lg bg-sky-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap cursor-pointer"
              >
                Tạo đề mới
              </button>
            </div>
          </div>
        </div>
      )}

      {showTabWarningModal && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="tab-warning-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-xl border border-amber-300 bg-white p-6 shadow-lg">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-700">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="tab-warning-modal-title"
                  className="font-display text-lg font-bold text-slate-900"
                >
                  Cảnh báo rời khỏi màn hình làm bài
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Vui lòng không chuyển sang tab hoặc cửa sổ khác khi đang làm bài kiểm tra. Hành
                  động rời trang đã được hệ thống ghi nhận.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-950">
              <span className="font-medium">Tổng số lần rời tab/cửa sổ:</span>
              <span className="font-mono-tabular text-base font-bold text-amber-800">
                {tabLeaveCount} lần
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Toàn bộ đáp án bạn đã chọn và thời gian làm bài vẫn được giữ nguyên.
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowTabWarningModal(false)}
                className="min-h-[44px] w-full rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap sm:w-auto cursor-pointer"
              >
                Tôi đã hiểu, tiếp tục làm bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
