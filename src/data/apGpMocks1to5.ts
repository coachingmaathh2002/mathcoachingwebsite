import { MCQ } from '../components/WBJEEAssignments';

// Mock-01 Additional Questions (alg-2-6 to alg-2-15, combined with alg-2-1..5 in algebraMCQs.ts = 15 MCQs)
export const apGpExtraMock1MCQs: MCQ[] = [
  {
    id: 'alg-2-6',
    question: 'একটি সমান্তর প্রগতির প্রথম পদ $2$ এবং প্রথম $5$-টি পদের সমষ্টি পরবর্তী $5$-টি পদের সমষ্টির এক-চতুর্থাংশ। প্রগতিটির $20$-তম পদ কত?',
    options: ['$-108$', '$-112$', '$-118$', '$112$'],
    correctAnswer: 1,
    explanation: 'ধরি সাধারণ অন্তর $d$। প্রশ্নানুসারে, $S_5 = \\frac{1}{4}(S_{10} - S_5) \\implies 5S_5 = S_{10}$। অতএব, $5 \\cdot \\frac{5}{2}[4 + 4d] = \\frac{10}{2}[4 + 9d] \\implies 10 + 10d = 4 + 9d \\implies d = -6$। সুতরাং $T_{20} = 2 + 19(-6) = -112$।'
  },
  {
    id: 'alg-2-7',
    question: 'কোনো সমান্তর প্রগতির প্রথম $n$ সংখ্যক পদের সমষ্টি $S_n = 3n^2 + 5n$ এবং $m$-তম পদ $164$ হলে, $m$ এর মান কত?',
    options: ['$25$', '$26$', '$27$', '$28$'],
    correctAnswer: 2,
    explanation: 'প্রগতিটির $n$-তম পদ $T_n = S_n - S_{n-1} = (3n^2 + 5n) - [3(n-1)^2 + 5(n-1)] = 6n + 2$। প্রশ্নানুসারে, $6m + 2 = 164 \\implies 6m = 162 \\implies m = 27$।'
  },
  {
    id: 'alg-2-8',
    question: 'যদি $x = 1 + a + a^2 + \\dots \\infty$ ($|a| < 1$) এবং $y = 1 + b + b^2 + \\dots \\infty$ ($|b| < 1$) হয়, তবে $1 + ab + a^2b^2 + \\dots \\infty$ এর মান কত?',
    options: ['$\\frac{xy}{x+y+1}$', '$\\frac{xy}{x+y-1}$', '$\\frac{x+y}{xy-1}$', '$\\frac{xy}{x-y+1}$'],
    correctAnswer: 1,
    explanation: '$x = \\frac{1}{1-a} \\implies a = \\frac{x-1}{x}$ এবং $y = \\frac{1}{1-b} \\implies b = \\frac{y-1}{y}$। যেহেতু $|ab| < 1$, অসীম ধারাটির যোগফল $= \\frac{1}{1 - ab} = \\frac{1}{1 - \\frac{(x-1)(y-1)}{xy}} = \\frac{xy}{x + y - 1}$।'
  },
  {
    id: 'alg-2-9',
    question: 'দুটি ধনাত্মক সংখ্যা $a$ ও $b$ এর সমান্তর মধ্যক $10$ এবং গুণোত্তর মধ্যক $8$ হলে, সংখ্যা দুটি কী কী?',
    options: ['$2, 18$', '$5, 15$', '$8, 12$', '$4, 16$'],
    correctAnswer: 3,
    explanation: '$\\frac{a+b}{2} = 10 \\implies a+b = 20$ এবং $\\sqrt{ab} = 8 \\implies ab = 64$। যে দ্বিঘাত সমীকরণের মূলদ্বয় $a, b$ তা হলো $t^2 - 20t + 64 = 0 \\implies (t-4)(t-16) = 0$। সুতরাং সংখ্যা দুটি $4$ এবং $16$।'
  },
  {
    id: 'alg-2-10',
    question: '$0.4 + 0.44 + 0.444 + \\dots$ ধারাটির প্রথম $n$ সংখ্যক পদের সমষ্টি কত?',
    options: ['$\\frac{4}{81}(9n - 1 + 10^{-n})$', '$\\frac{4}{81}(9n + 1 - 10^{-n})$', '$\\frac{4}{9}(9n - 1 + 10^{-n})$', '$\\frac{4}{81}(10n - 1 + 10^{-n})$'],
    correctAnswer: 0,
    explanation: '$S_n = \\frac{4}{9}(0.9 + 0.99 + 0.999 + \\dots) = \\frac{4}{9}\\left[(1 - 10^{-1}) + (1 - 10^{-2}) + \\dots + (1 - 10^{-n})\\right] = \\frac{4}{9}\\left[n - \\frac{1}{9}(1 - 10^{-n})\\right] = \\frac{4}{81}(9n - 1 + 10^{-n})$।'
  },
  {
    id: 'alg-2-11',
    question: 'একটি গুণোত্তর প্রগতির প্রথম ও শেষ পদ যথাক্রমে $a$ ও $b$ এবং প্রথম $n$-টি পদের গুণফল $P$ হলে, $P^2$ এর মান কত?',
    options: ['$(ab)^{n/2}$', '$(ab)^{2n}$', '$(ab)^n$', '$(a+b)^n$'],
    correctAnswer: 2,
    explanation: 'ধরি সাধারণ অনুপাত $r$, যেখানে $b = ar^{n-1}$। $P = a \\cdot (ar) \\cdot (ar^2) \\cdots (ar^{n-1}) = a^n r^{\\frac{n(n-1)}{2}}$। অতএব $P^2 = a^{2n} r^{n(n-1)} = (a^2 r^{n-1})^n = (a \\cdot ar^{n-1})^n = (ab)^n$।'
  },
  {
    id: 'alg-2-12',
    question: 'যদি $a, b, c$ সমান্তর প্রগতিতে (A.P.) থাকে, তবে $(a + 2b - c)(2b + c - a)(c + a - b)$ রাশিটির মান কত?',
    options: ['$abc$', '$2abc$', '$4abc$', '$8abc$'],
    correctAnswer: 2,
    explanation: 'যেহেতু $a, b, c$ সমান্তর প্রগতিতে আছে, তাই $2b = a + c$। মান বসালে পাই: $(a + a + c - c)(a + c + c - a)(2b - b) = (2a)(2c)(b) = 4abc$।'
  },
  {
    id: 'alg-2-13',
    question: '$\\sum_{k=1}^{10} (2^k + 3k)$ এর মান কত?',
    options: ['$2201$', '$2211$', '$2111$', '$2221$'],
    correctAnswer: 1,
    explanation: '$\\sum_{k=1}^{10} 2^k = \\frac{2(2^{10}-1)}{2-1} = 2 \\times 1023 = 2046$ এবং $\\sum_{k=1}^{10} 3k = 3 \\times \\frac{10 \\times 11}{2} = 165$। মোট যোগফল $= 2046 + 165 = 2211$।'
  },
  {
    id: 'alg-2-14',
    question: 'একটি অসীম গুণোত্তর প্রগতির সমষ্টি $15$ এবং এর পদগুলির বর্গের অসীম সমষ্টি $45$ হলে, সাধারণ অনুপাত কত?',
    options: ['$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{3}{4}$', '$\\frac{2}{3}$'],
    correctAnswer: 3,
    explanation: '$\\frac{a}{1-r} = 15$ এবং $\\frac{a^2}{1-r^2} = 45$। দ্বিতীয়টিকে প্রথমটির বর্গ দিয়ে ভাগ করলে পাই $\\frac{1-r}{1+r} = \\frac{45}{225} = \\frac{1}{5} \\implies 5 - 5r = 1 + r \\implies r = \\frac{2}{3}$।'
  },
  {
    id: 'alg-2-15',
    question: 'যদি $\\frac{1}{a} + \\frac{1}{c} + \\frac{1}{a-b} + \\frac{1}{c-b} = 0$ এবং $b \\neq a + c$ হয়, তবে $a, b, c$ কোন প্রগতিতে আছে?',
    options: ['বিপরীত প্রগতি (H.P.)', 'সমান্তর প্রগতি (A.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'কোনোটিই নয়'],
    correctAnswer: 0,
    explanation: 'পদগুলিকে পুনর্বিন্যাস করলে: $\\left(\\frac{1}{a} + \\frac{1}{c-b}\\right) + \\left(\\frac{1}{c} + \\frac{1}{a-b}\\right) = 0 \\implies (a+c-b)\\left[\\frac{1}{a(c-b)} + \\frac{1}{c(a-b)}\\right] = 0$। যেহেতু $a+c-b \\neq 0$, তাই $c(a-b) + a(c-b) = 0 \\implies 2ac = b(a+c) \\implies b = \\frac{2ac}{a+c}$। অর্থাৎ $a, b, c$ বিপরীত প্রগতিতে (H.P.) আছে।'
  }
];

// Mock-02: Arithmetic Progression (A.P.) Deep Dive (15 MCQs)
export const apGpMock2MCQs: MCQ[] = [
  {
    id: 'alg-2-m2-1',
    question: 'দুটি সমান্তর প্রগতির প্রথম $n$ সংখ্যক পদের সমষ্টির অনুপাত $(7n+1) : (4n+27)$। প্রগতি দুটির $11$-তম পদের অনুপাত কত?',
    options: ['$3 : 4$', '$4 : 3$', '$7 : 4$', '$15 : 11$'],
    correctAnswer: 1,
    explanation: 'দুটি সমান্তর প্রগতির $m$-তম পদের অনুপাত তাদের $(2m-1)$ সংখ্যক পদের সমষ্টির অনুপাতের সমান। এখানে $n = 2(11) - 1 = 21$ বসালে অনুপাত হয় $\\frac{7(21)+1}{4(21)+27} = \\frac{148}{111} = \\frac{4}{3}$।'
  },
  {
    id: 'alg-2-m2-2',
    question: 'একটি সমান্তর প্রগতির $p$-তম পদ $q$ এবং $q$-তম পদ $p$ ($p \\neq q$) হলে, প্রগতিটির $(p+q)$-তম পদ কত?',
    options: ['$p+q$', '$p-q$', '$0$', '$1$'],
    correctAnswer: 2,
    explanation: '$a + (p-1)d = q$ এবং $a + (q-1)d = p$। বিয়োগ করলে $(p-q)d = q-p \\implies d = -1$ এবং $a = p+q-1$। অতএব $T_{p+q} = (p+q-1) + (p+q-1)(-1) = 0$।'
  },
  {
    id: 'alg-2-m2-3',
    question: 'যদি কোনো সমান্তর প্রগতির $m$-তম পদের $m$ গুণ এবং $n$-তম পদের $n$ গুণ পরস্পর সমান হয় ($m \\neq n$), তবে প্রগতিটির $(m+n)$-তম পদ কত?',
    options: ['$1$', '$-1$', '$m+n$', '$0$'],
    correctAnswer: 3,
    explanation: '$m[a+(m-1)d] = n[a+(n-1)d] \\implies a(m-n) + d[(m^2-n^2) - (m-n)] = 0$। যেহেতু $m \\neq n$, $(m-n)$ দিয়ে ভাগ করলে $a + (m+n-1)d = 0$, অর্থাৎ $T_{m+n} = 0$।'
  },
  {
    id: 'alg-2-m2-4',
    question: '$100$ এবং $1000$ এর মধ্যবর্তী $5$ দ্বারা বিভাজ্য সমস্ত স্বাভাবিক সংখ্যার ($100$ ও $1000$ বাদ দিয়ে) যোগফল কত?',
    options: ['$98450$', '$99550$', '$98950$', '$97450$'],
    correctAnswer: 0,
    explanation: 'সংখ্যাগুলি হলো $105, 110, \\dots, 995$। পদসংখ্যা $n = \\frac{995 - 105}{5} + 1 = 179$। যোগফল $S = \\frac{179}{2}(105 + 995) = 179 \\times 550 = 98450$।'
  },
  {
    id: 'alg-2-m2-5',
    question: 'একটি সমান্তর প্রগতির $p$-তম পদ $\\frac{1}{q}$ এবং $q$-তম পদ $\\frac{1}{p}$ ($p \\neq q$) হলে, প্রথম $pq$ সংখ্যক পদের সমষ্টি কত?',
    options: ['$\\frac{pq-1}{2}$', '$\\frac{pq+1}{2}$', '$pq+1$', '$\\frac{1}{2pq}$'],
    correctAnswer: 1,
    explanation: '$T_p - T_q = (p-q)d = \\frac{1}{q} - \\frac{1}{p} = \\frac{p-q}{pq} \\implies d = \\frac{1}{pq}$ এবং $a = \\frac{1}{pq}$। সুতরাং $S_{pq} = \\frac{pq}{2}\\left[\\frac{2}{pq} + \\frac{pq-1}{pq}\\right] = \\frac{pq+1}{2}$।'
  },
  {
    id: 'alg-2-m2-6',
    question: '$1$ এবং $31$ এর মধ্যে $m$-টি সমান্তর মধ্যক প্রবেশ করানো হলো। যদি $7$-ম মধ্যক এবং $(m-1)$-তম মধ্যকের অনুপাত $5 : 9$ হয়, তবে $m$ এর মান কত?',
    options: ['$12$', '$13$', '$14$', '$15$'],
    correctAnswer: 2,
    explanation: 'সাধারণ অন্তর $d = \\frac{31-1}{m+1} = \\frac{30}{m+1}$। প্রশ্নানুসারে, $\\frac{1 + 7d}{1 + (m-1)d} = \\frac{5}{9} \\implies \\frac{m + 211}{31m - 29} = \\frac{5}{9} \\implies 146m = 2044 \\implies m = 14$।'
  },
  {
    id: 'alg-2-m2-7',
    question: 'দুটি সমান্তর প্রগতি $3, 7, 11, \\dots, 407$ এবং $2, 9, 16, \\dots, 709$ এর মধ্যে সাধারণ পদ (Common Terms) কয়টি আছে?',
    options: ['$12$', '$13$', '$15$', '$14$'],
    correctAnswer: 3,
    explanation: 'প্রথম সাধারণ পদ $23$। সাধারণ পদগুলির সাধারণ অন্তর $= \\text{lcm}(4, 7) = 28$। $23 + (k-1)28 \\le 407 \\implies 28(k-1) \\le 384 \\implies k-1 \\le 13 \\implies k = 14$।'
  },
  {
    id: 'alg-2-m2-8',
    question: 'যদি কোনো সমান্তর প্রগতির প্রথম $n$ পদের সমষ্টি $S_n = Pn + Qn^2$ হয়, তবে প্রগতিটির সাধারণ অন্তর কত?',
    options: ['$2Q$', '$P+Q$', '$Q$', '$2P$'],
    correctAnswer: 0,
    explanation: '$T_1 = S_1 = P + Q$ এবং $T_2 = S_2 - S_1 = (2P + 4Q) - (P + Q) = P + 3Q$। অতএব সাধারণ অন্তর $d = T_2 - T_1 = 2Q$।'
  },
  {
    id: 'alg-2-m2-9',
    question: 'একটি সমান্তর প্রগতির পরপর $4$-টি সংখ্যার যোগফল $32$। প্রান্তীয় পদ দুটির গুণফল এবং মধ্যবর্তী পদ দুটির গুণফলের অনুপাত $7 : 15$ হলে, ক্ষুদ্রতম সংখ্যাটি কত?',
    options: ['$4$', '$2$', '$6$', '$1$'],
    correctAnswer: 1,
    explanation: 'ধরি পদগুলি $a-3d, a-d, a+d, a+3d$। যোগফল $4a = 32 \\implies a = 8$। আবার $\\frac{64-9d^2}{64-d^2} = \\frac{7}{15} \\implies 128d^2 = 512 \\implies d = \\pm 2$। সংখ্যাগুলি $2, 6, 10, 14$, তাই ক্ষুদ্রতম পদ $2$।'
  },
  {
    id: 'alg-2-m2-10',
    question: 'একটি উত্তল বহুভুজের (Convex polygon) অন্তঃকোণগুলি সমান্তর প্রগতিতে আছে। ক্ষুদ্রতম কোণ $120^\\circ$ এবং সাধারণ অন্তর $5^\\circ$ হলে, বহুভুজটির বাহুসংখ্যা কত?',
    options: ['$7$', '$8$', '$9$', '$16$'],
    correctAnswer: 2,
    explanation: '$\\frac{n}{2}[240 + (n-1)5] = (n-2)180 \\implies n^2 - 25n + 144 = 0 \\implies n = 9$ অথবা $16$। কিন্তু $n=16$ হলে বৃহত্তম কোণ $= 120^\\circ + 15 \\times 5^\\circ = 195^\\circ > 180^\\circ$, যা উত্তল বহুভুজে অসম্ভব। তাই $n = 9$।'
  },
  {
    id: 'alg-2-m2-11',
    question: 'একটি অশূন্য-মধ্যপদ বিশিষ্ট সমান্তর প্রগতিতে মোট $(2n+1)$ সংখ্যক পদ আছে। এর বিজোড়-স্থানের পদগুলির সমষ্টি ও জোড়-স্থানের পদগুলির সমষ্টির অনুপাত কত?',
    options: ['$n : (n+1)$', '$(n+1) : n$', '$(2n+1) : 2n$', '$2n : (2n+1)$'],
    correctAnswer: 1,
    explanation: 'বিজোড়-স্থানের $(n+1)$-টি পদের সমষ্টি $= \\frac{n+1}{2}(T_1 + T_{2n+1}) = (n+1)T_{n+1}$। জোড়-স্থানের $n$-টি পদের সমষ্টি $= \\frac{n}{2}(T_2 + T_{2n}) = nT_{n+1}$। অতএব অনুপাত $(n+1) : n$।'
  },
  {
    id: 'alg-2-m2-12',
    question: 'যদি ধনাত্মক পদবিশিষ্ট $a_1, a_2, \\dots, a_n$ সমান্তর প্রগতিতে (A.P.) থাকে, তবে $\\frac{1}{\\sqrt{a_1}+\\sqrt{a_2}} + \\frac{1}{\\sqrt{a_2}+\\sqrt{a_3}} + \\dots + \\frac{1}{\\sqrt{a_{n-1}}+\\sqrt{a_n}}$ এর মান কত?',
    options: ['$\\frac{n}{\\sqrt{a_1}+\\sqrt{a_n}}$', '$\\frac{n-1}{\\sqrt{a_1}+\\sqrt{a_n}}$', '$\\frac{n-1}{\\sqrt{a_n}-\\sqrt{a_1}}$', '$\\frac{\\sqrt{a_n}-\\sqrt{a_1}}{n-1}$'],
    correctAnswer: 1,
    explanation: 'ধরি সাধারণ অন্তর $d$। প্রতিটি পদের করণী নিরসন করলে যোগফল হয় $\\frac{\\sqrt{a_n} - \\sqrt{a_1}}{d} = \\frac{a_n - a_1}{d(\\sqrt{a_1}+\\sqrt{a_n})} = \\frac{(n-1)d}{d(\\sqrt{a_1}+\\sqrt{a_n})} = \\frac{n-1}{\\sqrt{a_1}+\\sqrt{a_n}}$।'
  },
  {
    id: 'alg-2-m2-13',
    question: '$25 + 22 + 19 + \\dots$ সমান্তর ধারাটির কতগুলি পদের সমষ্টি $116$ হবে এবং সেই ধারাটির শেষ পদ কত?',
    options: ['$4$', '$7$', '$1$', '$10$'],
    correctAnswer: 0,
    explanation: '$\\frac{n}{2}[50 + (n-1)(-3)] = 116 \\implies 3n^2 - 53n + 232 = 0 \\implies (n-8)(3n-29) = 0$। যেহেতু $n$ পূর্ণসংখ্যা, $n = 8$। সুতরাং শেষ পদ $T_8 = 25 + 7(-3) = 4$।'
  },
  {
    id: 'alg-2-m2-14',
    question: 'যদি $\\frac{a^{n+1} + b^{n+1}}{a^n + b^n}$ রাশিটি $a$ ও $b$ ($a \\neq b$) এর সমান্তর মধ্যক হয়, তবে $n$ এর মান কত?',
    options: ['$1$', '$-1$', '$\\frac{1}{2}$', '$0$'],
    correctAnswer: 3,
    explanation: '$\\frac{a^{n+1} + b^{n+1}}{a^n + b^n} = \\frac{a+b}{2} \\implies 2a^{n+1} + 2b^{n+1} = a^{n+1} + ab^n + a^nb + b^{n+1} \\implies (a^n - b^n)(a - b) = 0$। যেহেতু $a \\neq b$, তাই $a^n = b^n \\implies n = 0$।'
  },
  {
    id: 'alg-2-m2-15',
    question: 'যদি $a^2, b^2, c^2$ সমান্তর প্রগতিতে (A.P.) থাকে, তবে $\\frac{1}{b+c}, \\frac{1}{c+a}, \\frac{1}{a+b}$ কোন প্রগতিতে থাকবে?',
    options: ['গুণোত্তর প্রগতি (G.P.)', 'বিপরীত প্রগতি (H.P.)', 'সমান্তর প্রগতি (A.P.)', 'কোনোটিই নয়'],
    correctAnswer: 2,
    explanation: '$\\frac{1}{c+a} - \\frac{1}{b+c} = \\frac{b-a}{(c+a)(b+c)} = \\frac{b^2-a^2}{(a+b)(b+c)(c+a)}$ এবং $\\frac{1}{a+b} - \\frac{1}{c+a} = \\frac{c^2-b^2}{(a+b)(b+c)(c+a)}$। যেহেতু $b^2-a^2 = c^2-b^2$, অন্তর দুটি সমান; তাই পদ তিনটি সমান্তর প্রগতিতে (A.P.) আছে।'
  }
];

// Mock-03: Geometric Progression (G.P.) & Infinite Series (15 MCQs)
export const apGpMock3MCQs: MCQ[] = [
  {
    id: 'alg-2-m3-1',
    question: 'একটি গুণোত্তর প্রগতির তৃতীয় পদ $4$। প্রগতিটির প্রথম পাঁচটি পদের গুণফল কত?',
    options: ['$4^4$', '$4^5$', '$4^3$', '$4^6$'],
    correctAnswer: 1,
    explanation: 'ধরি প্রথম পদ $a$ এবং সাধারণ অনুপাত $r$। দেওয়া আছে $ar^2 = 4$। প্রথম ৫টি পদের গুণফল $= a \\cdot ar \\cdot ar^2 \\cdot ar^3 \\cdot ar^4 = a^5 r^{10} = (ar^2)^5 = 4^5$।'
  },
  {
    id: 'alg-2-m3-2',
    question: 'একটি অসীম গুণোত্তর ধারার প্রতিটি পদ তার পরবর্তী সমস্ত পদের সমষ্টির দ্বিগুণ। প্রগতিটির সাধারণ অনুপাত কত?',
    options: ['$\\frac{1}{2}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$', '$\\frac{2}{3}$'],
    correctAnswer: 2,
    explanation: 'প্রশ্নানুসারে, $a = 2(ar + ar^2 + ar^3 + \\dots) = 2 \\cdot \\frac{ar}{1-r} \\implies 1 - r = 2r \\implies 3r = 1 \\implies r = \\frac{1}{3}$।'
  },
  {
    id: 'alg-2-m3-3',
    question: 'যদি $x > 0$ হয়, তবে অসীম গুণফল $x^{1/2} \\cdot x^{1/4} \\cdot x^{1/8} \\cdots \\infty$ এর মান কত?',
    options: ['$1$', '$\\sqrt{x}$', '$x^2$', '$x$'],
    correctAnswer: 3,
    explanation: 'সূচকের নিয়ম অনুযায়ী, $x^{\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots} = x^{\\frac{1/2}{1 - 1/2}} = x^1 = x$।'
  },
  {
    id: 'alg-2-m3-4',
    question: 'যদি $1 + \\cos\\alpha + \\cos^2\\alpha + \\dots \\infty = 2 - \\sqrt{2}$ হয় ($0 < \\alpha < \\pi$), তবে $\\alpha$ এর মান কত?',
    options: ['$\\frac{3\\pi}{4}$', '$\\frac{\\pi}{4}$', '$\\frac{\\pi}{3}$', '$\\frac{2\\pi}{3}$'],
    correctAnswer: 0,
    explanation: '$\\frac{1}{1-\\cos\\alpha} = 2 - \\sqrt{2} \\implies 1 - \\cos\\alpha = \\frac{2+\\sqrt{2}}{2} = 1 + \\frac{1}{\\sqrt{2}} \\implies \\cos\\alpha = -\\frac{1}{\\sqrt{2}}$। যেহেতু $0 < \\alpha < \\pi$, তাই $\\alpha = \\frac{3\\pi}{4}$।'
  },
  {
    id: 'alg-2-m3-5',
    question: 'অসীম ধারা $\\frac{3}{5} + \\frac{5}{5^2} + \\frac{3}{5^3} + \\frac{5}{5^4} + \\dots \\infty$ এর যোগফল কত?',
    options: ['$\\frac{4}{5}$', '$\\frac{5}{6}$', '$\\frac{7}{12}$', '$\\frac{11}{12}$'],
    correctAnswer: 1,
    explanation: 'ধারাটিকে দুটি অসীম গুণোত্তর ধারায় ভাঙলে: $\\left(\\frac{3}{5} + \\frac{3}{5^3} + \\dots\\right) + \\left(\\frac{5}{5^2} + \\frac{5}{5^4} + \\dots\\right) = \\frac{3/5}{1 - 1/25} + \\frac{5/25}{1 - 1/25} = \\frac{15}{24} + \\frac{5}{24} = \\frac{20}{24} = \\frac{5}{6}$।'
  },
  {
    id: 'alg-2-m3-6',
    question: 'যদি $a, b, c$ গুণোত্তর প্রগতিতে (G.P.) থাকে এবং $a^{1/x} = b^{1/y} = c^{1/z}$ হয়, তবে $x, y, z$ কোন প্রগতিতে আছে?',
    options: ['সমান্তর প্রগতি (A.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'বিপরীত প্রগতি (H.P.)', 'কোনোটিই নয়'],
    correctAnswer: 0,
    explanation: 'ধরি $a^{1/x} = b^{1/y} = c^{1/z} = k \\implies a = k^x, b = k^y, c = k^z$। যেহেতু $b^2 = ac$, তাই $k^{2y} = k^{x+z} \\implies 2y = x + z$। অর্থাৎ $x, y, z$ সমান্তর প্রগতিতে (A.P.) আছে।'
  },
  {
    id: 'alg-2-m3-7',
    question: 'একটি অসীম গুণোত্তর প্রগতির সমষ্টি $20$ এবং পদগুলির বর্গের অসীম সমষ্টি $100$। প্রগতিটির প্রথম পদ কত?',
    options: ['$5$', '$6$', '$8$', '$10$'],
    correctAnswer: 2,
    explanation: '$\\frac{a}{1-r} = 20$ এবং $\\frac{a^2}{1-r^2} = 100$। ভাগ করে পাই $\\frac{1-r}{1+r} = \\frac{100}{400} = \\frac{1}{4} \\implies 4 - 4r = 1 + r \\implies r = \\frac{3}{5}$। অতএব $a = 20\\left(1 - \\frac{3}{5}\\right) = 8$।'
  },
  {
    id: 'alg-2-m3-8',
    question: '$7 + 77 + 777 + \\dots$ ধারাটির প্রথম $n$ সংখ্যক পদের সমষ্টি কত?',
    options: ['$\\frac{7}{81}(10^n - 9n - 10)$', '$\\frac{7}{81}(10^{n+1} + 9n - 10)$', '$\\frac{7}{9}(10^{n+1} - 9n - 10)$', '$\\frac{7}{81}(10^{n+1} - 9n - 10)$'],
    correctAnswer: 3,
    explanation: '$S_n = \\frac{7}{9}(9 + 99 + 999 + \\dots) = \\frac{7}{9}\\left[(10-1) + (10^2-1) + \\dots + (10^n-1)\\right] = \\frac{7}{9}\\left[\\frac{10(10^n-1)}{9} - n\\right] = \\frac{7}{81}(10^{n+1} - 9n - 10)$।'
  },
  {
    id: 'alg-2-m3-9',
    question: 'একটি বল $120$ মিটার উচ্চতা থেকে ফেলা হলো। প্রতিবার মাটিতে আঘাত করার পর এটি পূর্বের উচ্চতার $\\frac{4}{5}$ অংশ উপরে ওঠে। স্থির হওয়ার আগে বলটি মোট কত দূরত্ব অতিক্রম করবে?',
    options: ['$960$ মিটার', '$1080$ মিটার', '$600$ মিটার', '$1200$ মিটার'],
    correctAnswer: 1,
    explanation: 'মোট দূরত্ব $= h + 2\\left(\\frac{4}{5}h + \\left(\\frac{4}{5}\\right)^2 h + \\dots\\right) = 120 + 2 \\cdot \\frac{120 \\times (4/5)}{1 - 4/5} = 120 + 960 = 1080$ মিটার।'
  },
  {
    id: 'alg-2-m3-10',
    question: 'কোনো গুণোত্তর প্রগতির প্রথম $n$ পদের সমষ্টি $S$, গুণফল $P$ এবং পদগুলির অনোন্যকগুলির (reciprocals) সমষ্টি $R$ হলে, $\\left(\\frac{S}{R}\\right)^n$ এর মান কত?',
    options: ['$P$', '$P^2$', '$\\frac{1}{P^2}$', '$P^n$'],
    correctAnswer: 1,
    explanation: '$S = \\frac{a(r^n-1)}{r-1}$ এবং $R = \\frac{1}{a} + \\frac{1}{ar} + \\dots + \\frac{1}{ar^{n-1}} = \\frac{r^n-1}{ar^{n-1}(r-1)}$। সুতরাং $\\frac{S}{R} = a^2 r^{n-1}$ এবং $\\left(\\frac{S}{R}\\right)^n = (a^2 r^{n-1})^n = P^2$।'
  },
  {
    id: 'alg-2-m3-11',
    question: 'যদি $S_1, S_2, S_3$ কোনো গুণোত্তর প্রগতির যথাক্রমে প্রথম $n, 2n$ এবং $3n$ সংখ্যক পদের সমষ্টি হয়, তবে নিচের কোন সম্পর্কটি সঠিক?',
    options: ['$S_1(S_3 - S_2) = (S_2 - S_1)^2$', '$S_2(S_3 - S_1) = (S_2 - S_1)^2$', '$S_1 + S_3 = 2S_2$', '$S_1 S_3 = S_2^2$'],
    correctAnswer: 0,
    explanation: '$S_1$, $S_2 - S_1$ এবং $S_3 - S_2$ যথাক্রমে প্রথম $n$-টি, পরবর্তী $n$-টি এবং তার পরবর্তী $n$-টি পদের সমষ্টি, যা একটি গুণোত্তর প্রগতি গঠন করে (সাধারণ অনুপাত $r^n$)। তাই $(S_2 - S_1)^2 = S_1(S_3 - S_2)$।'
  },
  {
    id: 'alg-2-m3-12',
    question: 'যদি $\\frac{a^{n+1} + b^{n+1}}{a^n + b^n}$ রাশিটি $a$ ও $b$ ($a, b > 0, a \\neq b$) এর গুণোত্তর মধ্যক হয়, তবে $n$ এর মান কত?',
    options: ['$0$', '$\\frac{1}{2}$', '$-\\frac{1}{2}$', '$-1$'],
    correctAnswer: 2,
    explanation: '$\\frac{a^{n+1} + b^{n+1}}{a^n + b^n} = a^{1/2}b^{1/2} \\implies a^{n+1/2}(\\sqrt{a}-\\sqrt{b}) = b^{n+1/2}(\\sqrt{a}-\\sqrt{b})$। যেহেতু $a \\neq b$, তাই $(a/b)^{n+1/2} = 1 \\implies n = -\\frac{1}{2}$।'
  },
  {
    id: 'alg-2-m3-13',
    question: '$1$ এবং $256$ এর মধ্যে $3$-টি গুণোত্তর মধ্যক প্রবেশ করানো হলে, মধ্যক তিনটির গুণফল কত?',
    options: ['$1024$', '$2048$', '$4096$', '$512$'],
    correctAnswer: 2,
    explanation: '$a$ ও $b$ এর মধ্যে $n$-টি গুণোত্তর মধ্যক প্রবেশ করালে তাদের গুণফল হয় $(\\sqrt{ab})^n$। এখানে $n = 3$, তাই গুণফল $= (\\sqrt{1 \\times 256})^3 = 16^3 = 4096$।'
  },
  {
    id: 'alg-2-m3-14',
    question: '$0.2\\overline{34}$ আবৃত্ত দশমিক সংখ্যাটির মূলদ (ভগ্নাংশ) আকার কোনটি?',
    options: ['$\\frac{232}{999}$', '$\\frac{116}{495}$', '$\\frac{234}{990}$', '$\\frac{117}{495}$'],
    correctAnswer: 1,
    explanation: '$0.2\\overline{34} = \\frac{2}{10} + \\frac{34}{10^3} + \\frac{34}{10^5} + \\dots = \\frac{1}{5} + \\frac{34/1000}{1 - 1/100} = \\frac{1}{5} + \\frac{34}{990} = \\frac{232}{990} = \\frac{116}{495}$।'
  },
  {
    id: 'alg-2-m3-15',
    question: 'তিনটি সংখ্যা গুণোত্তর প্রগতিতে (G.P.) আছে। তাদের সমষ্টি $52$ এবং দুটি করে নিয়ে গুণফলের সমষ্টি $624$। সংখ্যা তিনটি কী কী?',
    options: ['$4, 12, 36$', '$2, 10, 50$', '$6, 12, 24$', '$4, 16, 32$'],
    correctAnswer: 0,
    explanation: 'ধরি সংখ্যা তিনটি $a, ar, ar^2$। প্রশ্নানুসারে, $a(1+r+r^2) = 52$ এবং $a^2r(1+r+r^2) = 624 \\implies ar = 12$। অতএব $12/r + 12 + 12r = 52 \\implies 3r^2 - 10r + 3 = 0 \\implies r = 3$ বা $1/3$। সংখ্যাগুলি $4, 12, 36$।'
  }
];

// Mock-04: Harmonic Progression (H.P.) & A, G, H Relations (15 MCQs)
export const apGpMock4MCQs: MCQ[] = [
  {
    id: 'alg-2-m4-1',
    question: 'একটি বিপরীত প্রগতির (H.P.) চতুর্থ পদ $\\frac{3}{5}$ এবং অষ্টম পদ $\\frac{1}{3}$ হলে, প্রগতিটির প্রথম পদ কত?',
    options: ['$\\frac{2}{3}$', '$\\frac{3}{2}$', '$\\frac{1}{2}$', '$3$'],
    correctAnswer: 1,
    explanation: 'অনুরূপ সমান্তর প্রগতিতে $T_4 = \\frac{5}{3}$ এবং $T_8 = 3$। অতএব $4d = 3 - \\frac{5}{3} = \\frac{4}{3} \\implies d = \\frac{1}{3}$। প্রথম পদ $a = \\frac{5}{3} - 3 \\cdot \\frac{1}{3} = \\frac{2}{3}$। সুতরাং H.P.-টির প্রথম পদ $\\frac{3}{2}$।'
  },
  {
    id: 'alg-2-m4-2',
    question: 'দুটি অসমান ধনাত্মক সংখ্যা $a$ ও $b$ এর সমান্তর মধ্যক $A$, গুণোত্তর মধ্যক $G$ এবং বিপরীত মধ্যক $H$ হলে, নিচের কোনটি সর্বদা সত্য?',
    options: ['$A^2 = GH$ এবং $A < G < H$', '$G^2 = AH$ এবং $A > G > H$', '$H^2 = AG$ এবং $G > A > H$', '$A + H = 2G$'],
    correctAnswer: 1,
    explanation: '$A = \\frac{a+b}{2}, G = \\sqrt{ab}, H = \\frac{2ab}{a+b}$ থেকে সরাসরি পাওয়া যায় $AH = G^2$। এছাড়া অসমান ধনাত্মক সংখ্যার ক্ষেত্রে সর্বদা $A > G > H$ হয়।'
  },
  {
    id: 'alg-2-m4-3',
    question: 'যদি $a, b, c$ বিপরীত প্রগতিতে (H.P.) থাকে, তবে $\\frac{b+a}{b-a} + \\frac{b+c}{b-c}$ এর মান কত?',
    options: ['$0$', '$1$', '$2$', '$4$'],
    correctAnswer: 2,
    explanation: 'যেহেতু $b = \\frac{2ac}{a+c}$, তাই $\\frac{b+a}{b-a} = \\frac{3c+a}{c-a}$ এবং $\\frac{b+c}{b-c} = -\\frac{3a+c}{c-a}$। যোগ করলে $\\frac{2c - 2a}{c - a} = 2$ পাওয়া যায়।'
  },
  {
    id: 'alg-2-m4-4',
    question: 'যদি একটি বিপরীত প্রগতির (H.P.) $m$-তম পদ $n$ এবং $n$-তম পদ $m$ হয় ($m \\neq n$), তবে $(m+n)$-তম পদ কত?',
    options: ['$\\frac{m+n}{mn}$', '$\\frac{mn}{m-n}$', '$mn$', '$\\frac{mn}{m+n}$'],
    correctAnswer: 3,
    explanation: 'অনুরূপ সমান্তর প্রগতিতে $A_m = \\frac{1}{n}$ এবং $A_n = \\frac{1}{m}$, যেখান থেকে $d = \\frac{1}{mn}$ এবং $a = \\frac{1}{mn}$ পাওয়া যায়। অতএব $A_{m+n} = \\frac{m+n}{mn}$, অর্থাৎ H.P.-টির $(m+n)$-তম পদ $= \\frac{mn}{m+n}$।'
  },
  {
    id: 'alg-2-m4-5',
    question: 'দুটি ধনাত্মক সংখ্যার বিপরীত মধ্যক (H.M.) $4$। তাদের সমান্তর মধ্যক $A$ এবং গুণোত্তর মধ্যক $G$ যদি $2A + G^2 = 27$ সম্পর্কটি সিদ্ধ করে, তবে সংখ্যা দুটি কী কী?',
    options: ['$3, 6$', '$2, 7$', '$4, 5$', '$1, 8$'],
    correctAnswer: 0,
    explanation: 'আমরা জানি $G^2 = AH = 4A$। সমীকরণে বসালে $2A + 4A = 27 \\implies A = \\frac{9}{2}$ এবং $G^2 = 18$। অর্থাৎ $a+b = 9$ এবং $ab = 18$, তাই সংখ্যা দুটি $3$ ও $6$।'
  },
  {
    id: 'alg-2-m4-6',
    question: 'যদি $(b-c)^2, (c-a)^2, (a-b)^2$ সমান্তর প্রগতিতে (A.P.) থাকে (যেখানে $a, b, c$ পরস্পর অসমান), তবে $\\frac{1}{b-c}, \\frac{1}{c-a}, \\frac{1}{a-b}$ কোন প্রগতিতে আছে?',
    options: ['গুণোত্তর প্রগতি (G.P.)', 'সমান্তর প্রগতি (A.P.)', 'বিপরীত প্রগতি (H.P.)', 'কোনোটিই নয়'],
    correctAnswer: 1,
    explanation: 'ধরি $x=b-c, y=c-a, z=a-b$, যেখানে $x+y+z=0$। যেহেতু $x^2, y^2, z^2$ A.P.-তে আছে, $2y^2 = x^2 + z^2 = x^2 + (x+y)^2 \\implies y^2 - 2xy - 2x^2 = 0$। এখন $\\frac{1}{y} - \\frac{1}{x} = \\frac{x-y}{xy}$ এবং $\\frac{1}{z} - \\frac{1}{y} = \\frac{2y+x}{-y(x+y)}$ সমান হয় যদি $x(2y+x) = y^2-x^2 \\iff y^2 - 2xy - 2x^2 = 0$, যা সত্য। তাই পদগুলি A.P.-তে আছে।'
  },
  {
    id: 'alg-2-m4-7',
    question: 'যদি $a, b, c$ বিপরীত প্রগতিতে (H.P.) থাকে এবং $a - 2b + c > 0$ হয়, তবে $\\log(a+c) + \\log(a - 2b + c)$ এর মান কত?',
    options: ['$2\\log|a-c|$', '$\\log(a+c)$', '$2\\log(a+c)$', '$0$'],
    correctAnswer: 0,
    explanation: '$b = \\frac{2ac}{a+c}$ বসিয়ে পাই: $(a+c)(a - 2b + c) = (a+c)^2 - 4ac = (a-c)^2$। সুতরাং $\\log[(a+c)(a-2b+c)] = \\log(a-c)^2 = 2\\log|a-c|$।'
  },
  {
    id: 'alg-2-m4-8',
    question: 'যদি $a, x, y, z, b$ সমান্তর প্রগতিতে (A.P.) থাকে যেখানে $x+y+z=15$ এবং $a, p, q, r, b$ বিপরীত প্রগতিতে (H.P.) থাকে যেখানে $\\frac{1}{p} + \\frac{1}{q} + \\frac{1}{r} = \\frac{5}{3}$, তবে $a$ ও $b$ এর মান কত?',
    options: ['$2, 8$', '$3, 7$', '$1, 9$', '$4, 6$'],
    correctAnswer: 2,
    explanation: 'সমান্তর প্রগতিতে $x+y+z = \\frac{3(a+b)}{2} = 15 \\implies a+b = 10$। বিপরীত প্রগতিতে $\\frac{1}{p} + \\frac{1}{q} + \\frac{1}{r} = \\frac{3}{2}\\left(\\frac{1}{a} + \\frac{1}{b}\\right) = \\frac{5}{3} \\implies \\frac{a+b}{ab} = \\frac{10}{9} \\implies ab = 9$। অতএব $a, b$ হলো $1, 9$।'
  },
  {
    id: 'alg-2-m4-9',
    question: 'যদি $\\frac{a-b}{b-c} = \\frac{a}{c}$ হয় ($a, b, c > 0$), তবে $a, b, c$ কোন প্রগতিতে আছে?',
    options: ['সমান্তর প্রগতি (A.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'অ্যারিথমেটিকো-জিওমেট্রিক প্রগতি', 'বিপরীত প্রগতি (H.P.)'],
    correctAnswer: 3,
    explanation: '$c(a-b) = a(b-c) \\implies ac - bc = ab - ac \\implies 2ac = b(a+c) \\implies b = \\frac{2ac}{a+c}$। সুতরাং $a, b, c$ বিপরীত প্রগতিতে (H.P.) আছে।'
  },
  {
    id: 'alg-2-m4-10',
    question: 'যদি $a^x = b^y = c^z$ এবং $a, b, c$ গুণোত্তর প্রগতিতে (G.P.) থাকে ($a,b,c > 1$), তবে $x, y, z$ কোন প্রগতিতে আছে?',
    options: ['সমান্তর প্রগতি (A.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'বিপরীত প্রগতি (H.P.)', 'কোনোটিই নয়'],
    correctAnswer: 2,
    explanation: '$a^x = b^y = c^z = k$ ধরলে $x = \\frac{\\ln k}{\\ln a}, y = \\frac{\\ln k}{\\ln b}, z = \\frac{\\ln k}{\\ln c}$। যেহেতু $a,b,c$ G.P.-তে আছে, $\\ln a, \\ln b, \\ln c$ A.P.-তে আছে, অর্থাৎ $\\frac{1}{x}, \\frac{1}{y}, \\frac{1}{z}$ A.P.-তে আছে। তাই $x, y, z$ H.P.-তে আছে।'
  },
  {
    id: 'alg-2-m4-11',
    question: 'যদি $a(b-c)x^2 + b(c-a)x + c(a-b) = 0$ সমীকরণের মূল দুটি সমান হয়, তবে $a, b, c$ কোন প্রগতিতে আছে?',
    options: ['বিপরীত প্রগতি (H.P.)', 'সমান্তর প্রগতি (A.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'কোনোটিই নয়'],
    correctAnswer: 0,
    explanation: '$x = 1$ বসালে সমীকরণের বামপক্ষ $0$ হয়, তাই $1$ একটি মূল। যেহেতু মূল দুটি সমান, উভয় মূলই $1$। মূলদ্বয়ের গুণফল $= \\frac{c(a-b)}{a(b-c)} = 1 \\implies 2ac = b(a+c)$, অর্থাৎ $a, b, c$ H.P.-তে আছে।'
  },
  {
    id: 'alg-2-m4-12',
    question: 'যদি $a, b, c$ বিপরীত প্রগতিতে (H.P.) থাকে (সব পদ ধনাত্মক), তবে $\\frac{a}{b+c}, \\frac{b}{c+a}, \\frac{c}{a+b}$ কোন প্রগতিতে থাকবে?',
    options: ['সমান্তর প্রগতি (A.P.)', 'বিপরীত প্রগতি (H.P.)', 'গুণোত্তর প্রগতি (G.P.)', 'কোনোটিই নয়'],
    correctAnswer: 1,
    explanation: '$\\frac{1}{a}, \\frac{1}{b}, \\frac{1}{c}$ A.P.-তে আছে। প্রতিটিকে $(a+b+c)$ দিয়ে গুণ করে $1$ বিয়োগ করলে $\\frac{b+c}{a}, \\frac{c+a}{b}, \\frac{a+b}{c}$ A.P.-তে থাকে। তাই তাদের অনোন্যক $\\frac{a}{b+c}, \\frac{b}{c+a}, \\frac{c}{a+b}$ H.P.-তে আছে।'
  },
  {
    id: 'alg-2-m4-13',
    question: 'দুটি ধনাত্মক সংখ্যা $a$ ও $b$ এর মধ্যে দুটি সমান্তর মধ্যক $A_1, A_2$, দুটি গুণোত্তর মধ্যক $G_1, G_2$ এবং দুটি বিপরীত মধ্যক $H_1, H_2$ প্রবেশ করানো হলে, $\\frac{G_1 G_2}{H_1 H_2} \\cdot \\frac{H_1 + H_2}{A_1 + A_2}$ এর মান কত?',
    options: ['$2$', '$0$', '$1$', '$\\frac{1}{2}$'],
    correctAnswer: 2,
    explanation: 'প্রগতির ধর্ম অনুযায়ী $G_1 G_2 = ab$, $A_1 + A_2 = a+b$ এবং $\\frac{1}{H_1} + \\frac{1}{H_2} = \\frac{1}{a} + \\frac{1}{b} = \\frac{a+b}{ab}$। প্রদত্ত রাশিটি $= \\frac{G_1 G_2}{A_1+A_2}\\left(\\frac{1}{H_1}+\\frac{1}{H_2}\\right) = \\frac{ab}{a+b} \\cdot \\frac{a+b}{ab} = 1$।'
  },
  {
    id: 'alg-2-m4-14',
    question: 'যদি $x, y, z$ বিপরীত প্রগতিতে (H.P.) থাকে, তবে $\\frac{1}{y-x} + \\frac{1}{y-z}$ এর মান নিচের কোনটির সমান?',
    options: ['$\\frac{1}{y}$', '$\\frac{2}{y}$', '$\\frac{1}{x+z}$', '$\\frac{1}{x-z}$'],
    correctAnswer: 1,
    explanation: 'যেহেতু $y = \\frac{2xz}{x+z}$, তাই $y-x = \\frac{x(z-x)}{x+z}$ এবং $y-z = \\frac{z(x-z)}{x+z}$। অতএব $\\frac{1}{y-x} + \\frac{1}{y-z} = \\frac{x+z}{z-x}\\left(\\frac{1}{x} - \\frac{1}{z}\\right) = \\frac{x+z}{xz} = \\frac{2}{y}$।'
  },
  {
    id: 'alg-2-m4-15',
    question: 'দুটি ধনাত্মক সংখ্যার সমান্তর মধ্যক $A$ এবং গুণোত্তর মধ্যক $G$ এর অনুপাত $5 : 3$ হলে, সংখ্যা দুটির অনুপাত কত হতে পারে?',
    options: ['$4 : 1$', '$5 : 3$', '$16 : 1$', '$9 : 1$'],
    correctAnswer: 3,
    explanation: 'সংখ্যা দুটির অনুপাত $= \\frac{A + \\sqrt{A^2 - G^2}}{A - \\sqrt{A^2 - G^2}} = \\frac{5 + \\sqrt{25-9}}{5 - \\sqrt{25-9}} = \\frac{5+4}{5-4} = 9 : 1$।'
  }
];

// Mock-05: A.G.P. & Method of Differences / Telescoping Series (15 MCQs)
export const apGpMock5MCQs: MCQ[] = [
  {
    id: 'alg-2-m5-1',
    question: 'যদি $|x| < 1$ হয়, তবে অসীম ধারা $1 + 2x + 3x^2 + 4x^3 + \\dots \\infty$ এর সমষ্টি কত?',
    options: ['$\\frac{1}{1-x}$', '$\\frac{1}{(1-x)^2}$', '$\\frac{x}{(1-x)^2}$', '$\\frac{1+x}{(1-x)^2}$'],
    correctAnswer: 1,
    explanation: 'ধরি $S = 1 + 2x + 3x^2 + \\dots$। তাহলে $xS = x + 2x^2 + 3x^3 + \\dots$। বিয়োগ করলে $(1-x)S = 1 + x + x^2 + \\dots = \\frac{1}{1-x} \\implies S = \\frac{1}{(1-x)^2}$।'
  },
  {
    id: 'alg-2-m5-2',
    question: 'অসীম ধারা $1 + \\frac{4}{5} + \\frac{7}{5^2} + \\frac{10}{5^3} + \\dots \\infty$ এর যোগফল কত?',
    options: ['$\\frac{35}{16}$', '$\\frac{16}{35}$', '$\\frac{25}{16}$', '$\\frac{15}{16}$'],
    correctAnswer: 0,
    explanation: 'এটি একটি A.G.P. যেখানে $a=1, d=3, r=\\frac{1}{5}$। অসীম সমষ্টি $S_\\infty = \\frac{a}{1-r} + \\frac{dr}{(1-r)^2} = \\frac{1}{4/5} + \\frac{3 \\cdot (1/5)}{16/25} = \\frac{5}{4} + \\frac{15}{16} = \\frac{35}{16}$।'
  },
  {
    id: 'alg-2-m5-3',
    question: '$\\sum_{r=1}^{n} \\frac{1}{r(r+1)(r+2)}$ ধারাটির যোগফল কত?',
    options: ['$\\frac{n(n+1)}{4(n+2)(n+3)}$', '$\\frac{n(n+3)}{2(n+1)(n+2)}$', '$\\frac{n(n+3)}{4(n+1)(n+2)}$', '$\\frac{n+3}{4(n+1)(n+2)}$'],
    correctAnswer: 2,
    explanation: '$\\frac{1}{r(r+1)(r+2)} = \\frac{1}{2}\\left[\\frac{1}{r(r+1)} - \\frac{1}{(r+1)(r+2)}\\right]$। টেলিস্কোপিং যোগফল $= \\frac{1}{2}\\left[\\frac{1}{2} - \\frac{1}{(n+1)(n+2)}\\right] = \\frac{n(n+3)}{4(n+1)(n+2)}$।'
  },
  {
    id: 'alg-2-m5-4',
    question: 'অসীম ধারা $\\frac{1}{1 \\cdot 4} + \\frac{1}{4 \\cdot 7} + \\frac{1}{7 \\cdot 10} + \\dots \\infty$ এর সমষ্টি কত?',
    options: ['$\\frac{1}{4}$', '$1$', '$\\frac{1}{2}$', '$\\frac{1}{3}$'],
    correctAnswer: 3,
    explanation: '$T_r = \\frac{1}{(3r-2)(3r+1)} = \\frac{1}{3}\\left(\\frac{1}{3r-2} - \\frac{1}{3r+1}\\right)$। অতএব $S_\\infty = \\lim_{n \\to \\infty} \\frac{1}{3}\\left(1 - \\frac{1}{3n+1}\\right) = \\frac{1}{3}$।'
  },
  {
    id: 'alg-2-m5-5',
    question: '$\\sum_{r=1}^{\\infty} \\frac{r}{2^r}$ এর মান কত?',
    options: ['$2$', '$1$', '$4$', '$\\frac{3}{2}$'],
    correctAnswer: 0,
    explanation: '$\\sum_{r=1}^{\\infty} r x^r = \\frac{x}{(1-x)^2}$ ($|x| < 1$) সূত্রে $x = \\frac{1}{2}$ বসালে পাই $\\frac{1/2}{(1 - 1/2)^2} = \\frac{1/2}{1/4} = 2$।'
  },
  {
    id: 'alg-2-m5-6',
    question: '$\\sum_{r=1}^{n} (r \\cdot r!)$ এর মান কত?',
    options: ['$n! - 1$', '$(n+1)! - 1$', '$(n+1)! + 1$', '$n(n+1)!$'],
    correctAnswer: 1,
    explanation: '$r \\cdot r! = (r+1 - 1)r! = (r+1)! - r!$। $r=1$ থেকে $n$ পর্যন্ত যোগ করলে সব মধ্যবর্তী পদ কেটে গিয়ে অবশিষ্ট থাকে $(n+1)! - 1! = (n+1)! - 1$।'
  },
  {
    id: 'alg-2-m5-7',
    question: '$\\sum_{r=1}^{\\infty} \\tan^{-1}\\left(\\frac{1}{r^2 + r + 1}\\right)$ এর মান কত?',
    options: ['$\\frac{\\pi}{2}$', '$\\frac{\\pi}{3}$', '$\\frac{\\pi}{4}$', '$\\pi$'],
    correctAnswer: 2,
    explanation: '$\\tan^{-1}\\left(\\frac{(r+1) - r}{1 + r(r+1)}\\right) = \\tan^{-1}(r+1) - \\tan^{-1}(r)$। $n$ পর্যন্ত সমষ্টি $\\tan^{-1}(n+1) - \\frac{\\pi}{4}$। $n \\to \\infty$ হলে মান $\\frac{\\pi}{2} - \\frac{\\pi}{4} = \\frac{\\pi}{4}$।'
  },
  {
    id: 'alg-2-m5-8',
    question: '$1 + 3 + 7 + 15 + 31 + \\dots$ ধারাটির প্রথম $n$ সংখ্যক পদের সমষ্টি কত?',
    options: ['$2^n - n - 1$', '$2^{n+1} - n - 1$', '$2^{n+1} + n - 2$', '$2^{n+1} - n - 2$'],
    correctAnswer: 3,
    explanation: 'সাধারণ পদ $T_k = 2^k - 1$। অতএব $S_n = \\sum_{k=1}^n (2^k - 1) = 2(2^n - 1) - n = 2^{n+1} - n - 2$।'
  },
  {
    id: 'alg-2-m5-9',
    question: '$3 + 7 + 13 + 21 + 31 + \\dots$ ধারাটির $n$-তম পদ কত?',
    options: ['$n^2 + n + 1$', '$n^2 - n + 1$', '$n^2 + 2n$', '$n^2 + n - 1$'],
    correctAnswer: 0,
    explanation: 'পরপর পদগুলির অন্তর $4, 6, 8, 10, \\dots$ যা A.P.-তে আছে। অন্তর পদ্ধতিতে $T_n = 3 + \\sum_{k=1}^{n-1}(2k+2) = 3 + (n-1)n + 2(n-1) = n^2 + n + 1$।'
  },
  {
    id: 'alg-2-m5-10',
    question: '$\\sum_{r=1}^{n} \\frac{r}{1 + r^2 + r^4}$ এর মান কত?',
    options: ['$\\frac{n(n+1)}{n^2+n+1}$', '$\\frac{n(n+1)}{2(n^2+n+1)}$', '$\\frac{n^2+n}{2(n^2-n+1)}$', '$\\frac{n}{2(n^2+n+1)}$'],
    correctAnswer: 1,
    explanation: '$1 + r^2 + r^4 = (r^2 - r + 1)(r^2 + r + 1)$। অতএব $\\frac{r}{1+r^2+r^4} = \\frac{1}{2}\\left(\\frac{1}{r^2-r+1} - \\frac{1}{r^2+r+1}\\right)$। টেলিস্কোপিং যোগফলে $S_n = \\frac{1}{2}\\left(1 - \\frac{1}{n^2+n+1}\\right) = \\frac{n(n+1)}{2(n^2+n+1)}$।'
  },
  {
    id: 'alg-2-m5-11',
    question: '$\\sum_{r=1}^{\\infty} \\frac{r^2}{2^r}$ এর মান কত?',
    options: ['$4$', '$5$', '$6$', '$8$'],
    correctAnswer: 2,
    explanation: 'ধরি $S = \\frac{1}{2} + \\frac{4}{2^2} + \\frac{9}{2^3} + \\dots$। $\\frac{S}{2}$ বিয়োগ করে পাই $\\frac{S}{2} = \\frac{1}{2} + \\frac{3}{2^2} + \\frac{5}{2^3} + \\dots$। পুনরায় $\\frac{S}{4}$ বিয়োগ করলে $\\frac{S}{4} = \\frac{1}{2} + \\frac{2}{2^2} + \\frac{2}{2^3} + \\dots = \\frac{1}{2} + 1 = \\frac{3}{2} \\implies S = 6$।'
  },
  {
    id: 'alg-2-m5-12',
    question: 'অসীম ধারা $\\frac{1}{1 \\cdot 2 \\cdot 3 \\cdot 4} + \\frac{1}{2 \\cdot 3 \\cdot 4 \\cdot 5} + \\frac{1}{3 \\cdot 4 \\cdot 5 \\cdot 6} + \\dots \\infty$ এর মান কত?',
    options: ['$\\frac{1}{6}$', '$\\frac{1}{12}$', '$\\frac{1}{24}$', '$\\frac{1}{18}$'],
    correctAnswer: 3,
    explanation: '$T_r = \\frac{1}{3}\\left[\\frac{1}{r(r+1)(r+2)} - \\frac{1}{(r+1)(r+2)(r+3)}\\right]$। অতএব অসীম সমষ্টি $= \\frac{1}{3} \\cdot \\frac{1}{1 \\cdot 2 \\cdot 3} = \\frac{1}{18}$।'
  },
  {
    id: 'alg-2-m5-13',
    question: 'গুণফল $\\left(1 - \\frac{1}{2^2}\\right)\\left(1 - \\frac{1}{3^2}\\right)\\left(1 - \\frac{1}{4^2}\\right) \\cdots \\left(1 - \\frac{1}{n^2}\\right)$ ($n \\ge 2$) এর মান কত?',
    options: ['$\\frac{n+1}{2n}$', '$\\frac{n-1}{2n}$', '$\\frac{1}{2}$', '$\\frac{n+1}{n}$'],
    correctAnswer: 0,
    explanation: '$\\prod_{k=2}^n \\frac{(k-1)(k+1)}{k^2} = \\left(\\frac{1}{2}\\cdot\\frac{2}{3}\\cdots\\frac{n-1}{n}\\right)\\left(\\frac{3}{2}\\cdot\\frac{4}{3}\\cdots\\frac{n+1}{n}\\right) = \\frac{1}{n} \\cdot \\frac{n+1}{2} = \\frac{n+1}{2n}$।'
  },
  {
    id: 'alg-2-m5-14',
    question: '$1 \\cdot 2 + 2 \\cdot 3 + 3 \\cdot 4 + \\dots + n(n+1)$ ধারাটির সমষ্টি কত?',
    options: ['$\\frac{n(n+1)(n+2)}{2}$', '$\\frac{n(n+1)(n+2)}{3}$', '$\\frac{n(n+1)(2n+1)}{6}$', '$\\frac{n(n+1)(n+2)}{6}$'],
    correctAnswer: 1,
    explanation: '$r(r+1) = \\frac{1}{3}[r(r+1)(r+2) - (r-1)r(r+1)]$। টেলিস্কোপিং যোগফলে সমষ্টি $= \\frac{n(n+1)(n+2)}{3}$।'
  },
  {
    id: 'alg-2-m5-15',
    question: '$\\sum_{r=1}^{n} (2r-1) 2^{r-1}$ এর মান কত?',
    options: ['$(2n-1)2^n + 1$', '$(2n+3)2^n - 3$', '$(2n-3)2^n + 3$', '$(2n-3)2^{n+1} + 3$'],
    correctAnswer: 2,
    explanation: 'ধরি $S = 1 + 3\\cdot 2 + 5\\cdot 2^2 + \\dots + (2n-1)2^{n-1}$। $2S$ থেকে $S$ বিয়োগ করলে: $S = (2n-1)2^n - 1 - 2(2 + 2^2 + \\dots + 2^{n-1}) = (2n-1)2^n - 1 - 2(2^n - 2) = (2n-3)2^n + 3$।'
  }
];
