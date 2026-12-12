import { MCQ } from '../components/WBJEEAssignments';

// Mock-06: Special Series (Sum of Powers) & Sigma Identities (15 MCQs)
export const apGpMock6MCQs: MCQ[] = [
  {
    id: 'alg-2-m6-1',
    question: '$1^2 + 3^2 + 5^2 + \\dots + (2n-1)^2$ ধারাটির সমষ্টি কত?',
    options: ['$\\frac{n(2n-1)(2n+1)}{3}$', '$\\frac{n(n+1)(2n+1)}{6}$', '$\\frac{n(4n^2+1)}{3}$', '$\\frac{n(2n-1)(2n+1)}{6}$'],
    correctAnswer: 0,
    explanation: '$S_n = \\sum_{r=1}^n (2r-1)^2 = \\sum_{r=1}^n (4r^2 - 4r + 1) = \\frac{4n(n+1)(2n+1)}{6} - 2n(n+1) + n = \\frac{n(4n^2-1)}{3} = \\frac{n(2n-1)(2n+1)}{3}$।'
  },
  {
    id: 'alg-2-m6-2',
    question: '$\\frac{1^3}{1} + \\frac{1^3+2^3}{1+3} + \\frac{1^3+2^3+3^3}{1+3+5} + \\dots$ ধারাটির প্রথম $n$ সংখ্যক পদের সমষ্টি কত?',
    options: ['$\\frac{n(2n^2+9n+13)}{12}$', '$\\frac{n(2n^2+9n+13)}{24}$', '$\\frac{n(n+1)(n+2)}{24}$', '$\\frac{n(2n^2+6n+13)}{24}$'],
    correctAnswer: 1,
    explanation: 'সাধারণ পদ $T_r = \\frac{[r(r+1)/2]^2}{r^2} = \\frac{(r+1)^2}{4}$। সুতরাং $S_n = \\frac{1}{4}\\sum_{r=1}^n (r^2 + 2r + 1) = \\frac{1}{4}\\left[\\frac{n(n+1)(2n+1)}{6} + n(n+1) + n\\right] = \\frac{n(2n^2+9n+13)}{24}$।'
  },
  {
    id: 'alg-2-m6-3',
    question: '$\\sum_{k=1}^{n} \\left(\\sum_{j=1}^{k} j\\right)$ এর মান কত?',
    options: ['$\\frac{n(n+1)(n+2)}{3}$', '$\\frac{n(n+1)(2n+1)}{6}$', '$\\frac{n(n+1)(n+2)}{6}$', '$\\frac{n(n+1)}{2}$'],
    correctAnswer: 2,
    explanation: '$\\sum_{j=1}^k j = \\frac{k(k+1)}{2}$। অতএব মোট সমষ্টি $= \\frac{1}{2}\\sum_{k=1}^n k(k+1) = \\frac{1}{2} \\cdot \\frac{n(n+1)(n+2)}{3} = \\frac{n(n+1)(n+2)}{6}$।'
  },
  {
    id: 'alg-2-m6-4',
    question: '$1^2 - 2^2 + 3^2 - 4^2 + \\dots + (2n-1)^2 - (2n)^2$ ধারাটির যোগফল কত?',
    options: ['$n(2n+1)$', '$-n(n+1)$', '$-2n(2n+1)$', '$-n(2n+1)$'],
    correctAnswer: 3,
    explanation: 'জোড়ায় জোড়ায় সাজালে পাই: $(1^2-2^2) + (3^2-4^2) + \\dots + [(2n-1)^2-(2n)^2] = -(1+2+3+4+\\dots+2n) = -\\frac{2n(2n+1)}{2} = -n(2n+1)$।'
  },
  {
    id: 'alg-2-m6-5',
    question: '$1^3 + 3^3 + 5^3 + \\dots + (2n-1)^3$ এর সমষ্টি কত?',
    options: ['$n^2(2n^2-1)$', '$n^2(2n^2+1)$', '$n(2n^2-1)$', '$2n^2(n^2-1)$'],
    correctAnswer: 0,
    explanation: '$\\sum_{r=1}^{2n} r^3 - \\sum_{r=1}^n (2r)^3 = [n(2n+1)]^2 - 8\\left[\\frac{n(n+1)}{2}\\right]^2 = n^2(4n^2+4n+1) - 2n^2(n^2+2n+1) = n^2(2n^2-1)$।'
  },
  {
    id: 'alg-2-m6-6',
    question: '$\\frac{1}{1} + \\frac{1+2}{2} + \\frac{1+2+3}{3} + \\dots + \\frac{1+2+\\dots+n}{n}$ এর মান কত?',
    options: ['$\\frac{n(n+1)}{4}$', '$\\frac{n(n+3)}{4}$', '$\\frac{n(n+3)}{2}$', '$\\frac{n(n+2)}{4}$'],
    correctAnswer: 1,
    explanation: '$T_r = \\frac{r(r+1)/2}{r} = \\frac{r+1}{2}$। অতএব $S_n = \\frac{1}{2}\\sum_{r=1}^n (r+1) = \\frac{1}{2}\\left[\\frac{n(n+1)}{2} + n\\right] = \\frac{n(n+3)}{4}$।'
  },
  {
    id: 'alg-2-m6-7',
    question: 'যদি $\\sum_{r=1}^{n} T_r = \\frac{n(n+1)(n+2)}{6}$ হয়, তবে $\\sum_{r=1}^{n} \\frac{1}{T_r}$ এর মান কত?',
    options: ['$\\frac{n}{n+1}$', '$\\frac{2(n+1)}{n}$', '$\\frac{2n}{n+1}$', '$\\frac{n+1}{2n}$'],
    correctAnswer: 2,
    explanation: '$T_r = S_r - S_{r-1} = \\frac{r(r+1)}{2} \\implies \\frac{1}{T_r} = \\frac{2}{r(r+1)} = 2\\left(\\frac{1}{r} - \\frac{1}{r+1}\\right)$। অতএব $\\sum_{r=1}^n \\frac{1}{T_r} = 2\\left(1 - \\frac{1}{n+1}\\right) = \\frac{2n}{n+1}$।'
  },
  {
    id: 'alg-2-m6-8',
    question: 'যদি $S_1 = \\sum_{r=1}^{n} r$, $S_2 = \\sum_{r=1}^{n} r^2$ এবং $S_3 = \\sum_{r=1}^{n} r^3$ হয়, তবে $\\frac{9S_2^2}{S_3(1 + 8S_1)}$ এর মান কত?',
    options: ['$3$', '$2$', '$9$', '$1$'],
    correctAnswer: 3,
    explanation: '$1 + 8S_1 = 1 + 4n(n+1) = (2n+1)^2$ এবং $S_3 = \\left[\\frac{n(n+1)}{2}\\right]^2$। আবার $9S_2^2 = 9\\left[\\frac{n(n+1)(2n+1)}{6}\\right]^2 = \\frac{n^2(n+1)^2}{4}(2n+1)^2 = S_3(1 + 8S_1)$। সুতরাং অনুপাতটির মান $1$।'
  },
  {
    id: 'alg-2-m6-9',
    question: '$2 \\cdot 1^2 + 3 \\cdot 2^2 + 4 \\cdot 3^2 + \\dots + (n+1)n^2$ ধারাটির সমষ্টি কত?',
    options: ['$\\frac{n(n+1)(n+2)(3n+1)}{12}$', '$\\frac{n(n+1)(n+2)(3n-1)}{12}$', '$\\frac{n(n+1)(n+2)(2n+1)}{12}$', '$\\frac{n(n+1)(n+2)(3n+1)}{6}$'],
    correctAnswer: 0,
    explanation: '$\\sum_{r=1}^n (r^3 + r^2) = \\frac{n^2(n+1)^2}{4} + \\frac{n(n+1)(2n+1)}{6} = \\frac{n(n+1)}{12}[3n^2 + 7n + 2] = \\frac{n(n+1)(n+2)(3n+1)}{12}$।'
  },
  {
    id: 'alg-2-m6-10',
    question: '$\\sum_{r=1}^{n} \\frac{1^2 + 2^2 + \\dots + r^2}{r(r+1)}$ এর মান কত?',
    options: ['$\\frac{n(n+1)}{6}$', '$\\frac{n(n+2)}{6}$', '$\\frac{n(2n+1)}{6}$', '$\\frac{n(n+2)}{3}$'],
    correctAnswer: 1,
    explanation: '$T_r = \\frac{r(r+1)(2r+1)/6}{r(r+1)} = \\frac{2r+1}{6}$। অতএব $S_n = \\frac{1}{6}\\sum_{r=1}^n (2r+1) = \\frac{1}{6}[n(n+1) + n] = \\frac{n(n+2)}{6}$।'
  },
  {
    id: 'alg-2-m6-11',
    question: '$1 \\cdot 3 + 3 \\cdot 5 + 5 \\cdot 7 + \\dots$ ধারাটির প্রথম $n$ সংখ্যক পদের সমষ্টি কত?',
    options: ['$\\frac{n(4n^2+6n+1)}{3}$', '$\\frac{n(4n^2-6n-1)}{3}$', '$\\frac{n(4n^2+6n-1)}{3}$', '$\\frac{n(4n^2+3n-1)}{3}$'],
    correctAnswer: 2,
    explanation: '$T_r = (2r-1)(2r+1) = 4r^2 - 1$। সুতরাং $S_n = \\frac{4n(n+1)(2n+1)}{6} - n = \\frac{n}{3}[2(2n^2+3n+1) - 3] = \\frac{n(4n^2+6n-1)}{3}$।'
  },
  {
    id: 'alg-2-m6-12',
    question: '$1$ থেকে $n$ পর্যন্ত স্বাভাবিক সংখ্যাগুলির মধ্যে থেকে দুটি করে নিয়ে গুণফলের সমষ্টি $\\sum_{1 \\le i < j \\le n} i \\cdot j$ এর মান কত?',
    options: ['$\\frac{n(n^2-1)(3n+2)}{12}$', '$\\frac{n(n^2-1)(3n-2)}{24}$', '$\\frac{n(n^2+1)(3n+2)}{24}$', '$\\frac{n(n^2-1)(3n+2)}{24}$'],
    correctAnswer: 3,
    explanation: '$\\sum_{1 \\le i < j \\le n} ij = \\frac{1}{2}\\left[\\left(\\sum_{i=1}^n i\\right)^2 - \\sum_{i=1}^n i^2\\right] = \\frac{1}{2}\\left[\\frac{n^2(n+1)^2}{4} - \\frac{n(n+1)(2n+1)}{6}\\right] = \\frac{n(n^2-1)(3n+2)}{24}$।'
  },
  {
    id: 'alg-2-m6-13',
    question: '$1^2 + (1^2 + 2^2) + (1^2 + 2^2 + 3^2) + \\dots$ ধারাটির প্রথম $n$ পদের সমষ্টি কত?',
    options: ['$\\frac{n(n+1)^2(n+2)}{12}$', '$\\frac{n(n+1)(n+2)^2}{12}$', '$\\frac{n(n+1)^2(n+2)}{6}$', '$\\frac{n^2(n+1)(n+2)}{12}$'],
    correctAnswer: 0,
    explanation: '$T_r = \\frac{r(r+1)(2r+1)}{6} = \\frac{2r^3 + 3r^2 + r}{6}$। অতএব $S_n = \\frac{1}{6}\\left[\\frac{n^2(n+1)^2}{2} + \\frac{n(n+1)(2n+1)}{2} + \\frac{n(n+1)}{2}\\right] = \\frac{n(n+1)^2(n+2)}{12}$।'
  },
  {
    id: 'alg-2-m6-14',
    question: '$\\sum_{r=1}^{10} r(r+1)(r+2)$ এর মান কত?',
    options: ['$4280$', '$4290$', '$4390$', '$3960$'],
    correctAnswer: 1,
    explanation: '$\\sum_{r=1}^n r(r+1)(r+2) = \\frac{n(n+1)(n+2)(n+3)}{4}$। এখানে $n=10$ বসালে পাই $\\frac{10 \\times 11 \\times 12 \\times 13}{4} = 4290$।'
  },
  {
    id: 'alg-2-m6-15',
    question: 'যদি $\\sum_{r=1}^{n} (2r-1) = 144$ এবং $\\sum_{r=1}^{k} r^3 = 1296$ হয়, তবে $(n + k)$ এর মান কত?',
    options: ['$18$', '$21$', '$20$', '$24$'],
    correctAnswer: 2,
    explanation: '$\\sum_{r=1}^n (2r-1) = n^2 = 144 \\implies n = 12$। আবার $\\left[\\frac{k(k+1)}{2}\\right]^2 = 1296 = 36^2 \\implies k(k+1) = 72 \\implies k = 8$। সুতরাং $n + k = 12 + 8 = 20$।'
  }
];

