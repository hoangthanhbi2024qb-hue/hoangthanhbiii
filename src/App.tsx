/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { QuizActive } from './components/QuizActive';
import { QuizResults } from './components/QuizResults';
import { QuizSetup } from './components/QuizSetup';
import { prepareQuizSet, QUESTIONS_PER_QUIZ } from './data/questions';
import { PreparedQuestion, QuizPhase, QuizSubmission, StudentInfo } from './types/quiz';

export default function App() {
  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [student, setStudent] = useState<StudentInfo>({
    fullName: '',
    className: '',
  });
  const [questions, setQuestions] = useState<PreparedQuestion[]>([]);
  const [attemptKey, setAttemptKey] = useState(0);
  const [submission, setSubmission] = useState<QuizSubmission | null>(null);

  const handleStartQuiz = useCallback((info: StudentInfo) => {
    const newQuestions = prepareQuizSet(QUESTIONS_PER_QUIZ);
    setStudent(info);
    setQuestions(newQuestions);
    setSubmission(null);
    setAttemptKey((prev) => prev + 1);
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSubmitQuiz = useCallback(
    (
      answers: Record<number, number>,
      elapsedSeconds: number,
      autoSubmitted: boolean,
      tabLeaveCount: number
    ) => {
      setSubmission({
        questions,
        answers,
        elapsedSeconds,
        autoSubmitted,
        tabLeaveCount,
      });
      setPhase('submitted');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [questions]
  );

  const handleRetrySameQuiz = useCallback(() => {
    setSubmission(null);
    setAttemptKey((prev) => prev + 1);
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCreateNewQuiz = useCallback(() => {
    const previousIds = questions.map((q) => q.id);
    const nextQuestions = prepareQuizSet(QUESTIONS_PER_QUIZ, previousIds);
    setQuestions(nextQuestions);
    setSubmission(null);
    setAttemptKey((prev) => prev + 1);
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [questions]);

  const handleChangeStudent = useCallback(() => {
    setSubmission(null);
    setPhase('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (phase === 'setup') {
    return <QuizSetup initialStudent={student} onStartQuiz={handleStartQuiz} />;
  }

  if (phase === 'active') {
    return (
      <QuizActive
        student={student}
        questions={questions}
        attemptKey={attemptKey}
        onSubmitQuiz={handleSubmitQuiz}
        onGenerateNewQuiz={handleCreateNewQuiz}
      />
    );
  }

  if (phase === 'submitted' && submission) {
    return (
      <QuizResults
        student={student}
        submission={submission}
        onRetrySameQuiz={handleRetrySameQuiz}
        onCreateNewQuiz={handleCreateNewQuiz}
        onChangeStudent={handleChangeStudent}
      />
    );
  }

  return null;
}
