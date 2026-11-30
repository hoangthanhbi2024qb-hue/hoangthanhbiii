import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  RefreshCw,
  RotateCcw,
  UserRound,
  X,
  XCircle,
} from 'lucide-react';
import { QuizSubmission, StudentInfo } from '../types/quiz';
import { POINTS_PER_QUESTION } from '../data/questions';
import { MathText } from './MathText';

interface QuizResultsProps {
  student: StudentInfo;
  submission: QuizSubmission;
  onRetrySameQuiz: () => void;
  onCreateNewQuiz: () => void;
  onChangeStudent: () => void;
}

function formatDurationVietnamese(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')} phút ${String(seconds).padStart(2, '0')} giây`;
}

export const QuizResults: React.FC<QuizResultsProps> = ({
  student,
  submission,
  onRetrySameQuiz,
  onCreateNewQuiz,
  onChangeStudent,
}) => {
  const { questions, answers, elapsedSeconds, autoSubmitted, tabLeaveCount } = submission;

  const correctCount = questions.reduce((acc, q) => {
    const selected = answers[q.id];
    return selected === q.correctOptionIndex ? acc + 1 : acc;
  }, 0);

  const score = correctCount * POINTS_PER_QUESTION;
  const maxScore = questions.length * POINTS_PER_QUESTION;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <span className="font-display truncate text-sm font-bold tracking-tight text-sky-900 sm:text-base">
            KIỂM TRA 15 PHÚT - TOÁN 10: BÀI 1. MỆNH ĐỀ
          </span>
          <span className="shrink-0 text-sm font-medium text-slate-500 whitespace-nowrap">
            Kết quả bài làm
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6 sm:py-10">
        {autoSubmitted && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          >
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <p>
              Hết thời gian 15 phút làm bài. Hệ thống đã tự động nộp bài và chấm điểm theo các đáp
              án bạn đã chọn.
            </p>
          </div>
        )}

        <section
          aria-label="Tổng quan kết quả"
          className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center">
            <div className="space-y-1">
              <p className="text-xs font-medium text-sky-700 sm:text-sm">
                Phiếu kết quả kiểm tra
              </p>
              <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {student.fullName}
              </h1>
              <p className="text-sm text-slate-600">Lớp {student.className}</p>
            </div>

            <div className="flex items-baseline gap-2 rounded-xl border border-sky-200 bg-sky-50/70 px-6 py-4">
              <span className="text-sm font-medium text-sky-900">Điểm số:</span>
              <span className="font-mono-tabular text-3xl font-bold text-sky-700 sm:text-4xl">
                {score}
              </span>
              <span className="font-mono-tabular text-lg font-medium text-sky-800">
                / {maxScore}
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <p className="text-xs font-medium text-slate-500">Số câu trả lời đúng</p>
              <p className="font-mono-tabular mt-1 text-xl font-semibold text-slate-900">
                {correctCount} / {questions.length} câu
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <p className="text-xs font-medium text-slate-500">Thời gian hoàn thành</p>
              <p className="font-mono-tabular mt-1 text-xl font-semibold text-slate-900">
                {formatDurationVietnamese(elapsedSeconds)}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <p className="text-xs font-medium text-slate-500">Xếp loại tham khảo</p>
              <p className="mt-1 text-xl font-semibold text-slate-900">
                {score >= 8
                  ? 'Giỏi'
                  : score >= 6
                  ? 'Khá'
                  : score >= 4
                  ? 'Trung bình'
                  : 'Cần ôn tập thêm'}
              </p>
            </div>
            <div
              className={`rounded-lg border p-4 ${
                tabLeaveCount === 0
                  ? 'border-emerald-200 bg-emerald-50/60'
                  : 'border-amber-200 bg-amber-50/70'
              }`}
            >
              <p className="text-xs font-medium text-slate-600">Số lần rời tab/cửa sổ</p>
              <div className="mt-1 flex items-center gap-2">
                {tabLeaveCount === 0 ? (
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertTriangle
                    className="h-5 w-5 shrink-0 text-amber-700"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`font-mono-tabular text-xl font-semibold ${
                    tabLeaveCount === 0 ? 'text-emerald-800' : 'text-amber-800'
                  }`}
                >
                  {tabLeaveCount} lần
                </span>
              </div>
              <p
                className={`mt-1 text-xs ${
                  tabLeaveCount === 0 ? 'text-emerald-700' : 'text-amber-800'
                }`}
              >
                {tabLeaveCount === 0
                  ? 'Không rời màn hình khi làm bài'
                  : 'Cần tập trung, hạn chế chuyển tab khi kiểm tra'}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onRetrySameQuiz}
              className="flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Làm lại đề này</span>
            </button>

            <button
              type="button"
              onClick={onCreateNewQuiz}
              className="flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Tạo đề kiểm tra mới</span>
            </button>

            <button
              type="button"
              onClick={onChangeStudent}
              className="flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Đổi học sinh</span>
            </button>
          </div>
        </section>

        <section aria-label="Chi tiết từng câu hỏi" className="space-y-5">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Chi tiết bài làm &amp; Giải thích
            </h2>
            <span className="text-sm text-slate-500">
              {questions.length} câu · Mỗi câu {POINTS_PER_QUESTION} điểm
            </span>
          </div>

          <div className="space-y-5">
            {questions.map((question, qIndex) => {
              const userSelectedIndex = answers[question.id];
              const isAnswered = userSelectedIndex !== undefined;
              const isCorrect = isAnswered && userSelectedIndex === question.correctOptionIndex;

              return (
                <article
                  key={question.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="text-xs font-medium text-slate-500 sm:text-sm">
                      Câu {qIndex + 1} · {question.topic}
                    </span>

                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Đúng (+{POINTS_PER_QUESTION} điểm)</span>
                      </span>
                    ) : isAnswered ? (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-700">
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Sai (0 điểm)</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700">
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Chưa trả lời (0 điểm)</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-4 text-base font-medium leading-relaxed text-slate-900 sm:text-[17px]">
                    <MathText text={question.prompt} />
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {question.options.map((option, optIdx) => {
                      const isRightOption = optIdx === question.correctOptionIndex;
                      const isUserChoice = optIdx === userSelectedIndex;

                      let containerClasses = 'border-slate-200 bg-slate-50/60 text-slate-700';
                      let labelClasses = 'border-slate-300 bg-white text-slate-700';

                      if (isRightOption) {
                        containerClasses = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                        labelClasses = 'border-emerald-600 bg-emerald-600 text-white';
                      } else if (isUserChoice && !isRightOption) {
                        containerClasses = 'border-red-400 bg-red-50 text-red-950';
                        labelClasses = 'border-red-600 bg-red-600 text-white';
                      }

                      return (
                        <div
                          key={option.label}
                          className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 ${containerClasses}`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`font-mono-tabular mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-sm font-semibold ${labelClasses}`}
                            >
                              {option.label}
                            </span>
                            <div className="pt-0.5 text-[15px] leading-relaxed">
                              <MathText text={option.text} />
                            </div>
                          </div>

                          <div className="shrink-0 pt-1 text-xs font-semibold">
                            {isRightOption && (
                              <span className="inline-flex items-center gap-1 text-emerald-700 whitespace-nowrap">
                                <Check className="h-4 w-4" aria-hidden="true" />
                                <span>{isUserChoice ? 'Bạn chọn đúng' : 'Đáp án đúng'}</span>
                              </span>
                            )}
                            {isUserChoice && !isRightOption && (
                              <span className="inline-flex items-center gap-1 text-red-700 whitespace-nowrap">
                                <X className="h-4 w-4" aria-hidden="true" />
                                <span>Bạn đã chọn</span>
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-5 rounded-lg border border-sky-200 bg-sky-50/50 p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-sky-900">
                      <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
                      <span>Giải thích chi tiết</span>
                    </div>
                    <div className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                      <MathText text={question.explanation} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
