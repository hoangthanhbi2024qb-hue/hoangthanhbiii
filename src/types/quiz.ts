export type QuestionTopic =
  | 'Nhận biết mệnh đề & mệnh đề chứa biến'
  | 'Xét tính đúng/sai của mệnh đề'
  | 'Mệnh đề phủ định'
  | 'Mệnh đề kéo theo, đảo & tương đương';

export interface BankQuestion {
  id: number;
  topic: QuestionTopic;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface ShuffledOption {
  label: 'A' | 'B' | 'C' | 'D';
  text: string;
  isCorrect: boolean;
}

export interface PreparedQuestion {
  id: number;
  topic: QuestionTopic;
  prompt: string;
  options: ShuffledOption[];
  correctOptionIndex: number;
  explanation: string;
}

export interface StudentInfo {
  fullName: string;
  className: string;
}

export type QuizPhase = 'setup' | 'active' | 'submitted';

export interface QuizSubmission {
  questions: PreparedQuestion[];
  answers: Record<number, number>;
  elapsedSeconds: number;
  autoSubmitted: boolean;
  tabLeaveCount: number;
}