// Mock-07: AM-GM-HM Inequalities & Optimization (15 MCQs)
export const apGpMock7MCQs: MCQ[] = [
  {
    id: 'alg-2-m7-1',
    question: 'যদি $x > 0$ হয়, তবে $4x + \\frac{9}{x}$ রাশিটির সর্বনিম্ন মান কত?',
    options: ['$6$', '$12$', '$13$', '$18$'],
    correctAnswer: 1,
    explanation: '$AM \\ge GM$ উপপাদ্য অনুযায়ী, $\\frac{4x + 9/x}{2} \\ge \\sqrt{4x \\cdot \\frac{9}{x}} = \\sqrt{36} = 6 \\implies 4x + \\frac{9}{x} \\ge 12$।'
  },
  {
    id: 'alg-2-m7-2',
    question: 'যেকোনো ধনাত্মক বাস্তব সংখ্যা $a, b, c$ এর জন্য $(a+b+c)\\left(\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}\\right)$ এর সর্বনিম্ন মান কত?',
    options: ['$3$', '$6$', '$9$', '$27$'],
    correctAnswer: 2,
    explanation: '$AM \\ge HM$ থেকে পাই, $\\frac{a+b+c}{3} \\ge \\frac{3}{\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}} \\implies (a+b+c)\\left(\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}\\right) \\ge 9$।'
  },
  {
    id: 'alg-2-m7-3',
    question: 'যদি $x, y, z > 0$ এবং $x + y + z = 12$ হয়, তবে $xy^2z^3$ এর সর্বোচ্চ মান কত?',
    options: ['$3456$', '$4096$', '$5184$', '$6912$'],
    correctAnswer: 3,
    explanation: '$x, \\frac{y}{2}, \\frac{y}{2}, \\frac{z}{3}, \\frac{z}{3}, \\frac{z}{3}$ এই $6$-টি ধনাত্মক সংখ্যার উপর $AM \\ge GM$ প্রয়োগ করলে: $\\frac{x + y + z}{6} \\ge \\left(x \\cdot \\frac{y^2}{4} \\cdot \\frac{z^3}{27}\\right)^{1/6} \\implies \\frac{xy^2z^3}{108} \\le 2^6 = 64 \\implies xy^2z^3 \\le 6912$।'
  },
  {
    id: 'alg-2-m7-4',
    question: 'যদি $a, b, c > 0$ এবং $abc = 8$ হয়, তবে $(1+a)(1+b)(1+c)$ এর সর্বনিম্ন মান কত?',
    options: ['$27$', '$16\\sqrt{2}$', '$24$', '$8$'],
    correctAnswer: 0,
    explanation: '$(1+a)(1+b)(1+c) = 1 + (a+b+c) + (ab+bc+ca) + abc$। $AM \\ge GM$ অনুযায়ী $a+b+c \\ge 3(abc)^{1/3} = 6$ এবং $ab+bc+ca \\ge 3(a^2b^2c^2)^{1/3} = 12$। অতএব সর্বনিম্ন মান $= 1 + 6 + 12 + 8 = 27$ (যখন $a=b=c=2$)।'
  },
  {
    id: 'alg-2-m7-5',
    question: 'যেকোনো বাস্তব সংখ্যা $x$ এর জন্য $2^x + 2^{1-x}$ এর সর্বনিম্ন মান কত?',
    options: ['$2$', '$2\\sqrt{2}$', '$3$', '$4$'],
    correctAnswer: 1,
    explanation: 'যেহেতু $2^x > 0$ এবং $2^{1-x} > 0$, তাই $\\frac{2^x + 2^{1-x}}{2} \\ge \\sqrt{2^x \\cdot 2^{1-x}} = \\sqrt{2} \\implies 2^x + 2^{1-x} \\ge 2\\sqrt{2}$।'
  },
  {
    id: 'alg-2-m7-6',
    question: 'যদি $a, b, c$ একটি ত্রিভুজের তিনটি বাহুর দৈর্ঘ্য হয়, তবে $(a+b-c)(b+c-a)(c+a-b)$ এবং $abc$ এর মধ্যে সম্পর্ক কী?',
    options: ['$(a+b-c)(b+c-a)(c+a-b) \\ge abc$', '$(a+b-c)(b+c-a)(c+a-b) = 2abc$', '$(a+b-c)(b+c-a)(c+a-b) \\le abc$', '$(a+b-c)(b+c-a)(c+a-b) > 2abc$'],
    correctAnswer: 2,
    explanation: 'ধরি $x=b+c-a > 0, y=c+a-b > 0, z=a+b-c > 0$। তাহলে $a=\\frac{y+z}{2} \\ge \\sqrt{yz}$, $b=\\frac{z+x}{2} \\ge \\sqrt{zx}$, $c=\\frac{x+y}{2} \\ge \\sqrt{xy}$। গুণ করলে পাই $abc \\ge xyz$, অর্থাৎ $(a+b-c)(b+c-a)(c+a-b) \\le abc$।'
  },
  {
    id: 'alg-2-m7-7',
    question: 'যদি $a_1, a_2, \\dots, a_n$ ধনাত্মক সংখ্যা হয় এবং $a_1 a_2 \\cdots a_n = 1$ হয়, তবে $(1+a_1)(1+a_2)\\cdots(1+a_n)$ এর সর্বনিম্ন মান কত?',
    options: ['$n$', '$2n$', '$2^n - 1$', '$2^n$'],
    correctAnswer: 3,
    explanation: 'প্রতিটি পদ $1 + a_k \\ge 2\\sqrt{a_k}$। সব পদ গুণ করে পাই $(1+a_1)(1+a_2)\\cdots(1+a_n) \\ge 2^n \\sqrt{a_1 a_2 \\cdots a_n} = 2^n$।'
  },
  {
    id: 'alg-2-m7-8',
    question: 'যেকোনো ধনাত্মক বাস্তব সংখ্যা $a, b, c$ এর জন্য $\\frac{a}{b+c} + \\frac{b}{c+a} + \\frac{c}{a+b}$ এর সর্বনিম্ন মান কত?',
    options: ['$\\frac{3}{2}$', '$3$', '$1$', '$2$'],
    correctAnswer: 0,
    explanation: 'ধরি $S = \\frac{a}{b+c} + \\frac{b}{c+a} + \\frac{c}{a+b}$। তাহলে $S + 3 = (a+b+c)\\left(\\frac{1}{b+c} + \\frac{1}{c+a} + \\frac{1}{a+b}\\right) = \\frac{1}{2}[(b+c)+(c+a)+(a+b)]\\left(\\frac{1}{b+c}+\\frac{1}{c+a}+\\frac{1}{a+b}\\right) \\ge \\frac{9}{2}$। অতএব $S \\ge \\frac{9}{2} - 3 = \\frac{3}{2}$।'
  },
  {
    id: 'alg-2-m7-9',
    question: 'যদি $x > 1$ হয়, তবে $\\log_{10} x + \\log_x 100$ রাশিটির সর্বনিম্ন মান কত?',
    options: ['$2$', '$2\\sqrt{2}$', '$3$', '$4$'],
    correctAnswer: 1,
    explanation: '$x > 1 \\implies \\log_{10} x > 0$। প্রদত্ত রাশি $= \\log_{10} x + \\frac{2}{\\log_{10} x} \\ge 2\\sqrt{\\log_{10} x \\cdot \\frac{2}{\\log_{10} x}} = 2\\sqrt{2}$ (সাম্য ঘটে যখন $x = 10^{\\sqrt{2}}$)।'
  },
  {
    id: 'alg-2-m7-10',
    question: 'যদি $a, b, c > 0$ হয়, তবে $\\frac{a}{b} + \\frac{b}{c} + \\frac{c}{a}$ এর সর্বনিম্ন মান কত?',
    options: ['$1$', '$2$', '$3$', '$6$'],
    correctAnswer: 2,
    explanation: 'তিনটি ধনাত্মক সংখ্যার উপর $AM \\ge GM$ প্রয়োগ করলে: $\\frac{\\frac{a}{b} + \\frac{b}{c} + \\frac{c}{a}}{3} \\ge \\left(\\frac{a}{b} \\cdot \\frac{b}{c} \\cdot \\frac{c}{a}\\right)^{1/3} = 1 \\implies \\frac{a}{b} + \\frac{b}{c} + \\frac{c}{a} \\ge 3$।'
  },
  {
    id: 'alg-2-m7-11',
    question: 'যদি $x^4 - 4x^3 + ax^2 + bx + 1 = 0$ সমীকরণের চারটি মূলই ধনাত্মক বাস্তব সংখ্যা হয়, তবে $(a, b)$ এর মান কত?',
    options: ['$(4, -6)$', '$(6, 4)$', '$(-6, 4)$', '$(6, -4)$'],
    correctAnswer: 3,
    explanation: 'চারটি ধনাত্মক মূলের যোগফল $4$ ও গুণফল $1$। অর্থাৎ $AM = \\frac{4}{4} = 1$ এবং $GM = 1^{1/4} = 1$। যেহেতু $AM = GM$, সব মূলই $1$। তাই সমীকরণটি $(x-1)^4 = x^4 - 4x^3 + 6x^2 - 4x + 1 = 0$, অর্থাৎ $(a, b) = (6, -4)$।'
  },
  {
    id: 'alg-2-m7-12',
    question: 'যদি $0 < x < \\frac{\\pi}{2}$ হয়, তবে $9\\tan^2 x + 4\\cot^2 x$ এর সর্বনিম্ন মান কত?',
    options: ['$12$', '$13$', '$6$', '$10$'],
    correctAnswer: 0,
    explanation: '$AM \\ge GM$ অনুযায়ী, $9\\tan^2 x + 4\\cot^2 x \\ge 2\\sqrt{9\\tan^2 x \\cdot 4\\cot^2 x} = 2\\sqrt{36} = 12$।'
  },
  {
    id: 'alg-2-m7-13',
    question: 'যদি $a, b, c > 0$ এবং $a + b + c = 1$ হয়, তবে $(1-a)(1-b)(1-c)$ এর সর্বোচ্চ মান কত?',
    options: ['$\\frac{1}{27}$', '$\\frac{8}{27}$', '$\\frac{4}{27}$', '$\\frac{1}{8}$'],
    correctAnswer: 1,
    explanation: 'এখানে $(1-a)+(1-b)+(1-c) = 3 - (a+b+c) = 2$। যেহেতু $1-a, 1-b, 1-c > 0$, তাই $[(1-a)(1-b)(1-c)]^{1/3} \\le \\frac{2}{3} \\implies (1-a)(1-b)(1-c) \\le \\frac{8}{27}$।'
  },
  {
    id: 'alg-2-m7-14',
    question: 'যেকোনো বাস্তব সংখ্যা $x$ এর জন্য $\\frac{x^2 + 5}{\\sqrt{x^2 + 4}}$ এর সর্বনিম্ন মান কত?',
    options: ['$2$', '$\\sqrt{5}$', '$\\frac{5}{2}$', '$3$'],
    correctAnswer: 2,
    explanation: 'ধরি $t = \\sqrt{x^2 + 4} \\ge 2$। রাশিটি হলো $f(t) = \\frac{t^2 + 1}{t} = t + \\frac{1}{t}$। যেহেতু $[2, \\infty)$ অন্তরালে $f\'(t) = 1 - \\frac{1}{t^2} > 0$, তাই $t = 2$ (অর্থাৎ $x = 0$) বিন্দুতে সর্বনিম্ন মান $= 2 + \\frac{1}{2} = \\frac{5}{2}$।'
  },
  {
    id: 'alg-2-m7-15',
    question: 'যদি $n > 1$ একটি ধনাত্মক পূর্ণসংখ্যা হয়, তবে নিচের কোন অসমতাটি সর্বদা সত্য?',
    options: ['$n! > \\left(\\frac{n+1}{2}\\right)^n$', '$n! = \\left(\\frac{n+1}{2}\\right)^n$', '$n! \\ge n^n$', '$n! < \\left(\\frac{n+1}{2}\\right)^n$'],
    correctAnswer: 3,
    explanation: '$1, 2, \\dots, n$ ($n > 1$) সংখ্যাগুলি অসমান ধনাত্মক সংখ্যা হওয়ায় $AM > GM$। অর্থাৎ $\\frac{1+2+\\dots+n}{n} > (n!)^{1/n} \\implies \\frac{n+1}{2} > (n!)^{1/n} \\implies n! < \\left(\\frac{n+1}{2}\\right)^n$।'
  }
];

