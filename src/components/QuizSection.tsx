import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/hungYenData';

export const QuizSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  const getRankMessage = () => {
    if (score === 5) {
      return {
        title: 'Thổ địa Hưng Yên – Yên Mỹ chính hiệu!',
        subtitle:
          'Xuất sắc! Bạn nắm vững cả di tích lịch sử lẫn đặc sản trứ danh của quê hương Phố Hiến và Yên Mỹ.',
      };
    }
    if (score >= 3) {
      return {
        title: 'Nhà thám hiểm văn hóa tài ba!',
        subtitle:
          'Rất tốt! Bạn đã hiểu khá rõ về vùng đất nhãn lồng. Hãy đọc thêm mục Khám phá để đạt điểm tuyệt đối nhé.',
      };
    }
    return {
      title: 'Người bạn mới của miền đất Phố Hiến',
      subtitle:
        'Hành trình khám phá chỉ mới bắt đầu! Hãy thử xoay các mô hình 3D ở phần trên rồi chinh phục lại bộ câu hỏi nhé.',
    };
  };

  return (
    <section
      id="quiz"
      className="py-16 sm:py-24 border-t border-stone-200 bg-[#F4F1EA]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
            Mini-game tương tác
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-stone-900 text-balance">
            Thử tài Thổ địa Hưng Yên – Yên Mỹ
          </h2>
          <p className="mt-3 text-base text-stone-600 leading-relaxed">
            Trả lời nhanh 5 câu hỏi trắc nghiệm thú vị về địa danh, lịch sử và ẩm thực địa phương để kiểm tra mức độ am hiểu của bạn.
          </p>
        </div>

        <div className="mt-10 rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 shadow-sm">
          {!completed ? (
            <div>
              {/* Progress Bar & Counter */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-stone-100">
                <div className="flex items-center gap-3 text-sm font-medium text-stone-600">
                  <span className="font-mono-num text-stone-900 font-semibold">
                    Câu {currentIndex + 1} / {QUIZ_QUESTIONS.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num">
                    Điểm hiện tại: <strong className="text-amber-800">{score}</strong>
                  </span>
                </div>
                <div className="w-32 sm:w-48 h-2 rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full bg-amber-700 transition-transform duration-300 origin-left"
                    style={{
                      transform: `scaleX(${(currentIndex + 1) / QUIZ_QUESTIONS.length})`,
                    }}
                  />
                </div>
              </div>

              {/* Question */}
              <h3 className="mt-6 font-display text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                {currentQuestion.question}
              </h3>

              {/* Options */}
              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((option, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let buttonClasses =
                    'bg-white border-stone-200 text-stone-800 hover:border-amber-700 hover:bg-amber-50/40';
                  let statusLabel: string | null = null;

                  if (hasAnswered) {
                    if (isThisCorrect) {
                      buttonClasses =
                        'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                      statusLabel = 'Đáp án đúng';
                    } else if (isThisSelected) {
                      buttonClasses =
                        'bg-rose-50 border-rose-600 text-rose-950';
                      statusLabel = 'Bạn đã chọn';
                    } else {
                      buttonClasses =
                        'bg-stone-50 border-stone-200 text-stone-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-4 min-h-[52px] ${buttonClasses}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono-num shrink-0 w-7 h-7 rounded-md bg-stone-100 text-stone-700 text-xs font-semibold flex items-center justify-center">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-sm sm:text-base leading-snug">
                          {option}
                        </span>
                      </div>

                      {hasAnswered && isThisCorrect && (
                        <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{statusLabel}</span>
                        </span>
                      )}

                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-rose-700 whitespace-nowrap">
                          <XCircle className="w-4 h-4" />
                          <span>{statusLabel}</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Explanation */}
              {hasAnswered && (
                <div className="mt-6 pt-5 border-t border-stone-200 space-y-4">
                  <div
                    className={`rounded-xl p-4 border ${
                      isCorrect
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50/70 border-rose-200 text-rose-950'
                    }`}
                  >
                    <p className="text-sm font-bold flex items-center gap-2">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          <span>Chính xác! Bạn nhận được 1 điểm.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-700" />
                          <span>Chưa đúng rồi! Cùng xem giải thích nhé:</span>
                        </>
                      )}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed opacity-90">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-amber-700 text-white text-sm font-semibold hover:bg-amber-800 transition-colors whitespace-nowrap"
                    >
                      <span>
                        {currentIndex + 1 < QUIZ_QUESTIONS.length
                          ? 'Câu hỏi tiếp theo'
                          : 'Xem kết quả tổng kết'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Final Result View */
            <div className="text-center py-6 space-y-5">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-100 text-amber-800">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <p className="font-mono-num text-sm font-semibold text-amber-800">
                  Kết quả: {score} / {QUIZ_QUESTIONS.length} câu trả lời đúng
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-stone-900">
                  {getRankMessage().title}
                </h3>
                <p className="mt-2 max-w-lg mx-auto text-sm sm:text-base text-stone-600 leading-relaxed">
                  {getRankMessage().subtitle}
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-stone-900 text-white text-sm font-semibold hover:bg-stone-800 transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Chơi lại từ đầu</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
