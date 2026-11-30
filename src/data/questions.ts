import { BankQuestion, PreparedQuestion, ShuffledOption } from '../types/quiz';

export const QUIZ_DURATION_SECONDS = 15 * 60;
export const QUESTIONS_PER_QUIZ = 5;
export const POINTS_PER_QUESTION = 2;

export const QUESTION_BANK: BankQuestion[] = [
  {
    id: 1,
    topic: 'Nhận biết mệnh đề & mệnh đề chứa biến',
    prompt: 'Trong các phát biểu sau, phát biểu nào là một mệnh đề?',
    options: [
      'Hà Nội là thủ đô của Việt Nam.',
      'Hôm nay trời đẹp quá!',
      'Bạn đã làm bài tập Toán chưa?',
      'Hãy đóng cửa sổ lại!',
    ],
    correctIndex: 0,
    explanation:
      'Mệnh đề là một câu khẳng định có tính đúng hoặc sai (không thể vừa đúng vừa sai). Câu "Hà Nội là thủ đô của Việt Nam." là một khẳng định đúng nên là mệnh đề. Các câu còn lại lần lượt là câu cảm thán, câu hỏi và câu cầu khiến nên không phải là mệnh đề.',
  },
  {
    id: 2,
    topic: 'Nhận biết mệnh đề & mệnh đề chứa biến',
    prompt: 'Phát biểu nào sau đây là một mệnh đề chứa biến?',
    options: [
      '$2x + 3 > 7$ với $x \\in \\mathbb{R}$.',
      '$5 + 7 = 12$.',
      'Số $2$ là số nguyên tố chẵn duy nhất.',
      'Tam giác đều có ba góc bằng nhau và cùng bằng $60^\\circ$.',
    ],
    correctIndex: 0,
    explanation:
      'Mệnh đề chứa biến là một câu khẳng định chứa biến mà tính đúng hay sai của nó phụ thuộc vào giá trị của biến. Với $2x + 3 > 7$, khi thay $x = 3$ ta được mệnh đề đúng ($9 > 7$), khi thay $x = 0$ ta được mệnh đề sai ($3 > 7$). Các phát biểu còn lại đều đã xác định rõ tính đúng hoặc sai nên là mệnh đề.',
  },
  {
    id: 3,
    topic: 'Nhận biết mệnh đề & mệnh đề chứa biến',
    prompt:
      'Cho mệnh đề chứa biến $P(n)$: "$n^2 - 1$ chia hết cho $4$" với $n \\in \\mathbb{N}$. Giá trị nào của $n$ sau đây làm cho $P(n)$ trở thành một mệnh đề đúng?',
    options: ['$n = 3$', '$n = 2$', '$n = 4$', '$n = 6$'],
    correctIndex: 0,
    explanation:
      'Thay từng giá trị của $n$ vào biểu thức $n^2 - 1$: với $n = 3$, ta có $3^2 - 1 = 8$ chia hết cho $4$ nên $P(3)$ là mệnh đề đúng. Với $n = 2, 4, 6$, giá trị của $n^2 - 1$ lần lượt là $3, 15, 35$, đều không chia hết cho $4$.',
  },
  {
    id: 4,
    topic: 'Nhận biết mệnh đề & mệnh đề chứa biến',
    prompt:
      'Trong các phát biểu sau, có bao nhiêu phát biểu là mệnh đề?\n(I) Số $15$ là số nguyên tố.\n(II) $2x - 1 > 0$.\n(III) Tổng ba góc trong một tam giác bằng $180^\\circ$.\n(IV) Đà Lạt thật mộng mơ!',
    options: ['$2$', '$1$', '$3$', '$4$'],
    correctIndex: 0,
    explanation:
      'Phát biểu (I) là mệnh đề sai (vì $15 = 3 \\cdot 5$ là hợp số) và phát biểu (III) là mệnh đề đúng. Phát biểu (II) là mệnh đề chứa biến (chưa xác định được tính đúng sai khi chưa cho giá trị $x$) và (IV) là câu cảm thán nên không phải mệnh đề. Vậy có $2$ phát biểu là mệnh đề.',
  },
  {
    id: 5,
    topic: 'Xét tính đúng/sai của mệnh đề',
    prompt: 'Trong các mệnh đề sau, mệnh đề nào là mệnh đề ĐÚNG?',
    options: [
      '$\\exists x \\in \\mathbb{R}, x^2 \\le 0$',
      '$\\forall x \\in \\mathbb{R}, x^2 > 0$',
      '$\\exists x \\in \\mathbb{Q}, x^2 = 2$',
      '$\\forall n \\in \\mathbb{N}, n^2 > n$',
    ],
    correctIndex: 0,
    explanation:
      'Mệnh đề $\\exists x \\in \\mathbb{R}, x^2 \\le 0$ là ĐÚNG vì tồn tại $x = 0 \\in \\mathbb{R}$ thỏa mãn $0^2 = 0 \\le 0$. Các mệnh đề còn lại đều sai: với $x = 0$ thì $x^2 = 0$ không lớn hơn $0$; phương trình $x^2 = 2$ chỉ có nghiệm vô tỉ $\\pm\\sqrt{2} \\notin \\mathbb{Q}$; với $n = 0$ hoặc $n = 1$ thì $n^2 = n$.',
  },
  {
    id: 6,
    topic: 'Xét tính đúng/sai của mệnh đề',
    prompt: 'Trong các mệnh đề sau, mệnh đề nào là mệnh đề SAI?',
    options: [
      '$\\forall x \\in \\mathbb{R}, (x - 1)^2 \\neq x - 1$',
      '$\\forall x \\in \\mathbb{R}, x^2 + 1 > 0$',
      '$\\exists n \\in \\mathbb{N}, n^2 + n$ chia hết cho $2$',
      '$\\exists x \\in \\mathbb{R}, x^2 - 3x + 2 = 0$',
    ],
    correctIndex: 0,
    explanation:
      'Mệnh đề $\\forall x \\in \\mathbb{R}, (x - 1)^2 \\neq x - 1$ là SAI vì tồn tại giá trị $x = 1 \\in \\mathbb{R}$ làm cho $(1 - 1)^2 = 0 = 1 - 1$ (hoặc $x = 2$ cho $(2 - 1)^2 = 1 = 2 - 1$). Ba mệnh đề còn lại đều đúng.',
  },
  {
    id: 7,
    topic: 'Xét tính đúng/sai của mệnh đề',
    prompt:
      'Xét mệnh đề $P$: "$\\forall x \\in \\mathbb{R}, x^2 - 2x + 2 > 0$". Khẳng định nào sau đây là đúng?',
    options: [
      '$P$ là mệnh đề đúng vì $x^2 - 2x + 2 = (x - 1)^2 + 1 \\ge 1 > 0$ với mọi $x \\in \\mathbb{R}$.',
      '$P$ là mệnh đề sai vì tại $x = 1$, biểu thức bằng $0$.',
      '$P$ là mệnh đề sai vì tại $x = 0$, biểu thức nhận giá trị âm.',
      '$P$ không phải là mệnh đề vì có chứa biến $x$.',
    ],
    correctIndex: 0,
    explanation:
      'Ta có $x^2 - 2x + 2 = (x - 1)^2 + 1$. Vì $(x - 1)^2 \\ge 0$ với mọi $x \\in \\mathbb{R}$ nên $(x - 1)^2 + 1 \\ge 1 > 0$ với mọi $x \\in \\mathbb{R}$. Do có lượng từ $\\forall x \\in \\mathbb{R}$ gắn với biểu thức nên $P$ là một mệnh đề hoàn chỉnh và là mệnh đề đúng.',
  },
  {
    id: 8,
    topic: 'Xét tính đúng/sai của mệnh đề',
    prompt: 'Mệnh đề nào sau đây là ĐÚNG?',
    options: [
      '$\\exists x \\in \\mathbb{Q}, 3x^2 - 4x + 1 = 0$',
      '$\\forall n \\in \\mathbb{N}, 2n + 1$ là số nguyên tố',
      '$\\exists x \\in \\mathbb{Z}, 2x^2 - 1 = 0$',
      '$\\forall x \\in \\mathbb{R}, |x| > 0$',
    ],
    correctIndex: 0,
    explanation:
      'Phương trình $3x^2 - 4x + 1 = 0$ có hai nghiệm là $x = 1 \\in \\mathbb{Q}$ và $x = \\frac{1}{3} \\in \\mathbb{Q}$, nên $\\exists x \\in \\mathbb{Q}, 3x^2 - 4x + 1 = 0$ là mệnh đề đúng. Các mệnh đề còn lại sai vì: với $n = 4$ thì $2n + 1 = 9$ là hợp số; $2x^2 - 1 = 0$ chỉ có nghiệm $\\pm\\frac{\\sqrt{2}}{2} \\notin \\mathbb{Z}$; với $x = 0$ thì $|0| = 0$.',
  },
  {
    id: 9,
    topic: 'Mệnh đề phủ định',
    prompt:
      'Mệnh đề phủ định của mệnh đề $P$: "$\\forall x \\in \\mathbb{R}, x^2 + 2x + 5 > 0$" là:',
    options: [
      '$\\overline{P}$: "$\\exists x \\in \\mathbb{R}, x^2 + 2x + 5 \\le 0$"',
      '$\\overline{P}$: "$\\forall x \\in \\mathbb{R}, x^2 + 2x + 5 \\le 0$"',
      '$\\overline{P}$: "$\\exists x \\in \\mathbb{R}, x^2 + 2x + 5 < 0$"',
      '$\\overline{P}$: "$\\exists x \\in \\mathbb{R}, x^2 + 2x + 5 \\neq 0$"',
    ],
    correctIndex: 0,
    explanation:
      'Quy tắc phủ định mệnh đề chứa lượng từ: phủ định của $\\forall$ là $\\exists$, và phủ định của quan hệ $>$ là $\\le$. Do đó mệnh đề phủ định là $\\overline{P}$: "$\\exists x \\in \\mathbb{R}, x^2 + 2x + 5 \\le 0$".',
  },
  {
    id: 10,
    topic: 'Mệnh đề phủ định',
    prompt:
      'Mệnh đề phủ định của mệnh đề $Q$: "$\\exists x \\in \\mathbb{Z}, x^2 - 3 = 0$" là:',
    options: [
      '$\\overline{Q}$: "$\\forall x \\in \\mathbb{Z}, x^2 - 3 \\neq 0$"',
      '$\\overline{Q}$: "$\\exists x \\in \\mathbb{Z}, x^2 - 3 \\neq 0$"',
      '$\\overline{Q}$: "$\\forall x \\in \\mathbb{Z}, x^2 - 3 = 0$"',
      '$\\overline{Q}$: "$\\forall x \\in \\mathbb{R}, x^2 - 3 \\neq 0$"',
    ],
    correctIndex: 0,
    explanation:
      'Khi phủ định mệnh đề có dạng "$\\exists x \\in X, P(x)$", ta đổi $\\exists$ thành $\\forall$ (giữ nguyên tập hợp $\\mathbb{Z}$) và phủ định tính chất $P(x)$ ($=$ thành $\\neq$). Vậy $\\overline{Q}$: "$\\forall x \\in \\mathbb{Z}, x^2 - 3 \\neq 0$".',
  },
  {
    id: 11,
    topic: 'Mệnh đề phủ định',
    prompt:
      'Cho mệnh đề $P$: "Mọi học sinh lớp 10A đều thích học môn Toán". Mệnh đề phủ định $\\overline{P}$ là:',
    options: [
      '"Có ít nhất một học sinh lớp 10A không thích học môn Toán."',
      '"Mọi học sinh lớp 10A đều không thích học môn Toán."',
      '"Có ít nhất một học sinh lớp 10A thích học môn Toán."',
      '"Không có học sinh nào của lớp 10A thích học môn Toán."',
    ],
    correctIndex: 0,
    explanation:
      'Mệnh đề ban đầu có dạng "Với mọi $x$, $P(x)$". Phủ định của "Mọi..." là "Tồn tại ít nhất một..." không thỏa mãn tính chất đó. Vậy $\\overline{P}$ là: "Có ít nhất một học sinh lớp 10A không thích học môn Toán."',
  },
  {
    id: 12,
    topic: 'Mệnh đề kéo theo, đảo & tương đương',
    prompt:
      'Cho hai mệnh đề $P$: "$\\sqrt{2}$ là số hữu tỉ" và $Q$: "$2 + 3 = 5$". Phát biểu và xét tính đúng sai của mệnh đề kéo theo $P \\Rightarrow Q$.',
    options: [
      '"Nếu $\\sqrt{2}$ là số hữu tỉ thì $2 + 3 = 5$", đây là mệnh đề ĐÚNG.',
      '"Nếu $\\sqrt{2}$ là số hữu tỉ thì $2 + 3 = 5$", đây là mệnh đề SAI.',
      '"Nếu $2 + 3 = 5$ thì $\\sqrt{2}$ là số hữu tỉ", đây là mệnh đề ĐÚNG.',
      '"$\\sqrt{2}$ là số hữu tỉ khi và chỉ khi $2 + 3 = 5$", đây là mệnh đề ĐÚNG.',
    ],
    correctIndex: 0,
    explanation:
      'Mệnh đề kéo theo $P \\Rightarrow Q$ được phát biểu là "Nếu $P$ thì $Q$", tức là "Nếu $\\sqrt{2}$ là số hữu tỉ thì $2 + 3 = 5$". Mệnh đề $P \\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai. Ở đây $P$ sai và $Q$ đúng nên $P \\Rightarrow Q$ là mệnh đề ĐÚNG.',
  },
  {
    id: 13,
    topic: 'Mệnh đề kéo theo, đảo & tương đương',
    prompt:
      'Cho mệnh đề: "Nếu tam giác $ABC$ đều thì tam giác $ABC$ cân". Mệnh đề đảo của mệnh đề trên là:',
    options: [
      '"Nếu tam giác $ABC$ cân thì tam giác $ABC$ đều" và mệnh đề đảo này SAI.',
      '"Nếu tam giác $ABC$ cân thì tam giác $ABC$ đều" và mệnh đề đảo này ĐÚNG.',
      '"Nếu tam giác $ABC$ không đều thì tam giác $ABC$ không cân" và mệnh đề này SAI.',
      '"Tam giác $ABC$ đều khi và chỉ khi tam giác $ABC$ cân" và mệnh đề này ĐÚNG.',
    ],
    correctIndex: 0,
    explanation:
      'Mệnh đề đảo của $P \\Rightarrow Q$ là $Q \\Rightarrow P$, tức là: "Nếu tam giác $ABC$ cân thì tam giác $ABC$ đều". Mệnh đề đảo này SAI vì một tam giác cân có thể không đều (chẳng hạn tam giác có độ dài ba cạnh là $5, 5, 6$).',
  },
  {
    id: 14,
    topic: 'Mệnh đề kéo theo, đảo & tương đương',
    prompt:
      'Trong các cặp mệnh đề $P$ và $Q$ sau đây, cặp nào là hai mệnh đề tương đương ($P \\Leftrightarrow Q$ đúng)?',
    options: [
      '$P$: "Tứ giác $ABCD$ là hình vuông" và $Q$: "Tứ giác $ABCD$ là hình chữ nhật có hai đường chéo vuông góc".',
      '$P$: "$x = 2$" và $Q$: "$x^2 = 4$" (với $x \\in \\mathbb{R}$).',
      '$P$: "Số tự nhiên $n$ chia hết cho $6$" và $Q$: "Số tự nhiên $n$ chia hết cho $3$".',
      '$P$: "Tam giác $ABC$ vuông tại $A$" và $Q$: "Tam giác $ABC$ có $AB^2 + BC^2 = AC^2$".',
    ],
    correctIndex: 0,
    explanation:
      'Hai mệnh đề $P$ và $Q$ tương đương khi cả $P \\Rightarrow Q$ và $Q \\Rightarrow P$ đều đúng. Một tứ giác là hình vuông khi và chỉ khi nó là hình chữ nhật có hai đường chéo vuông góc. Các cặp còn lại không tương đương vì: $x^2 = 4 \\Rightarrow x = \\pm 2$; $n$ chia hết cho $3$ chưa chắc chia hết cho $6$ (ví dụ $n = 3$); tam giác vuông tại $A$ phải có $AB^2 + AC^2 = BC^2$.',
  },
  {
    id: 15,
    topic: 'Mệnh đề kéo theo, đảo & tương đương',
    prompt:
      'Cho hai mệnh đề $P$: "$a$ và $b$ đều chia hết cho $3$" và $Q$: "$a + b$ chia hết cho $3$" (với $a, b \\in \\mathbb{Z}$). Phát biểu nào sau đây đúng?',
    options: [
      '$P$ là điều kiện đủ để có $Q$.',
      '$P$ là điều kiện cần để có $Q$.',
      '$P$ là điều kiện cần và đủ để có $Q$.',
      '$Q$ là điều kiện đủ để có $P$.',
    ],
    correctIndex: 0,
    explanation:
      'Nếu $a$ và $b$ đều chia hết cho $3$ thì tổng $a + b$ chia hết cho $3$, suy ra $P \\Rightarrow Q$ đúng. Vì $P \\Rightarrow Q$ đúng nên $P$ là điều kiện đủ để có $Q$ (và $Q$ là điều kiện cần để có $P$). Ngược lại, $Q \\Rightarrow P$ sai (ví dụ $a = 1, b = 2$ có $a + b = 3$ chia hết cho $3$ nhưng $a, b$ không chia hết cho $3$) nên $P$ không phải điều kiện cần để có $Q$.',
  },
];

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const OPTION_LABELS: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];