// Mock-08: Logarithmic, Trigonometric & Matrix/Determinant Progressions (15 MCQs)
export const apGpMock8MCQs: MCQ[] = [
  {
    id: 'alg-2-m8-1',
    question: 'যদি $\\log_3 2, \\log_3(2^x - 5)$ এবং $\\log_3\\left(2^x - \\frac{7}{2}\\right)$ সমান্তর প্রগতিতে (A.P.) থাকে, তবে $x$ এর মান কত?',
    options: ['$2$', '$3$', '$4$', '$2$ অথবা $3$'],
    correctAnswer: 1,
    explanation: 'ধরি $t = 2^x$। সমান্তর প্রগতির শর্তানুযায়ী $(t - 5)^2 = 2\\left(t - \\frac{7}{2}\\right) \\implies t^2 - 12t + 32 = 0 \\implies t = 4$ বা $8$। কিন্তু $t - 5 > 0$ হওয়ায় $t = 8 \\implies 2^x = 8 \\implies x = 3$।'
  },
  {
    id: 'alg-2-m8-2',
    question: 'যদি $\\sin\\theta, \\cos\\theta, \\tan\\theta$ গুণোত্তর প্রগতিতে (G.P.) থাকে, তবে $\\cot^6\\theta - \\cot^2\\theta$ এর মান কত?',
    options: ['$1$', '$0$', '$-1$', '$2$'],
    correctAnswer: 0,
    explanation: '$\\cos^2\\theta = \\sin\\theta \\tan\\theta = \\frac{\\sin^2\\theta}{\\cos\\theta} \\implies \\cos^3\\theta = \\sin^2\\theta$। উভয়পক্ষকে $\\sin^3\\theta$ দিয়ে ভাগ করলে $\\cot^3\\theta = \\text{cosec}\\,\\theta \\implies \\cot^6\\theta = \\text{cosec}^2\\theta = 1 + \\cot^2\\theta \\implies \\cot^6\\theta - \\cot^2\\theta = 1$।'
  },
  {
    id: 'alg-2-m8-3',
    question: 'যদি $a, b, c$ একটি সমান্তর প্রগতির পরপর তিনটি পদ হয় (সাধারণ অন্তর $d$), তবে নির্ণায়ক $\\Delta = \\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^2 & b^2 & c^2 \\end{vmatrix}$ এর মান কত?',
    options: ['$0$', '$d^3$', '$2d^3$', '$6d^3$'],
    correctAnswer: 2,
    explanation: 'এটি ভ্যান্ডারমন্ড নির্ণায়ক, যার মান $(b-a)(c-b)(c-a)$। যেহেতু $b-a=d, c-b=d$ এবং $c-a=2d$, তাই $\\Delta = d \\cdot d \\cdot 2d = 2d^3$।'
  },
  {
    id: 'alg-2-m8-4',
    question: 'যদি $\\frac{1}{\\log_a x}, \\frac{1}{\\log_b x}, \\frac{1}{\\log_c x}$ সমান্তর প্রগতিতে (A.P.) থাকে ($x > 0, x \\neq 1$), তবে $a, b, c$ কোন প্রগতিতে আছে?',
    options: ['সমান্তর প্রগতি (A.P.)', 'বিপরীত প্রগতি (H.P.)', 'বর্গের সমান্তর প্রগতি', 'গুণোত্তর প্রগতি (G.P.)'],
    correctAnswer: 3,
    explanation: '$\\frac{1}{\\log_a x} = \\log_x a$। অর্থাৎ $\\log_x a, \\log_x b, \\log_x c$ সমান্তর প্রগতিতে আছে। অতএব $2\\log_x b = \\log_x a + \\log_x c \\implies b^2 = ac$, যা নির্দেশ করে $a, b, c$ গুণোত্তর প্রগতিতে (G.P.) আছে।'
  },
  {
    id: 'alg-2-m8-5',
    question: 'যদি $\\sin x, \\sin 2x, \\sin 3x$ সমান্তর প্রগতিতে (A.P.) থাকে এবং $0 < x < \\pi$ হয়, তবে $x$ এর মান কত?',
    options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{6}$'],
    correctAnswer: 0,
    explanation: '$2\\sin 2x = \\sin x + \\sin 3x = 2\\sin 2x \\cos x \\implies 2\\sin 2x (1 - \\cos x) = 0$। যেহেতু $0 < x < \\pi$, $\\cos x \\neq 1$, তাই $\\sin 2x = 0 \\implies 2x = \\pi \\implies x = \\frac{\\pi}{2}$।'
  },
  {
    id: 'alg-2-m8-6',
    question: 'যদি $\\sum_{k=0}^{\\infty} \\log_{2^{2^k}} x = 4$ হয়, তবে $x$ এর মান কত?',
    options: ['$2$', '$4$', '$8$', '$16$'],
    correctAnswer: 1,
    explanation: '$\\sum_{k=0}^{\\infty} \\frac{1}{2^k} \\log_2 x = \\left(1 + \\frac{1}{2} + \\frac{1}{4} + \\dots\\right) \\log_2 x = 2\\log_2 x = 4 \\implies \\log_2 x = 2 \\implies x = 4$।'
  },
  {
    id: 'alg-2-m8-7',
    question: 'যদি $e^{\\left(\\sin^2 x + \\sin^4 x + \\sin^6 x + \\dots \\infty\\right)\\ln 2}$ রাশিটি $t^2 - 9t + 8 = 0$ সমীকরণকে সিদ্ধ করে ($0 < x < \\frac{\\pi}{2}$), তবে $\\frac{\\cos x}{\\cos x + \\sin x}$ এর মান কত?',
    options: ['$\\frac{\\sqrt{3}+1}{2}$', '$\\frac{\\sqrt{3}-1}{4}$', '$\\frac{\\sqrt{3}-1}{2}$', '$\\frac{1}{2}$'],
    correctAnswer: 2,
    explanation: '$\\sin^2 x + \\sin^4 x + \\dots = \\frac{\\sin^2 x}{1-\\sin^2 x} = \\tan^2 x$। প্রদত্ত রাশি $t = 2^{\\tan^2 x}$। সমীকরণের মূল $1, 8$; কিন্তু $0 < x < \\frac{\\pi}{2}$ হওয়ায় $t > 1 \\implies 2^{\\tan^2 x} = 8 \\implies \\tan x = \\sqrt{3}$। সুতরাং $\\frac{\\cos x}{\\cos x+\\sin x} = \\frac{1}{1+\\sqrt{3}} = \\frac{\\sqrt{3}-1}{2}$।'
  },
  {
    id: 'alg-2-m8-8',
    question: 'যদি $\\cos(\\theta - \\alpha), \\cos\\theta, \\cos(\\theta + \\alpha)$ বিপরীত প্রগতিতে (H.P.) থাকে ($\\cos\\alpha \\neq 1$), তবে $\\cos^2\\theta \\sec^2\\left(\\frac{\\alpha}{2}\\right)$ এর মান কত?',
    options: ['$1$', '$\\sqrt{2}$', '$\\frac{1}{2}$', '$2$'],
    correctAnswer: 3,
    explanation: '$\\frac{2}{\\cos\\theta} = \\frac{1}{\\cos(\\theta-\\alpha)} + \\frac{1}{\\cos(\\theta+\\alpha)} = \\frac{2\\cos\\theta\\cos\\alpha}{\\cos^2\\theta - \\sin^2\\alpha} \\implies \\cos^2\\theta(1 - \\cos\\alpha) = 1 - \\cos^2\\alpha \\implies \\cos^2\\theta = 1 + \\cos\\alpha = 2\\cos^2\\left(\\frac{\\alpha}{2}\\right)$। অতএব $\\cos^2\\theta \\sec^2\\left(\\frac{\\alpha}{2}\\right) = 2$।'
  },
  {
    id: 'alg-2-m8-9',
    question: 'যদি $0 < \\theta < \\frac{\\pi}{2}$ এর জন্য $x = \\sum_{n=0}^{\\infty} \\cos^{2n}\\theta$, $y = \\sum_{n=0}^{\\infty} \\sin^{2n}\\theta$ এবং $z = \\sum_{n=0}^{\\infty} \\cos^{2n}\\theta \\sin^{2n}\\theta$ হয়, তবে নিচের কোনটি সঠিক?',
    options: ['$xyz = x + y + z$', '$xyz = x + y - z$', '$xy + yz + zx = 1$', '$x + y = z$'],
    correctAnswer: 0,
    explanation: '$x = \\frac{1}{\\sin^2\\theta}, y = \\frac{1}{\\cos^2\\theta} \\implies \\frac{1}{x} + \\frac{1}{y} = 1 \\implies xy = x + y$। আবার $z = \\frac{1}{1 - \\cos^2\\theta\\sin^2\\theta} = \\frac{xy}{xy - 1} \\implies xyz = xy + z = x + y + z$।'
  },
  {
    id: 'alg-2-m8-10',
    question: 'যদি $a_1, a_2, a_3, \\dots$ একটি গুণোত্তর প্রগতির ধনাত্মক পদ হয়, তবে নির্ণায়ক $\\Delta = \\begin{vmatrix} \\ln a_1 & \\ln a_2 & \\ln a_3 \\\\ \\ln a_4 & \\ln a_5 & \\ln a_6 \\\\ \\ln a_7 & \\ln a_8 & \\ln a_9 \\end{vmatrix}$ এর মান কত?',
    options: ['$1$', '$0$', '$\\ln r$', '$(\\ln r)^3$'],
    correctAnswer: 1,
    explanation: 'যেহেতু $a_n$ G.P.-তে আছে, $\\ln a_n$ একটি A.P. গঠন করে। $C_2 - C_1$ এবং $C_3 - C_2$ অপারেশন প্রয়োগ করলে দ্বিতীয় ও তৃতীয় স্তম্ভ অভিন্ন হয়ে যায়, ফলে $\\Delta = 0$।'
  },
  {
    id: 'alg-2-m8-11',
    question: 'যদি $x, y, z$ ($>1$) গুণোত্তর প্রগতিতে (G.P.) থাকে, তবে $\\log_x 10, \\log_y 10, \\log_z 10$ কোন প্রগতিতে থাকবে?',
    options: ['সমান্তর প্রগতি (A.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'বিপরীত প্রগতি (H.P.)', 'কোনোটিই নয়'],
    correctAnswer: 2,
    explanation: '$x, y, z$ G.P.-তে থাকায় $\\log_{10} x, \\log_{10} y, \\log_{10} z$ A.P.-তে আছে। সুতরাং তাদের অনোন্যক $\\log_x 10, \\log_y 10, \\log_z 10$ বিপরীত প্রগতিতে (H.P.) আছে।'
  },
  {
    id: 'alg-2-m8-12',
    question: 'যদি একটি ত্রিভুজের কোণগুলি $A, B, C$ সমান্তর প্রগতিতে (A.P.) থাকে এবং বাহুগুলি $a, b, c$ গুণোত্তর প্রগতিতে (G.P.) থাকে, তবে ত্রিভুজটি কী ধরনের হবে?',
    options: ['সমকোণী ত্রিভুজ', 'সমদ্বিবাহু (কিন্তু সমবাহু নয়)', 'স্থূলকোণী ত্রিভুজ', 'সমবাহু ত্রিভুজ'],
    correctAnswer: 3,
    explanation: 'কোণগুলি A.P.-তে থাকায় $B = 60^\\circ$ এবং বাহুগুলি G.P.-তে থাকায় $b^2 = ac$। কোসাইন সূত্র থেকে $\\frac{1}{2} = \\frac{a^2+c^2-ac}{2ac} \\implies (a-c)^2 = 0 \\implies a = c$। যেহেতু $B=60^\\circ$ ও $a=c$, ত্রিভুজটি সমবাহু।'
  },
  {
    id: 'alg-2-m8-13',
    question: 'যদি $0 < x < \\frac{\\pi}{2}$ হয় এবং $\\sum_{n=1}^{\\infty} \\cos^{2n} x = 3$ হয়, তবে $\\tan^2 x$ এর মান কত?',
    options: ['$\\frac{1}{3}$', '$3$', '$\\frac{1}{\\sqrt{3}}$', '$\\sqrt{3}$'],
    correctAnswer: 0,
    explanation: '$\\sum_{n=1}^{\\infty} \\cos^{2n} x = \\frac{\\cos^2 x}{1 - \\cos^2 x} = \\cot^2 x = 3$। অতএব $\\tan^2 x = \\frac{1}{3}$।'
  },
  {
    id: 'alg-2-m8-14',
    question: 'যদি $a, b, c$ সমান্তর প্রগতিতে থাকে (সাধারণ অন্তর $d$), তবে নির্ণায়ক $\\begin{vmatrix} a & b & a\\alpha + b \\\\ b & c & b\\alpha + c \\\\ a\\alpha + b & b\\alpha + c & 0 \\end{vmatrix}$ এর মান কত?',
    options: ['$0$', '$d^2(a\\alpha^2 + 2b\\alpha + c)$', '$-d^2(a\\alpha^2 + 2b\\alpha + c)$', '$d^2(a\\alpha^2 - 2b\\alpha + c)$'],
    correctAnswer: 1,
    explanation: '$C_3 \\to C_3 - (\\alpha C_1 + C_2)$ করলে তৃতীয় স্তম্ভ হয় $(0, 0, -(a\\alpha^2 + 2b\\alpha + c))^T$। বিস্তার করে পাই $\\Delta = -(a\\alpha^2 + 2b\\alpha + c)(ac - b^2)$। যেহেতু $a,b,c$ A.P.-তে আছে, $ac - b^2 = -d^2$। অতএব $\\Delta = d^2(a\\alpha^2 + 2b\\alpha + c)$।'
  },
  {
    id: 'alg-2-m8-15',
    question: 'যদি $S_n = \\sum_{r=1}^{n} \\ln\\left(\\frac{r+1}{r}\\right)$ হয়, তবে $\\sum_{n=1}^{9} e^{S_n}$ এর মান কত?',
    options: ['$45$', '$55$', '$54$', '$44$'],
    correctAnswer: 2,
    explanation: 'টেলিস্কোপিং যোগফলে $S_n = \\ln(n+1) \\implies e^{S_n} = n+1$। অতএব $\\sum_{n=1}^9 (n+1) = 2 + 3 + \\dots + 10 = \\frac{10 \\times 11}{2} - 1 = 54$।'
  }
];

// Mock-09: Mixed WBJEE Previous-Year Style Problems (15 MCQs)
export const apGpMock9MCQs: MCQ[] = [
  {
    id: 'alg-2-m9-1',
    question: 'যদি $a, b, c$ গুণোত্তর প্রগতিতে (G.P.) থাকে এবং $ax^2 + 2bx + c = 0$ ও $dx^2 + 2ex + f = 0$ সমীকরণদ্বয়ের একটি সাধারণ মূল থাকে, তবে $\\frac{d}{a}, \\frac{e}{b}, \\frac{f}{c}$ কোন প্রগতিতে থাকবে?',
    options: ['গুণোত্তর প্রগতি (G.P.)', 'সমান্তর প্রগতি (A.P.)', 'বিপরীত প্রগতি (H.P.)', 'কোনোটিই নয়'],
    correctAnswer: 1,
    explanation: 'ধরি $b=ar, c=ar^2$। প্রথম সমীকরণের নিরূপক $4(b^2-ac)=0$, তাই একমাত্র মূল $x = -\\frac{b}{a} = -r$। এটি দ্বিতীয় সমীকরণে বসালে $dr^2 - 2er + f = 0$। $c = ar^2$ দিয়ে ভাগ করলে $\\frac{d}{a} + \\frac{f}{c} = \\frac{2e}{b}$, অর্থাৎ $\\frac{d}{a}, \\frac{e}{b}, \\frac{f}{c}$ A.P.-তে আছে।'
  },
  {
    id: 'alg-2-m9-2',
    question: 'একটি সমান্তর প্রগতির প্রথম, দ্বিতীয় এবং শেষ পদ যথাক্রমে $a, b$ এবং $2a$। প্রগতিটির সবকটি পদের সমষ্টি কত?',
    options: ['$\\frac{3ab}{2(b-a)}$', '$\\frac{ab}{2(b-a)}$', '$\\frac{3ab}{b-a}$', '$\\frac{3ab}{2(a-b)}$'],
    correctAnswer: 0,
    explanation: 'সাধারণ অন্তর $d = b-a$। শেষ পদ $a + (n-1)(b-a) = 2a \\implies n = \\frac{b}{b-a}$। সমষ্টি $S_n = \\frac{n}{2}(a + 2a) = \\frac{3ab}{2(b-a)}$।'
  },
  {
    id: 'alg-2-m9-3',
    question: 'যদি $1, \\log_9(3^{1-x} + 2), \\log_3(4 \\cdot 3^x - 1)$ সমান্তর প্রগতিতে (A.P.) থাকে, তবে $x$ এর মান কত?',
    options: ['$\\log_3 4$', '$1 + \\log_3 4$', '$1 - \\log_3 4$', '$\\log_4 3$'],
    correctAnswer: 2,
    explanation: '$2\\log_9(3^{1-x}+2) = \\log_3(3^{1-x}+2) = 1 + \\log_3(4\\cdot 3^x - 1) \\implies \\frac{3}{3^x} + 2 = 3(4\\cdot 3^x - 1)$। $t = 3^x > 0$ ধরলে $12t^2 - 5t - 3 = 0 \\implies t = \\frac{3}{4}$। অতএব $x = \\log_3\\left(\\frac{3}{4}\\right) = 1 - \\log_3 4$।'
  },
  {
    id: 'alg-2-m9-4',
    question: 'যদি $\\alpha, \\beta$ সমীকরণ $x^2 - 3x + a = 0$ এর মূল হয় এবং $\\gamma, \\delta$ সমীকরণ $x^2 - 12x + b = 0$ এর মূল হয়, যেখানে $\\alpha, \\beta, \\gamma, \\delta$ একটি বর্ধিষ্ণু গুণোত্তর প্রগতিতে (increasing G.P.) আছে, তবে $a$ ও $b$ এর মান কত?',
    options: ['$a = 2, b = 16$', '$a = 4, b = 32$', '$a = 3, b = 24$', '$a = 2, b = 32$'],
    correctAnswer: 3,
    explanation: 'ধরি পদগুলি $A, Ar, Ar^2, Ar^3$ ($r > 1$)। $A(1+r) = 3$ এবং $Ar^2(1+r) = 12 \\implies r^2 = 4 \\implies r = 2$ এবং $A = 1$। পদগুলি $1, 2, 4, 8$। সুতরাং $a = 1 \\times 2 = 2$ এবং $b = 4 \\times 8 = 32$।'
  },
  {
    id: 'alg-2-m9-5',
    question: 'একটি গুণোত্তর প্রগতির প্রথম পদ $1$। তৃতীয় ও পঞ্চম পদের সমষ্টি $90$ হলে, সাধারণ অনুপাত (Common Ratio) এর বাস্তব মান কী কী হতে পারে?',
    options: ['$\\pm 3$', '$\\pm 2$', '$3$', '$\\pm 9$'],
    correctAnswer: 0,
    explanation: 'প্রশ্নানুসারে, $r^2 + r^4 = 90 \\implies (r^2 - 9)(r^2 + 10) = 0$। বাস্তব সাধারণ অনুপাতের জন্য $r^2 = 9 \\implies r = \\pm 3$।'
  },
  {
    id: 'alg-2-m9-6',
    question: 'যদি $a, b, c$ সমান্তর প্রগতিতে (A.P.) এবং $x, y, z$ গুণোত্তর প্রগতিতে (G.P.) থাকে, তবে $x^{b-c} \\cdot y^{c-a} \\cdot z^{a-b}$ এর মান কত?',
    options: ['$0$', '$1$', '$xyz$', '$abc$'],
    correctAnswer: 1,
    explanation: 'ধরি A.P.-এর সাধারণ অন্তর $d$ এবং G.P.-এর সাধারণ অনুপাত $r$। তাহলে $b-c=-d, c-a=2d, a-b=-d$ এবং $y=xr, z=xr^2$। রাশিটি $= x^{-d}(xr)^{2d}(xr^2)^{-d} = x^0 r^0 = 1$।'
  },
  {
    id: 'alg-2-m9-7',
    question: 'যদি সকল $x, y \\in \\mathbb{N}$ এর জন্য $f(x+y) = f(x)f(y)$, $f(1) = 3$ এবং $\\sum_{x=1}^{n} f(x) = 120$ হয়, তবে $n$ এর মান কত?',
    options: ['$3$', '$5$', '$4$', '$6$'],
    correctAnswer: 2,
    explanation: '$f(x) = 3^x$। প্রদত্ত $\\sum_{x=1}^n 3^x = \\frac{3(3^n - 1)}{3 - 1} = 120 \\implies 3^n - 1 = 80 \\implies 3^n = 81 \\implies n = 4$।'
  },
  {
    id: 'alg-2-m9-8',
    question: 'একটি ধনাত্মক পদবিশিষ্ট গুণোত্তর প্রগতির $(p+q)$-তম পদ $m$ এবং $(p-q)$-তম পদ $n$ হলে ($p > q$), প্রগতিটির $p$-তম পদ কত?',
    options: ['$\\frac{m+n}{2}$', '$\\frac{mn}{m+n}$', '$mn$', '$\\sqrt{mn}$'],
    correctAnswer: 3,
    explanation: '$T_{p+q} \\cdot T_{p-q} = (ar^{p+q-1})(ar^{p-q-1}) = (ar^{p-1})^2 = T_p^2$। যেহেতু পদগুলি ধনাত্মক, $T_p = \\sqrt{mn}$।'
  },
  {
    id: 'alg-2-m9-9',
    question: 'সমীকরণ $x^3 - 12x^2 + 39x - 28 = 0$ এর মূলগুলি সমান্তর প্রগতিতে (A.P.) থাকলে, প্রগতিটির সাধারণ অন্তর কত?',
    options: ['$\\pm 3$', '$\\pm 2$', '$\\pm 4$', '$\\pm 1$'],
    correctAnswer: 0,
    explanation: 'ধরি মূলগুলি $a-d, a, a+d$। যোগফল $3a = 12 \\implies a = 4$। গুণফল $4(16 - d^2) = 28 \\implies d^2 = 9 \\implies d = \\pm 3$।'
  },
  {
    id: 'alg-2-m9-10',
    question: 'একটি অসীম গুণোত্তর প্রগতির প্রথম পদ $x$ এবং এর অসীম পদের সমষ্টি $5$ হলে, $x$ কোন অন্তরালে অবস্থিত?',
    options: ['$-10 < x < 0$', '$0 < x < 10$', '$0 < x < 5$', '$5 < x < 10$'],
    correctAnswer: 1,
    explanation: '$\\frac{x}{1-r} = 5 \\implies r = 1 - \\frac{x}{5}$। অসীম ধারাটির অভিসারিতার শর্ত $|r| < 1 \\implies -1 < 1 - \\frac{x}{5} < 1 \\implies 0 < x < 10$।'
  },
  {
    id: 'alg-2-m9-11',
    question: 'যদি $a, b, c$ সমান্তর প্রগতিতে (A.P.), $b, c, d$ গুণোত্তর প্রগতিতে (G.P.) এবং $c, d, e$ বিপরীত প্রগতিতে (H.P.) থাকে, তবে $a, c, e$ কোন প্রগতিতে থাকবে?',
    options: ['সমান্তর প্রগতি (A.P.)', 'বিপরীত প্রগতি (H.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'কোনোটিই নয়'],
    correctAnswer: 2,
    explanation: 'শর্তানুযায়ী $b = \\frac{a+c}{2}$, $c^2 = bd$ এবং $d = \\frac{2ce}{c+e}$। মান বসালে $c^2 = \\frac{a+c}{2} \\cdot \\frac{2ce}{c+e} \\implies c(c+e) = e(a+c) \\implies c^2 = ae$, অর্থাৎ $a, c, e$ গুণোত্তর প্রগতিতে (G.P.) আছে।'
  },
  {
    id: 'alg-2-m9-12',
    question: 'অসীম ধারা $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+2)}$ এর মান কত?',
    options: ['$\\frac{1}{2}$', '$1$', '$\\frac{2}{3}$', '$\\frac{3}{4}$'],
    correctAnswer: 3,
    explanation: '$\\frac{1}{n(n+2)} = \\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{n+2}\\right)$। প্রথম $N$ পদের সমষ্টি $= \\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{N+1} - \\frac{1}{N+2}\\right)$। $N \\to \\infty$ হলে মান $= \\frac{1}{2}\\left(\\frac{3}{2}\\right) = \\frac{3}{4}$।'
  },
  {
    id: 'alg-2-m9-13',
    question: 'দুটি সমান্তর প্রগতি $1, 4, 7, 10, \\dots$ এবং $2, 6, 10, 14, \\dots$ উভয়েরই প্রথম $50$-টি করে পদ নিলে, তাদের মধ্যে মোট কয়টি সাধারণ পদ (Common Terms) থাকবে?',
    options: ['$12$', '$11$', '$13$', '$10$'],
    correctAnswer: 0,
    explanation: 'প্রথম প্রগতির $50$-তম পদ $148$ এবং দ্বিতীয়টির $198$। প্রথম সাধারণ পদ $10$ এবং সাধারণ অন্তর $= \\text{lcm}(3,4) = 12$। $10 + (k-1)12 \\le 148 \\implies k-1 \\le 11.5 \\implies k = 12$।'
  },
  {
    id: 'alg-2-m9-14',
    question: 'যদি $\\frac{1}{1^2} + \\frac{1}{2^2} + \\frac{1}{3^2} + \\dots \\infty = \\frac{\\pi^2}{6}$ হয়, তবে $\\frac{1}{1^2} + \\frac{1}{3^2} + \\frac{1}{5^2} + \\dots \\infty$ এর মান কত?',
    options: ['$\\frac{\\pi^2}{12}$', '$\\frac{\\pi^2}{8}$', '$\\frac{\\pi^2}{4}$', '$\\frac{3\\pi^2}{8}$'],
    correctAnswer: 1,
    explanation: 'জোড় পদগুলির সমষ্টি $= \\frac{1}{2^2} + \\frac{1}{4^2} + \\dots = \\frac{1}{4}\\left(\\frac{\\pi^2}{6}\\right) = \\frac{\\pi^2}{24}$। অতএব বিজোড় পদগুলির সমষ্টি $= \\frac{\\pi^2}{6} - \\frac{\\pi^2}{24} = \\frac{\\pi^2}{8}$।'
  },
  {
    id: 'alg-2-m9-15',
    question: 'যদি $|x| < 1$ হয়, তবে অসীম গুণফল $(1+x)(1+x^2)(1+x^4)(1+x^8)\\cdots \\infty$ এর মান কত?',
    options: ['$1 - x$', '$\\frac{1}{1+x}$', '$\\frac{1}{1-x}$', '$\\frac{1}{(1-x)^2}$'],
    correctAnswer: 2,
    explanation: 'লব ও হরকে $(1-x)$ দিয়ে গুণ করলে $(1-x)(1+x)(1+x^2)(1+x^4)\\cdots = \\lim_{n\\to\\infty}(1 - x^{2^n}) = 1$ (যেহেতু $|x|<1$)। সুতরাং অসীম গুণফলটি $= \\frac{1}{1-x}$।'
  }
];

// Mock-10: Full-Difficulty Ranker Sprint (15 MCQs)
export const apGpMock10MCQs: MCQ[] = [
  {
    id: 'alg-2-m10-1',
    question: 'যদি $S_n = 1 + q + q^2 + \\dots + q^n$ এবং $s_n = 1 + \\frac{q+1}{2} + \\left(\\frac{q+1}{2}\\right)^2 + \\dots + \\left(\\frac{q+1}{2}\\right)^n$ হয় ($q \\neq 1$), তবে $\\binom{n+1}{1} + \\binom{n+1}{2}S_1 + \\dots + \\binom{n+1}{n+1}S_n$ এর মান নিচের কোনটির সমান?',
    options: ['$2^{n-1} s_n$', '$2^n s_n$', '$2^{n+1} s_n$', '$s_n$'],
    correctAnswer: 1,
    explanation: '$S_k = \\frac{1 - q^{k+1}}{1 - q}$। প্রদত্ত যোগফল $= \\frac{1}{1-q}\\sum_{k=0}^n \\binom{n+1}{k+1}(1 - q^{k+1}) = \\frac{2^{n+1} - (1+q)^{n+1}}{1-q}$। অন্যদিকে $s_n = \\frac{1 - ((q+1)/2)^{n+1}}{1 - (q+1)/2} = \\frac{2^{n+1} - (1+q)^{n+1}}{2^n(1-q)}$। সুতরাং প্রদত্ত যোগফল $= 2^n s_n$।'
  },
  {
    id: 'alg-2-m10-2',
    question: 'একটি সমান্তর প্রগতি $\\{a_n\\}$ এর জন্য যদি $a_1 + a_4 + a_7 + \\dots + a_{16} = 147$ হয়, তবে $a_1 + a_6 + a_{11} + a_{16}$ এর মান কত?',
    options: ['$98$', '$96$', '$100$', '$49$'],
    correctAnswer: 0,
    explanation: 'সমান্তর প্রগতির প্রতিসম ধর্ম অনুযায়ী $a_1+a_{16} = a_4+a_{13} = a_7+a_{10}$। তাই $3(a_1+a_{16}) = 147 \\implies a_1+a_{16} = 49$। আবার $a_6+a_{11} = a_1+a_{16} = 49$। অতএব $a_1+a_6+a_{11}+a_{16} = 2 \\times 49 = 98$।'
  },
  {
    id: 'alg-2-m10-3',
    question: 'যদি অশূন্য পদবিশিষ্ট $a_1, a_2, \\dots, a_n$ একটি সমান্তর প্রগতিতে (A.P.) থাকে (সাধারণ অন্তর $d \\neq 0$), তবে $\\frac{1}{a_1 a_2} + \\frac{1}{a_2 a_3} + \\dots + \\frac{1}{a_{n-1} a_n}$ এর মান কত?',
    options: ['$\\frac{n}{a_1 a_n}$', '$\\frac{n-1}{a_1 + a_n}$', '$\\frac{n-1}{a_1 a_n}$', '$\\frac{n+1}{a_1 a_n}$'],
    correctAnswer: 2,
    explanation: '$\\frac{1}{a_k a_{k+1}} = \\frac{1}{d}\\left(\\frac{1}{a_k} - \\frac{1}{a_{k+1}}\\right)$। যোগ করলে $\\frac{1}{d}\\left(\\frac{1}{a_1} - \\frac{1}{a_n}\\right) = \\frac{a_n - a_1}{d \\cdot a_1 a_n} = \\frac{(n-1)d}{d \\cdot a_1 a_n} = \\frac{n-1}{a_1 a_n}$।'
  },
  {
    id: 'alg-2-m10-4',
    question: '$\\frac{3}{1^2 \\cdot 2^2} + \\frac{5}{2^2 \\cdot 3^2} + \\frac{7}{3^2 \\cdot 4^2} + \\dots$ ধারাটির প্রথম $10$-টি পদের সমষ্টি কত?',
    options: ['$\\frac{99}{100}$', '$\\frac{100}{101}$', '$\\frac{143}{144}$', '$\\frac{120}{121}$'],
    correctAnswer: 3,
    explanation: '$T_r = \\frac{2r+1}{r^2(r+1)^2} = \\frac{(r+1)^2 - r^2}{r^2(r+1)^2} = \\frac{1}{r^2} - \\frac{1}{(r+1)^2}$। প্রথম $10$ পদের সমষ্টি $= 1 - \\frac{1}{11^2} = 1 - \\frac{1}{121} = \\frac{120}{121}$।'
  },
  {
    id: 'alg-2-m10-5',
    question: 'ধরি $S_k$ ($k \\ge 1$) দ্বারা একটি অসীম গুণোত্তর প্রগতির সমষ্টি বোঝায় যার প্রথম পদ $k$ এবং সাধারণ অনুপাত $\\frac{1}{k+1}$। তবে $\\sum_{k=1}^{n} \\frac{1}{S_k S_{k+1}}$ এর মান কত?',
    options: ['$\\frac{n}{2(n+2)}$', '$\\frac{n}{n+2}$', '$\\frac{n+1}{2(n+2)}$', '$\\frac{n}{2(n+1)}$'],
    correctAnswer: 0,
    explanation: '$S_k = \\frac{k}{1 - \\frac{1}{k+1}} = k + 1$। অতএব $\\sum_{k=1}^n \\frac{1}{(k+1)(k+2)} = \\sum_{k=1}^n \\left(\\frac{1}{k+1} - \\frac{1}{k+2}\\right) = \\frac{1}{2} - \\frac{1}{n+2} = \\frac{n}{2(n+2)}$।'
  },
  {
    id: 'alg-2-m10-6',
    question: 'যদি $a_1, a_2, \\dots, a_{24}$ একটি সমান্তর প্রগতিতে (A.P.) থাকে এবং $a_1 + a_5 + a_{10} + a_{15} + a_{20} + a_{24} = 225$ হয়, তবে $a_1 + a_2 + \\dots + a_{24}$ এর মান কত?',
    options: ['$675$', '$900$', '$450$', '$1125$'],
    correctAnswer: 1,
    explanation: '$a_1+a_{24} = a_5+a_{20} = a_{10}+a_{15}$ হওয়ায় $3(a_1+a_{24}) = 225 \\implies a_1+a_{24} = 75$। সুতরাং $S_{24} = \\frac{24}{2}(a_1 + a_{24}) = 12 \\times 75 = 900$।'
  },
  {
    id: 'alg-2-m10-7',
    question: 'যদি $x = \\sum_{n=0}^{\\infty} a^n$, $y = \\sum_{n=0}^{\\infty} b^n$ এবং $z = \\sum_{n=0}^{\\infty} c^n$ হয়, যেখানে $a, b, c$ সমান্তর প্রগতিতে আছে এবং $|a|, |b|, |c| < 1$, তবে $x, y, z$ কোন প্রগতিতে আছে?',
    options: ['সমান্তর প্রগতি (A.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'বিপরীত প্রগতি (H.P.)', 'কোনোটিই নয়'],
    correctAnswer: 2,
    explanation: '$x = \\frac{1}{1-a} \\implies a = 1 - \\frac{1}{x}$। অনুরূপে $b = 1 - \\frac{1}{y}$ এবং $c = 1 - \\frac{1}{z}$। যেহেতু $a, b, c$ A.P.-তে আছে, তাই $\\frac{1}{x}, \\frac{1}{y}, \\frac{1}{z}$ A.P.-তে আছে; অর্থাৎ $x, y, z$ বিপরীত প্রগতিতে (H.P.) আছে।'
  },
  {
    id: 'alg-2-m10-8',
    question: '$1$ থেকে $1000$ পর্যন্ত স্বাভাবিক সংখ্যাগুলির মধ্যে $3$ অথবা $5$ দ্বারা বিভাজ্য কিন্তু $15$ দ্বারা বিভাজ্য নয়, এমন সংখ্যাগুলির যোগফল কত?',
    options: ['$234168$', '$267333$', '$167835$', '$201003$'],
    correctAnswer: 3,
    explanation: '$3$ দ্বারা বিভাজ্য: $S_3 = \\frac{333}{2}(3+999) = 166833$; $5$ দ্বারা বিভাজ্য: $S_5 = \\frac{200}{2}(5+1000) = 100500$; $15$ দ্বারা বিভাজ্য: $S_{15} = \\frac{66}{2}(15+990) = 33165$। নির্ণেয় যোগফল $= S_3 + S_5 - 2S_{15} = 166833 + 100500 - 66330 = 201003$।'
  },
  {
    id: 'alg-2-m10-9',
    question: 'তিনটি ধনাত্মক বাস্তব সংখ্যা $a, b, c$ সমান্তর প্রগতিতে (A.P.) আছে এবং $abc = 4$। এক্ষেত্রে $b$ এর সর্বনিম্ন সম্ভাব্য মান কত?',
    options: ['$2^{2/3}$', '$2^{1/3}$', '$2$', '$4$'],
    correctAnswer: 0,
    explanation: '$b = \\frac{a+c}{2} \\ge \\sqrt{ac}$। যেহেতু $ac = \\frac{4}{b}$, তাই $b \\ge \\sqrt{\\frac{4}{b}} \\implies b^3 \\ge 4 \\implies b \\ge 4^{1/3} = 2^{2/3}$।'
  },
  {
    id: 'alg-2-m10-10',
    question: 'একটি সমান্তর প্রগতির প্রথম $n$ পদের সমষ্টি $S_n$। যদি $S_{2n} = 3S_n$ হয়, তবে $\\frac{S_{3n}}{S_n}$ এর মান কত?',
    options: ['$5$', '$6$', '$8$', '$9$'],
    correctAnswer: 1,
    explanation: '$S_{2n} = 3S_n \\implies n[2a+(2n-1)d] = \\frac{3n}{2}[2a+(n-1)d] \\implies 2a = (n+1)d$। অতএব $\\frac{S_{3n}}{S_n} = 3 \\cdot \\frac{2a + (3n-1)d}{2a + (n-1)d} = 3 \\cdot \\frac{4nd}{2nd} = 6$।'
  },
  {
    id: 'alg-2-m10-11',
    question: 'বাস্তব সংখ্যা $x$ এর জন্য $f(x) = \\sum_{r=1}^{11} |x - r|$ অপেক্ষকটির সর্বনিম্ন মান কত?',
    options: ['$25$', '$36$', '$30$', '$55$'],
    correctAnswer: 2,
    explanation: '$1, 2, \\dots, 11$ সংখ্যাগুলির মধ্যমা (median) হলো $6$। তাই $x = 6$ বিন্দুতে $f(x)$ সর্বনিম্ন হবে এবং সর্বনিম্ন মান $= 2(5 + 4 + 3 + 2 + 1) = 30$।'
  },
  {
    id: 'alg-2-m10-12',
    question: 'যদি একটি সমান্তর প্রগতির প্রথম $p$ পদের সমষ্টি $q$ এবং প্রথম $q$ পদের সমষ্টি $p$ হয় ($p \\neq q$), তবে প্রথম $(p+q)$ পদের সমষ্টি কত?',
    options: ['$p+q$', '$0$', '$pq$', '$-(p+q)$'],
    correctAnswer: 3,
    explanation: '$\\frac{p}{2}[2a+(p-1)d] = q$ এবং $\\frac{q}{2}[2a+(q-1)d] = p$ সমীকরণ দুটি বিয়োগ করে সরল করলে পাওয়া যায় $2a + (p+q-1)d = -2$। অতএব $S_{p+q} = \\frac{p+q}{2}[2a+(p+q-1)d] = -(p+q)$।'
  },
  {
    id: 'alg-2-m10-13',
    question: '$\\frac{1}{1 \\cdot 3} + \\frac{2}{1 \\cdot 3 \\cdot 5} + \\frac{3}{1 \\cdot 3 \\cdot 5 \\cdot 7} + \\dots$ ধারাটির প্রথম $n$ পদের সমষ্টি কত?',
    options: ['$\\frac{1}{2}\\left[1 - \\frac{1}{1 \\cdot 3 \\cdot 5 \\cdots (2n+1)}\\right]$', '$\\frac{1}{2}\\left[1 - \\frac{1}{1 \\cdot 3 \\cdot 5 \\cdots (2n-1)}\\right]$', '$1 - \\frac{1}{1 \\cdot 3 \\cdot 5 \\cdots (2n+1)}$', '$\\frac{1}{2}\\left[1 + \\frac{1}{1 \\cdot 3 \\cdot 5 \\cdots (2n+1)}\\right]$'],
    correctAnswer: 0,
    explanation: '$T_r = \\frac{r}{1 \\cdot 3 \\cdots (2r+1)} = \\frac{1}{2}\\left[\\frac{1}{1 \\cdot 3 \\cdots (2r-1)} - \\frac{1}{1 \\cdot 3 \\cdots (2r+1)}\\right]$। টেলিস্কোপিং যোগফলে $S_n = \\frac{1}{2}\\left[1 - \\frac{1}{1 \\cdot 3 \\cdot 5 \\cdots (2n+1)}\\right]$।'
  },
  {
    id: 'alg-2-m10-14',
    question: 'কোনো সমান্তর প্রগতির (সাধারণ অন্তর অশূন্য) $l$-তম, $m$-তম এবং $n$-তম পদ যথাক্রমে $a, b, c$ এবং যদি $a, b, c$ একটি গুণোত্তর প্রগতিতেও (G.P.) থাকে, তবে গুণোত্তর প্রগতিটির সাধারণ অনুপাত কত?',
    options: ['$\\frac{m-l}{n-m}$', '$\\frac{n-m}{m-l}$', '$\\frac{n-l}{m-l}$', '$\\frac{m+n}{l+m}$'],
    correctAnswer: 1,
    explanation: 'সমান্তর প্রগতির ধর্ম অনুযায়ী $\\frac{c-b}{b-a} = \\frac{n-m}{m-l}$। আবার $a, b, c$ গুণোত্তর প্রগতিতে থাকায় $\\frac{c-b}{b-a} = \\frac{ar^2 - ar}{ar - a} = r$। সুতরাং সাধারণ অনুপাত $r = \\frac{n-m}{m-l}$।'
  },
  {
    id: 'alg-2-m10-15',
    question: 'অসীম ধারা $1 + \\frac{1+2}{2!} + \\frac{1+2+3}{3!} + \\frac{1+2+3+4}{4!} + \\dots \\infty$ এর যোগফল কত?',
    options: ['$e$', '$2e$', '$\\frac{3e}{2}$', '$\\frac{5e}{2}$'],
    correctAnswer: 2,
    explanation: 'সাধারণ পদ $T_n = \\frac{n(n+1)}{2 \\cdot n!} = \\frac{n+1}{2(n-1)!}$। $k=n-1$ ধরলে যোগফল $= \\frac{1}{2}\\sum_{k=0}^{\\infty} \\frac{k+2}{k!} = \\frac{1}{2}\\left(\\sum_{k=1}^{\\infty}\\frac{1}{(k-1)!} + 2\\sum_{k=0}^{\\infty}\\frac{1}{k!}\\right) = \\frac{1}{2}(e + 2e) = \\frac{3e}{2}$।'
  }
];
