import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, FileCheck2 } from 'lucide-react';
import { StudentInfo } from '../types/quiz';
import { MathText } from './MathText';

interface QuizSetupProps {
  initialStudent: StudentInfo;
  onStartQuiz: (student: StudentInfo) => void;
}

const TOPICS_COVERED = [
  'Nhận biết mệnh đề, mệnh đề chứa biến trong toán học và thực tiễn.',
  'Xét tính đúng/sai của mệnh đề chứa các ký hiệu $\\forall$, $\\exists$.',
  'Lập mệnh đề phủ định $\\overline{P}$ với lượng từ $\\forall, \\exists$ và các phép so sánh.',
  'Mệnh đề kéo theo $P \\Rightarrow Q$, mệnh đề đảo $Q \\Rightarrow P$, điều kiện cần/đủ và $P \\Leftrightarrow Q$.',
];

export const QuizSetup: React.FC<QuizSetupProps> = ({ initialStudent, onStartQuiz }) => {
  const [fullName, setFullName] = useState(initialStudent.fullName);
  const [className, setClassName] = useState(initialStudent.className);
  const [errors, setErrors] = useState<{ fullName?: string; className?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedClass = className.trim();
    const nextErrors: { fullName?: string; className?: string } = {};

    if (!trimmedName) {
      nextErrors.fullName = 'Vui lòng nhập họ và tên học sinh.';
    }
    if (!trimmedClass) {
      nextErrors.className = 'Vui lòng nhập tên lớp (ví dụ: 10A1).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onStartQuiz({ fullName: trimmedName, className: trimmedClass });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <span className="font-display text-base font-bold tracking-tight text-sky-900 sm:text-lg">
            KIỂM TRA 15 PHÚT - TOÁN 10: BÀI 1. MỆNH ĐỀ
          </span>
          <span className="hidden text-sm font-medium text-slate-500 sm:inline whitespace-nowrap shrink-0">
            Chương I · Mệnh đề và Tập hợp
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <section className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <p className="text-sm font-medium text-sky-700">
                Toán lớp 10 · Chương trình Giáo dục phổ thông mới
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl">
                Bài 1: Mệnh đề toán học
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                Hệ thống rút ngẫu nhiên 5 câu hỏi trắc nghiệm từ ngân hàng 15 câu chuẩn kiến thức
                (Kết nối tri thức, Chân trời sáng tạo, Cánh diều) và xáo trộn thứ tự các đáp án ở
                mỗi lượt làm bài.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 border-y border-slate-200 py-5">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <FileCheck2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>Số lượng</span>
                </div>
                <p className="font-mono-tabular mt-1 text-lg font-semibold text-slate-900 sm:text-xl">
                  5 câu hỏi
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Clock className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>Thời gian</span>
                </div>
                <p className="font-mono-tabular mt-1 text-lg font-semibold text-slate-900 sm:text-xl">
                  15:00 phút
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <CheckCircle2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>Thang điểm</span>
                </div>
                <p className="font-mono-tabular mt-1 text-lg font-semibold text-slate-900 sm:text-xl">
                  10 điểm
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
                <h2>Nội dung kiến thức trọng tâm</h2>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 sm:text-[15px]">
                {TOPICS_COVERED.map((topic, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="font-mono-tabular mt-0.5 text-xs font-semibold text-sky-700">
                      0{index + 1}.
                    </span>
                    <MathText text={topic} className="leading-relaxed" />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="lg:col-span-5">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Thông tin thí sinh
                </h2>
                <p className="text-sm text-slate-500">
                  Nhập họ tên và lớp của bạn để bắt đầu tính giờ làm bài.
                </p>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="student-name"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Họ và tên học sinh <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) {
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }
                    }}
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      errors.fullName
                        ? 'border-red-500 focus-visible:ring-red-600'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="student-class"
                    className="mb-1.5 block text-sm font-medium text-slate-800"
                  >
                    Lớp <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="student-class"
                    type="text"
                    value={className}
                    onChange={(e) => {
                      setClassName(e.target.value);
                      if (errors.className) {
                        setErrors((prev) => ({ ...prev, className: undefined }));
                      }
                    }}
                    placeholder="Ví dụ: 10A1"
                    aria-invalid={Boolean(errors.className)}
                    className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                      errors.className
                        ? 'border-red-500 focus-visible:ring-red-600'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                  />
                  {errors.className && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.className}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-sky-100 bg-sky-50/70 p-3.5 text-xs leading-relaxed text-sky-900">
                Mỗi câu trả lời đúng được <strong className="font-semibold">2 điểm</strong>. Khi
                đồng hồ đếm ngược về <strong className="font-mono-tabular">00:00</strong>, hệ thống
                sẽ tự động nộp bài và hiển thị đáp án cùng lời giải chi tiết.
              </div>

              <button
                type="submit"
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-sky-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2 whitespace-nowrap cursor-pointer"
              >
                <span>Bắt đầu làm bài</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
};