export function prepareQuizSet(
  count: number = QUESTIONS_PER_QUIZ,
  previousIds?: number[]
): PreparedQuestion[] {
  let pool = QUESTION_BANK;

  // Khi tạo đề mới, ưu tiên rút các câu khác với đề vừa làm để học sinh luyện tập đa dạng hơn
  if (previousIds && previousIds.length > 0 && QUESTION_BANK.length - previousIds.length >= count) {
    const unseen = QUESTION_BANK.filter((q) => !previousIds.includes(q.id));
    if (unseen.length >= count) {
      pool = unseen;
    }
  }

  const selected = shuffleArray(pool).slice(0, count);

  return selected.map((question) => {
    const taggedOptions = question.options.map((text, index) => ({
      text,
      isCorrect: index === question.correctIndex,
    }));

    const shuffled = shuffleArray(taggedOptions);
    const labeledOptions: ShuffledOption[] = shuffled.map((opt, idx) => ({
      label: OPTION_LABELS[idx],
      text: opt.text,
      isCorrect: opt.isCorrect,
    }));

    const correctOptionIndex = labeledOptions.findIndex((opt) => opt.isCorrect);

    return {
      id: question.id,
      topic: question.topic,
      prompt: question.prompt,
      options: labeledOptions,
      correctOptionIndex,
      explanation: question.explanation,
    };
  });
}
