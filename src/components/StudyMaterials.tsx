import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import {
  BookOpen,
  FileText,
  ArrowLeft,
  Search,
  ChevronRight,
  ChevronUp,
  Lock,
  Clock,
  X,
  Sparkles,
  Folder,
  FolderOpen,
  Download,
  ChevronDown,
  LayoutGrid,
  ListTree,
  Printer,
  MessageCircle,
  Award,
  CheckCircle2,
  Copy,
  Check
} from 'lucide-react';
import toast from 'react-hot-toast';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { CONTACT_INFO } from '../constants';
import { MathPlot } from './MathPlot';
import { useNavigate } from 'react-router-dom';
import { exportStudyMaterialPDF } from '../utils/studyMaterialPdfExport';
import { ReadingTheme, ReadingThemeToggle, useReadingTheme } from './ReadingThemeToggle';

// ── Types ───────────────────────────────────────────────────────────────────────

type MaterialType = 'article' | 'guide' | 'notes';
type FilterType = 'all' | MaterialType;

interface Material {
  id: string;
  title: string;
  description: string;
  type: MaterialType;
  category: string;
  topic: string;
  isPremium: boolean;
  readTime: string;
  content?: string;
  date?: string;
  badge?: string;
}

// ── Markdown Content Modules ──────────────────────────────────────────────────

const sampleContent = `
## Introduction

Mathematics is the language of the universe. In this guide, we explore core conceptual foundations, step-by-step analytical methods, and problem-solving techniques.

### Key Concepts

1. **Variables and Constants**: Distinguishing dynamically evolving parameters from structural invariants.
2. **Equations & Systems**: Equilibrium conditions and solvability criteria.
3. **Functions & Mappings**: Well-defined correspondences between input domains and output ranges.

### Core Formulas

*   **Quadratic Formula**: $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$
*   **Pythagorean Identity**: $\\sin^2 \\theta + \\cos^2 \\theta = 1$
*   **Euler's Relation**: $e^{i\\theta} = \\cos \\theta + i\\sin \\theta$

> "Pure mathematics is, in its way, the poetry of logical ideas." — Albert Einstein
`;

// ── WB Board Class 12 (Third Semester) Content ──────────────────────────────────

const wb12Sem3FormulaVaultContent = `
# 📜 উচ্চ মাধ্যমিক ৩য় সেমিস্টার: সমগ্র ফর্মুলা ভল্ট ও রিভিশন শিট
### WBCHSE Class 12 (Third Semester) - Complete Formula Vault

পরীক্ষার আগের দিন সম্পূর্ণ রিভিশনের জন্য তৈরি বিশেষ ফর্মুলা সংকলন।

---

## ১. সম্বন্ধ ও চিত্রণ (Relations & Functions)

*   **সমতুল্যতা সম্বন্ধ (Equivalence Relation):**
    *   **স্বসম (Reflexive):** $\\forall a \\in A, (a, a) \\in R$
    *   **প্রতিসম (Symmetric):** $(a, b) \\in R \\implies (b, a) \\in R$
    *   **সংক্রমণ (Transitive):** $(a, b) \\in R \\text{ and } (b, c) \\in R \\implies (a, c) \\in R$
*   **চিত্রণের প্রকারভেদ (Mappings):**
    *   **একৈক (Injective):** $f(x_1) = f(x_2) \\implies x_1 = x_2$
    *   **উপরিচিত্রণ (Surjective):** $\\text{Range}(f) = \\text{Co-domain}(B)$
    *   **দ্বৈকৈক (Bijective):** একৈক + উপরিচিত্রণ (কেবলমাত্র এই ক্ষেত্রেই বিপরীত অপেক্ষক $f^{-1}$ বিদ্যমান)।
*   **বিপরীত বৃত্তীয় অপেক্ষকসমূহ (Inverse Trigonometric Functions):**
    *   $\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2}, \\quad x \\in [-1, 1]$
    *   $\\tan^{-1} x + \\cot^{-1} x = \\frac{\\pi}{2}, \\quad x \\in \\mathbb{R}$
    *   $\\sec^{-1} x + \\text{cosec}^{-1} x = \\frac{\\pi}{2}, \\quad |x| \\ge 1$
    *   $\\tan^{-1} x + \\tan^{-1} y = \\tan^{-1}\\left(\\frac{x+y}{1-xy}\\right), \\quad (xy < 1)$
    *   $2\\tan^{-1} x = \\sin^{-1}\\left(\\frac{2x}{1+x^2}\\right) = \\cos^{-1}\\left(\\frac{1-x^2}{1+x^2}\\right) = \\tan^{-1}\\left(\\frac{2x}{1-x^2}\\right)$

---

## ২. ম্যাট্রিক্স ও নির্ণায়ক (Matrices & Determinants)

*   **ম্যাট্রিক্সের গুণন ও পরিবর্ত (Transpose):**
    *   $(AB)^T = B^T A^T$ (Reversal Law)
    *   প্রতিসম ম্যাট্রিক্স: $A^T = A$
    *   বিপ্রতিসম ম্যাট্রিক্স: $A^T = -A$ (মুখ্য কর্ণের সকল উপাদান শূন্য)।
*   **নির্ণায়কের ধর্মাবলী (Determinant Properties):**
    *   $|AB| = |A| \\cdot |B|$
    *   $|kA| = k^n |A|$ (যেখানে $n$ হল বর্গ ম্যাট্রিক্সের ক্রম/order)।
    *   $|A^T| = |A|$
*   **অ্যাডজয়েন্ট ও বিপরীত ম্যাট্রিক্স (Adjoint & Inverse):**
    *   $A \\cdot (\\text{adj } A) = (\\text{adj } A) \\cdot A = |A| I_n$
    *   $|\\text{adj } A| = |A|^{n-1}$
    *   বিপরীত ম্যাট্রিক্স: $A^{-1} = \\frac{\\text{adj } A}{|A|} \\quad (|A| \\neq 0)$
*   **ম্যাট্রিক্স পদ্ধতিতে সমীকরণ জোট সমাধান:**
    $$AX = B \\implies X = A^{-1} B$$

---

## ৩. কলনবিদ্যা (Calculus - Continuity & 2nd Order Derivative)

*   **সন্ততা (Continuity):**
    $$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$$
*   **অবকলনযোগ্যতা (Differentiability):**
    $$Lf'(a) = Rf'(a) \\implies \\lim_{h \\to 0^-} \\frac{f(a+h)-f(a)}{h} = \\lim_{h \\to 0^+} \\frac{f(a+h)-f(a)}{h}$$
*   **প্রাচলিক সমীকরণ (Parametric Differentiation):**
    $$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}, \\quad \\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{dt}{dx}$$

---

## ৪. সম্ভাবনা ও বেয়স উপপাদ্য (Probability & Bayes' Theorem)

*   **শর্তাধীন সম্ভাবনা:** $P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) > 0)$
*   **গুণন উপপাদ্য:** $P(A \\cap B) = P(A) \\cdot P(B|A) = P(B) \\cdot P(A|B)$
*   **স্বাধীন ঘটনা:** $P(A \\cap B) = P(A) \\cdot P(B)$
*   **বেয়স উপপাদ্য (Bayes' Theorem):**
    $$P(E_i|A) = \\frac{P(E_i) \\cdot P(A|E_i)}{\\sum_{k=1}^n P(E_k) \\cdot P(A|E_k)}$$
`;

const wb12Sem3RelationsContent = `
## ইউনিট ১: সম্বন্ধ ও অপেক্ষক (Relations & Functions)
### WB Board Class 12 (Third Semester) Special Notes

এই ইউনিটে সম্বন্ধ, চিত্রণ বা অপেক্ষক এবং বিপরীত বৃত্তীয় অপেক্ষকসমূহ (Inverse Trigonometric Functions) বিশদভাবে আলোচিত হয়েছে।

---

### ১. সম্বন্ধ (Relations)
একটি অশূন্য সেট $A$-এর ওপর সংজ্ঞাত সম্বন্ধ $R \\subseteq A \\times A$:
*   **স্বসম (Reflexive):** যদি প্রত্যেক $a \\in A$-এর জন্য $(a, a) \\in R$ হয়।
*   **প্রতিসম (Symmetric):** যদি $(a, b) \\in R \\implies (b, a) \\in R$ হয়।
*   **সংক্রমণ (Transitive):** যদি $(a, b) \\in R$ এবং $(b, c) \\in R \\implies (a, c) \\in R$ হয়।
*   **সমতুল্যতা সম্বন্ধ (Equivalence Relation):** কোনো সম্বন্ধ যদি একাধারে স্বসম, প্রতিসম এবং সংক্রমণ হয়, তবে তাকে সমতুল্যতা সম্বন্ধ বলে।
*   **সমতুল্যতা শ্রেণি (Equivalence Class):** $[a] = \\{x \\in A : (x, a) \\in R\\}$

---

### ২. চিত্রণ বা অপেক্ষক (Mapping or Functions)
একটি চিত্রণ $f: A \\to B$:
*   **একৈক চিত্রণ (One-One / Injective):** $f(x_1) = f(x_2) \\implies x_1 = x_2$ (প্রত্যেক ভিন্ন উপাদানের ভিন্ন প্রতিবিম্ব থাকে)।
*   **উপরিচিত্রণ (Onto / Surjective):** পাল্লা (Range of $f$) = উপ-অঞ্চল (Co-domain $B$)। অর্থাৎ প্রত্যেক $y \\in B$-এর জন্য অন্তত একটি প্রাক্-প্রতিবিম্ব $x \\in A$ থাকে যেখানে $f(x) = y$।
*   **দ্বৈকৈক চিত্রণ (Bijective):** চিত্রণটি একই সাথে একৈক এবং উপরিচিত্রণ হলে তাকে দ্বৈকৈক বা বাইজেক্টিভ বলে। কেবলমাত্র বাইজেক্টিভ চিত্রণের বিপরীত চিত্রণ ($f^{-1}$) নির্ণয় করা সম্ভব।
*   **সংযোজিত অপেক্ষক (Composition of Functions):** $(g \\circ f)(x) = g(f(x))$, যেখানে $f: A \\to B$ এবং $g: B \\to C$।

---

### ৩. বিপরীত বৃত্তীয় অপেক্ষকসমূহ (Inverse Trigonometric Functions)
*   **$\\sin^{-1} x$:** অঞ্চল $[-1, 1]$, মুখ্য মান বিস্তার $\\left[-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right]$
*   **$\\cos^{-1} x$:** অঞ্চল $[-1, 1]$, মুখ্য মান বিস্তার $[0, \\pi]$
*   **$\\tan^{-1} x$:** অঞ্চল $\\mathbb{R}$, মুখ্য মান বিস্তার $\\left(-\\frac{\\pi}{2}, \\frac{\\pi}{2}\\right)$
*   **গুরুত্বপূর্ণ ধর্মাবলি:**
    *   $\\sin^{-1} x + \\cos^{-1} x = \\frac{\\pi}{2} \\quad (x \\in [-1, 1])$
    *   $\\tan^{-1} x + \\cot^{-1} x = \\frac{\\pi}{2} \\quad (x \\in \\mathbb{R})$
    *   $\\tan^{-1} x + \\tan^{-1} y = \\tan^{-1}\\left(\\frac{x + y}{1 - xy}\\right) \\quad (xy < 1)$
`;

const wb12Sem3AlgebraContent = `
## ইউনিট ২: বীজগণিত (Algebra - Matrices & Determinants)
### WB Board Class 12 (Third Semester) Special Notes

ম্যাট্রিক্সের প্রকারভেদ, ম্যাট্রিক্স প্রক্রিয়াসমূহ, ডিটারমিন্যান্ট এবং সমীকরণ সমাধান।

---

### ১. ম্যাট্রিক্সের প্রকারভেদ ও প্রক্রিয়াসমূহ (Matrix Operations)
*   **প্রকারভেদ:** সারি ম্যাট্রিক্স (Row), স্তম্ভ ম্যাট্রিক্স (Column), বর্গ ম্যাট্রিক্স (Square), শূন্য ম্যাট্রিক্স (Null), একক ম্যাট্রিক্স ($I$), কর্ণ ম্যাট্রিক্স (Diagonal)।
*   **ম্যাট্রিক্স গুণন:** $A_{m \\times n}$ এবং $B_{n \\times p}$ হলে $AB_{m \\times p}$ সংজ্ঞাত হয়। মনে রাখবে সাধারণত $AB \\neq BA$ (ম্যাট্রিক্স গুণন বিনিময় নিয়ম মেনে চলে না)।
*   **পরিবর্ত ম্যাট্রিক্স (Transpose $A^T$ বা $A'$):**
    *   $(AB)^T = B^T A^T$ (Reversal Law)
    *   **প্রতিসম (Symmetric):** $A^T = A$
    *   **বিপ্রতিসম (Skew-Symmetric):** $A^T = -A$ (এর মুখ্য কর্ণের উপাদানসমূহ সর্বদাই শূন্য)।

---

### ২. ডিটারমিন্যান্ট বা নির্ণায়ক (Determinants)
*   $2 \\times 2$ ও $3 \\times 3$ ডিটারমিন্যান্টের বিস্তার।
*   **মাইনর ও কো-ফ্যাক্টর (Minors & Cofactors):** $A_{ij} = (-1)^{i+j} M_{ij}$
*   **গুরুত্বপূর্ণ ধর্মাবলী:**
    *   $|AB| = |A| \\cdot |B|$
    *   $|kA| = k^n |A|$ (যেখানে $n$ হল ম্যাট্রিক্সের ক্রম/order)।

---

### ৩. অ্যাডজয়েন্ট, বিপরীত ম্যাট্রিক্স ও রৈখিক সমীকরণ সমাধান
*   **Adjoint of Matrix:** $\\text{adj } A = [C_{ij}]^T$ (কো-ফ্যাক্টর ম্যাট্রিক্সের পরিবর্ত)।
*   **উপপাদ্য:** $A \\cdot (\\text{adj } A) = (\\text{adj } A) \\cdot A = |A| I$
*   **বিপরীত ম্যাট্রিক্স (Inverse Matrix $A^{-1}$):**
    $$A^{-1} = \\frac{\\text{adj } A}{|A|} \\quad (|A| \\neq 0)$$
*   **রৈখিক সমীকরণ জোটের সমাধান (Matrix Method):**
    $$AX = B \\implies X = A^{-1} B$$
`;

const wb12Sem3CalculusContent = `
## ইউনিট ৩: কলনবিদ্যা (Calculus - Continuity & Derivatives)
### WB Board Class 12 (Third Semester) Special Notes

সীমা (রিভিশন), সন্ততা ও অবকলনযোগ্যতা, অবকলন এবং দ্বিতীয় ক্রমের অন্তরকলজ।

---

### ১. সীমা (Limits - প্রাথমিক রিভিশন)
*   $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$
*   $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$
*   $\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$
*   $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$

---

### ২. সন্ততা ও অবকলনযোগ্যতা (Continuity and Differentiability)
*   $x = a$ বিন্দুতে অপেক্ষক $f(x)$ সন্তত হবে যদি:
    $$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$$
*   $x = a$ বিন্দুতে অবকলনযোগ্যতার শর্ত:
    $$Rf'(a) = Lf'(a) \\implies \\lim_{h \\to 0^+} \\frac{f(a+h) - f(a)}{h} = \\lim_{h \\to 0^-} \\frac{f(a+h) - f(a)}{h}$$
*   **বিশেষ দ্রষ্টব্য:** কোনো অপেক্ষক অবকলনযোগ্য হলে তা সর্বদাই সন্তত হয়, কিন্তু সন্তত হলে তা অবকলনযোগ্য নাও হতে পারে (যেমন $f(x) = |x|$ at $x = 0$)।

---

### ৩. অবকলন বা অন্তরকলন (Differentiation)
*   **শৃঙ্খল নিয়ম (Chain Rule):** $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$
*   **অব্যক্ত অপেক্ষক (Implicit Differentiation):** সমীকরণের উভয় পক্ষে $x$-এর সাপেক্ষে অবকলন করে $\\frac{dy}{dx}$ পৃথক করা।
*   **প্রাচলিক অপেক্ষক (Parametric Equations):** $x = f(t), y = g(t) \\implies \\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}$
*   **লগারিদমিক অবকলন:** যখন $y = [f(x)]^{g(x)}$ আকারে থাকে, তখন উভয় পক্ষে লগ নিয়ে অবকলন করতে হয়।

---

### ৪. দ্বিতীয় ক্রমের অন্তরকলজ (Second Order Derivative)
*   $\\frac{d^2y}{dx^2} = \\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)$
*   প্রাচলিক অপেক্ষকের ক্ষেত্রে সতর্কতা:
    $$\\frac{d^2y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{dt}{dx}$$
`;

const wb12Sem3ProbabilityContent = `
## ইউনিট ৪: সম্ভাবনা (Probability - Bayes' Theorem)
### WB Board Class 12 (Third Semester) Special Notes

শর্তাধীন সম্ভাবনা, গুণন উপপাদ্য এবং বেয়স উপপাদ্যের প্রমাণ ও গাণিতিক প্রয়োগ।

---

### ১. শর্তাধীন সম্ভাবনা (Conditional Probability)
$B$ ঘটনাটি ঘটে গেছে এই শর্তে $A$ ঘটনাটি ঘটার সম্ভাবনা:
$$P(A|B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) > 0)$$

---

### ২. সম্ভাবনা গুণন উপপাদ্য (Multiplication Theorem)
*   দুটি ঘটনার ক্ষেত্রে: $P(A \\cap B) = P(B) \\cdot P(A|B) = P(A) \\cdot P(B|A)$
*   **স্বাধীন ঘটনা (Independent Events):** যদি $A$ ও $B$ পরস্পর স্বাধীন ঘটনা হয়, তবে $P(A|B) = P(A)$ এবং:
    $$P(A \\cap B) = P(A) \\cdot P(B)$$

---

### ৩. সম্পূর্ণ সম্ভাবনার উপপাদ্য (Theorem of Total Probability)
ধরি $E_1, E_2, \\dots, E_n$ হল পারস্পরিক নিঃশেষ ও বিচ্ছিন্ন ঘটনা (Partition of Sample Space), এবং $A$ একটি যেকোনো ঘটনা। তাহলে:
$$P(A) = \\sum_{i=1}^n P(E_i) \\cdot P(A|E_i)$$

---

### ৪. বেয়স উপপাদ্য (Bayes' Theorem)
ঘটনাবলী $E_1, E_2, \\dots, E_n$ এর মধ্যে কোনো একটি ঘটেছে জানা থাকলে এবং পূর্বে ঘটনা $A$ ঘটে থাকলে:
$$P(E_k|A) = \\frac{P(E_k) \\cdot P(A|E_k)}{\\sum_{i=1}^n P(E_i) \\cdot P(A|E_i)}$$
*বোর্ডের পরীক্ষায় এই উপপাদ্যের বিবৃতি ও সমস্যা সমাধান ৫ নম্বরের প্রশ্নের জন্য অত্যন্ত গুরুত্বপূর্ণ।*
`;

// ── WBJEE One-Shot & Visual Guides ─────────────────────────────────────────────

const complexNumbersBengaliContent = `
## জটিল সংখ্যা (Complex Numbers) - One Shot for WBJEE

জটিল সংখ্যা WBJEE পরীক্ষার জন্য অত্যন্ত গুরুত্বপূর্ণ একটি অধ্যায়। এখান থেকে প্রতি বছর ২-৩ টি প্রশ্ন আসে।

### ১. জটিল সংখ্যার ধারণা (Concept of Complex Numbers)
কোনো সংখ্যাকে $z = x + iy$ আকারে প্রকাশ করা গেলে তাকে জটিল সংখ্যা বলে, যেখানে $x$ এবং $y$ হলো বাস্তব সংখ্যা এবং $i = \\sqrt{-1}$।
*   **বাস্তব অংশ (Real Part):** $Re(z) = x$
*   **অবাস্তব অংশ (Imaginary Part):** $Im(z) = y$

### ২. আরগ্যান্ড চিত্র (Argand Plane) ও পোলার আকার (Polar Form)
জটিল সংখ্যাকে একটি দ্বিমাত্রিক তলে বিন্দুরূপে $(x, y)$ প্রকাশ করা যায়।

*   **মডুলাস (Modulus):** মূলবিন্দু থেকে দূরত্ব, $|z| = r = \\sqrt{x^2 + y^2}$
*   **আর্গুমেন্ট (Argument):** $x$-অক্ষের ধনাত্মক দিকের সাথে উৎপন্ন কোণ, $\\theta = \\tan^{-1}(\\frac{y}{x})$
*   **পোলার আকার:** $z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$ (অয়লারের সূত্র)

### ৩. অনুবন্ধী জটিল সংখ্যা (Conjugate)
$z = x + iy$ হলে, এর অনুবন্ধী $\\bar{z} = x - iy$।
*   $z \\bar{z} = |z|^2$
*   $\\overline{z_1 \\pm z_2} = \\bar{z}_1 \\pm \\bar{z}_2$

### ৪. এককের ঘনমূল (Cube Roots of Unity)
সমীকরণ $x^3 = 1$ এর তিনটি মূল: $1, \\omega, \\omega^2$
*   $1 + \\omega + \\omega^2 = 0$
*   $\\omega^3 = 1$

### ৫. অয়লারের সমীকরণ ও ভিজ্যুয়াল গ্রাফ
$e^{ix} = \\cos x + i\\sin x$

\`\`\`mathplot
{
  "functions": [
    { "fn": "sin(x)", "color": "#d4af37", "name": "sin(x) [Imaginary Part]" },
    { "fn": "cos(x)", "color": "#60a5fa", "name": "cos(x) [Real Part]" }
  ],
  "domain": [-6.28, 6.28],
  "yDomain": [-1.5, 1.5],
  "step": 0.1,
  "height": 300
}
\`\`\`

### WBJEE গুরুত্বপূর্ণ সঞ্চারপথ (Locus):
1.  **সরলরেখা:** $|z - z_1| = |z - z_2|$ হলো $z_1$ ও $z_2$ এর সংযোগকারী রেখাংশের লম্ব সমদ্বিখণ্ডক।
2.  **বৃত্ত:** $|z - z_0| = r$ হলো কেন্দ্র $z_0$ এবং ব্যাসার্ধ $r$ বিশিষ্ট বৃত্ত।
`;

const coordinateGeometryBengaliContent = `
## স্থানাঙ্ক জ্যামিতি (Coordinate Geometry) - One Shot for WBJEE

স্থানাঙ্ক জ্যামিতি WBJEE এর অন্যতম স্কোরিং অংশ।

### ১. সরলরেখা (Straight Lines)
*   দুটি বিন্দুর দূরত্ব: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$
*   প্রবণতা (Slope): $m = \\frac{y_2 - y_1}{x_2 - x_1}$
*   সরলরেখার সমীকরণ: $y - y_1 = m(x - x_1)$
*   ছেদিতাংশ আকার: $\\frac{x}{a} + \\frac{y}{b} = 1$
*   দুটি রেখার মধ্যবর্তী কোণ: $\\tan \\theta = \\left| \\frac{m_1 - m_2}{1 + m_1 m_2} \\right|$

### ২. বৃত্ত (Circles)
*   বৃত্তের সাধারণ সমীকরণ: $x^2 + y^2 + 2gx + 2fy + c = 0$
*   কেন্দ্র: $(-g, -f)$, ব্যাসার্ধ: $r = \\sqrt{g^2 + f^2 - c}$
*   স্পর্শকের সমীকরণ: $xx_1 + yy_1 + g(x+x_1) + f(y+y_1) + c = 0$

### ৩. পরাবৃত্ত (Parabola)
*   আদর্শ সমীকরণ: $y^2 = 4ax$
*   নাভি (Focus): $(a, 0)$, নিয়ামক (Directrix): $x = -a$
*   নাভিলম্বের দৈর্ঘ্য: $4a$
`;

const algebraBengaliContent = `
## বীজগণিত (Algebra) - One Shot for WBJEE

### ১. দ্বিঘাত সমীকরণ (Quadratic Equations)
$ax^2 + bx + c = 0$ সমীকরণের মূলদ্বয় $\\alpha, \\beta$ হলে:
*   মূলদ্বয়ের যোগফল: $\\alpha + \\beta = -\\frac{b}{a}$
*   মূলদ্বয়ের গুণফল: $\\alpha\\beta = \\frac{c}{a}$
*   নিরূপক (Discriminant): $D = b^2 - 4ac$
    *   $D > 0$: মূলদ্বয় বাস্তব ও অসমান
    *   $D = 0$: মূলদ্বয় বাস্তব ও সমান
    *   $D < 0$: মূলদ্বয় জটিল ও অনুবন্ধী

### ২. প্রগতি (AP & GP)
*   AP $n$-তম পদ: $t_n = a + (n-1)d$
*   AP যোগফল: $S_n = \\frac{n}{2}[2a + (n-1)d]$
*   GP $n$-তম পদ: $t_n = ar^{n-1}$
*   GP যোগফল: $S_n = \\frac{a(r^n - 1)}{r - 1}$
`;

const vectors3DBengaliContent = `
## ভেক্টর ও 3D জ্যামিতি (Vectors & 3D Geometry) - WBJEE One Shot

### ১. ভেক্টর বীজগণিত
*   স্কেলার গুণফল (Dot Product): $\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos \\theta$
    *   দুটি ভেক্টর লম্ব হওয়ার শর্ত: $\\vec{a} \\cdot \\vec{b} = 0$
*   ভেক্টর গুণফল (Cross Product): $\\vec{a} \\times \\vec{b} = |\\vec{a}| |\\vec{b}| \\sin \\theta \\hat{n}$
    *   দুটি ভেক্টর সমান্তরাল হওয়ার শর্ত: $\\vec{a} \\times \\vec{b} = \\vec{0}$
*   স্কেলার গুণন প্রক্ষেপ (Projection): $\\vec{a}$ এর ওপর $\\vec{b}$ এর প্রক্ষেপ = $\\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}|}$

### ২. ত্রিমাত্রিক জ্যামিতি (3D Lines & Planes)
*   দিক কোসাইন (Direction Cosines): $l^2 + m^2 + n^2 = 1$
*   সরলরেখার প্রতিসম আকার: $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}$
*   সমতলের সমীকরণ: $a(x - x_1) + b(y - y_1) + c(z - z_1) = 0$
`;

// ── Class 10 Madhyamik Content ─────────────────────────────────────────────────

const madhyamikQuadraticGeometryContent = `
# 📘 মাধ্যমিক গণিত স্পেশাল নোটস: একচলবিশিষ্ট দ্বিঘাত সমীকরণ ও বৃত্তের উপপাদ্য
### WBBSE Class 10 Madhyamik Complete Capsule

মাধ্যমিক পরীক্ষায় সর্বোচ্চ নম্বর নিশ্চিত করতে রাজ স্যারের বিশেষ সংকলন।

---

## ১. একচলবিশিষ্ট দ্বিঘাত সমীকরণ (Quadratic Equations in One Variable)

*   **আদর্শ রূপ:** $ax^2 + bx + c = 0 \\quad (a \\neq 0)$
*   **শ্রীধর আচার্যের সূত্র:**
    $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
*   **বীজের প্রকৃতি ও নিরূপক ($D = b^2 - 4ac$):**
    1.  $b^2 - 4ac > 0$ হলে বীজদ্বয় বাস্তব ও অসমান।
    2.  $b^2 - 4ac = 0$ হলে বীজদ্বয় বাস্তব ও সমান ($x = -\\frac{b}{2a}$)।
    3.  $b^2 - 4ac < 0$ হলে কোনো বাস্তব বীজ থাকে না।
*   **বীজদ্বয়ের সম্পর্ক:** যদি বীজদ্বয় $\\alpha$ ও $\\beta$ হয়:
    *   $\\alpha + \\beta = -\\frac{b}{a}$
    *   $\\alpha \\cdot \\beta = \\frac{c}{a}$
    *   সমীকরণ গঠন: $x^2 - (\\alpha + \\beta)x + \\alpha\\beta = 0$

---

## ২. বৃত্ত সম্পর্কিত উপপাদ্য (Circle Theorems)

*   **উপপাদ্য ৩২:** ব্যাস নয় এরূপ কোনো জ্যা-এর ওপর বৃত্তের কেন্দ্র থেকে লম্ব অঙ্কন করলে, ওই লম্ব জ্যাটিকে সমদ্বিখণ্ডিত করে।
*   **উপপাদ্য ৩৪:** কোনো বৃত্তের একটি বৃত্তচাপের দ্বারা গঠিত সম্মুখ কেন্দ্রস্থ কোণ ওই চাপের দ্বারা গঠিত যেকোনো বৃত্তস্থ কোণের দ্বিগুণ।
    $$\\angle AOB = 2 \\angle ACB$$
*   **উপপাদ্য ৩৫:** একই বৃত্তাংশস্থ সকল বৃত্তস্থ কোণের মান সমান।
*   **উপপাদ্য ৩৭:** অর্ধবৃত্তস্থ কোণ সর্বদাই সমকোণ ($\\angle ACB = 90^\\circ$)।
*   **উপপাদ্য ৪৮ (পিথাগোরাসের উপপাদ্য):** যেকোনো সমকোণী ত্রিভুজের অতিভুজের ওপর অঙ্কিত বর্গক্ষেত্রের ক্ষেত্রফল অপর দুটি বাহুর ওপর অঙ্কিত বর্গক্ষেত্রের ক্ষেত্রফলের সমষ্টির সমান ($c^2 = a^2 + b^2$)।
`;

// ── B.Sc Honours Content ───────────────────────────────────────────────────────

const bscHonoursRealAnalysisContent = `
# 🎓 B.Sc Mathematics Honours: Real Analysis & Point Set Topology
### Foundations for Pure & Applied Mathematics

A rigorous development of real numbers, bounded sets, and continuous mappings.

---

## 1. Axioms of the Real Field $\\mathbb{R}$

*   **Completeness Axiom (Order-Completeness):** Every non-empty subset $S \\subset \\mathbb{R}$ that is bounded above has a least upper bound (supremum) in $\\mathbb{R}$.
    $$\\sup(S) \\in \\mathbb{R}$$
*   **Archimedean Property of $\\mathbb{R}$:**
    If $x, y \\in \\mathbb{R}$ with $x > 0$, then there exists an integer $n \\in \\mathbb{N}$ such that:
    $$nx > y$$
*   **Density of Rationals:** Between any two distinct real numbers $a < b$, there exists a rational number $r \\in \\mathbb{Q}$ and an irrational number $s \\in \\mathbb{R} \\setminus \\mathbb{Q}$.

---

## 2. Point Set Topology on $\\mathbb{R}$

*   **Limit Point (Accumulation Point):** $p \\in \\mathbb{R}$ is a limit point of $S$ if every neighborhood $(p - \\epsilon, p + \\epsilon)$ contains a point $q \\in S$ distinct from $p$.
*   **Bolzano-Weierstrass Theorem:** Every bounded infinite subset of $\\mathbb{R}$ has at least one accumulation point in $\\mathbb{R}$.
*   **Heine-Borel Theorem:** A subset $K \\subset \\mathbb{R}$ is compact if and only if it is closed and bounded.

---

## 3. Sequences and Series of Real Numbers

*   **Cauchy Criterion:** A real sequence $\\{a_n\\}$ converges in $\\mathbb{R}$ if and only if it is a Cauchy sequence:
    $$\\forall \\epsilon > 0, \\exists N \\in \\mathbb{N} \\text{ s.t. } |a_n - a_m| < \\epsilon \\quad \\forall n, m \\ge N$$
*   **Riemann Integration Condition:** A bounded function $f: [a, b] \\to \\mathbb{R}$ is Riemann integrable if and only if $\\forall \\epsilon > 0$, there exists a partition $P$ such that $U(P, f) - L(P, f) < \\epsilon$.
`;

// ── Complete Materials Array ───────────────────────────────────────────────────

const materials: Material[] = [
  // ── Class 12 (Third Semester) Special Materials
  {
    id: 'wb12-s3-vault',
    title: '📜 উচ্চ মাধ্যমিক ৩য় সেমিস্টার: সমগ্র ফর্মুলা ভল্ট ও রিভিশন শিট',
    description: 'WBCHSE Class 12 Sem 3: সম্বন্ধ, বিপরীত বৃত্তীয় অপেক্ষক, ম্যাট্রিক্স, নির্ণায়ক, অবকলন ও বেয়স উপপাদ্যের এক নজরে পূর্ণাঙ্গ ফর্মুলা শিট।',
    type: 'notes',
    category: 'WB Class 12 (Third Semester)',
    topic: 'Formula Sheet',
    isPremium: false,
    readTime: '10 min read',
    date: '2026-06-01',
    badge: 'Sem 3 High-Yield'
  },
  {
    id: 'wb12-s3-unit1',
    title: 'ইউনিট ১: সম্বন্ধ ও অপেক্ষক (Relations & Functions)',
    description: 'WB Board Class 12 Third Semester: সম্বন্ধ, চিত্রণ বা অপেক্ষক এবং বিপরীত বৃত্তীয় অপেক্ষকসমূহ (Inverse Trigonometric Functions) সম্পূর্ণ নোটস।',
    type: 'guide',
    category: 'WB Class 12 (Third Semester)',
    topic: 'Relations & Functions',
    isPremium: false,
    readTime: '15 min read',
    date: '2026-06-02',
    badge: 'Core Unit 1'
  },
  {
    id: 'wb12-s3-unit2',
    title: 'ইউনিট ২: বীজগণিত (Algebra - Matrices & Determinants)',
    description: 'WB Board Class 12 Third Semester: ম্যাট্রিক্সের প্রকারভেদ ও প্রক্রিয়াসমূহ, নির্ণায়ক, অ্যাডজয়েন্ট, বিপরীত ম্যাট্রিক্স ও সমীকরণ সমাধান।',
    type: 'guide',
    category: 'WB Class 12 (Third Semester)',
    topic: 'Algebra',
    isPremium: false,
    readTime: '18 min read',
    date: '2026-06-03',
    badge: 'Core Unit 2'
  },
  {
    id: 'wb12-s3-unit3',
    title: 'ইউনিট ৩: কলনবিদ্যা (Calculus - Continuity & Derivatives)',
    description: 'WB Board Class 12 Third Semester: সীমা রিভিশন, সন্ততা ও অবকলনযোগ্যতা, অবকলন এবং দ্বিতীয় ক্রমের অন্তরকলজ (Second Order Derivative)।',
    type: 'guide',
    category: 'WB Class 12 (Third Semester)',
    topic: 'Calculus',
    isPremium: false,
    readTime: '20 min read',
    date: '2026-06-04',
    badge: 'Core Unit 3'
  },
  {
    id: 'wb12-s3-unit4',
    title: 'ইউনিট ৪: সম্ভাবনা (Probability - Bayes\' Theorem)',
    description: 'WB Board Class 12 Third Semester: শর্তাধীন সম্ভাবনা, গুণন উপপাদ্য এবং বেয়স উপপাদ্য (Bayes\' Theorem) বিশদ বিশ্লেষণ ও সমাধান।',
    type: 'guide',
    category: 'WB Class 12 (Third Semester)',
    topic: 'Probability',
    isPremium: false,
    readTime: '16 min read',
    date: '2026-06-05',
    badge: 'Core Unit 4'
  },

  // ── WBJEE & Competitive Engineering Materials
  {
    id: 'wbjee-complex',
    title: 'জটিল সংখ্যা (Complex Numbers & Argand Plane) One Shot',
    description: 'Complete WBJEE revision material for Complex Numbers, Cube Roots of Unity, and Locus with visual function plots.',
    type: 'guide',
    category: 'WBJEE & Competitive',
    topic: 'Algebra',
    isPremium: false,
    readTime: '14 min read',
    date: '2026-06-06',
    badge: 'WBJEE Visual'
  },
  {
    id: 'wbjee-coord',
    title: 'স্থানাঙ্ক জ্যামিতি (Coordinate Geometry) One Shot',
    description: 'Complete WBJEE revision for Straight Lines, Circles, and Parabola with shortcut formulas and angle tests.',
    type: 'guide',
    category: 'WBJEE & Competitive',
    topic: 'Coordinate Geometry',
    isPremium: false,
    readTime: '18 min read',
    date: '2026-06-07'
  },
  {
    id: 'wbjee-algebra',
    title: 'বীজগণিত (Algebra - Quadratic Equations & Progressions)',
    description: 'Complete WBJEE revision for Quadratic Equations, AP & GP Progressions, and Logarithmic Inequalities.',
    type: 'guide',
    category: 'WBJEE & Competitive',
    topic: 'Algebra',
    isPremium: false,
    readTime: '15 min read',
    date: '2026-06-08'
  },
  {
    id: 'wbjee-vec3d',
    title: 'ভেক্টর ও 3D জ্যামিতি (Vectors & 3D Lines/Planes)',
    description: 'Complete WBJEE high-yield summary for Dot/Cross Products, Direction Cosines, and Distance of Lines.',
    type: 'guide',
    category: 'WBJEE & Competitive',
    topic: 'Vectors & 3D',
    isPremium: false,
    readTime: '12 min read',
    date: '2026-06-09'
  },

  // ── Class 10 (Madhyamik) Special Materials
  {
    id: 'madhyamik-capsule',
    title: '📘 মাধ্যমিক গণিত স্পেশাল ক্যাপসুল: দ্বিঘাত সমীকরণ ও উপপাদ্য',
    description: 'WBBSE Class 10 Madhyamik: একচলবিশিষ্ট দ্বিঘাত সমীকরণ, শ্রীধর আচার্যের সূত্র এবং জ্যামিতিক উপপাদ্যের স্পেশাল সংকলন।',
    type: 'notes',
    category: 'WB Class 10 (Madhyamik)',
    topic: 'Madhyamik Foundation',
    isPremium: false,
    readTime: '12 min read',
    date: '2026-06-10',
    badge: 'Madhyamik 2026'
  },

  // ── B.Sc Mathematics Honours Materials
  {
    id: 'bsc-real-analysis',
    title: '🎓 B.Sc Mathematics Honours: Real Analysis & Point Set Topology',
    description: 'Axioms of Real Field, Completeness, Archimedean Property, Bolzano-Weierstrass Theorem, and Cauchy Sequences.',
    type: 'article',
    category: 'B.Sc Mathematics Honours',
    topic: 'Real Analysis',
    isPremium: false,
    readTime: '22 min read',
    date: '2026-06-11',
    badge: 'UG Honours'
  },

  // ── General & Class 11 Foundation
  {
    id: 'gen-geometry-theorems',
    title: 'Geometry & Coordinate Theorems Summary',
    description: 'Quick reference sheet of all fundamental geometry theorems for competitive examinations.',
    type: 'notes',
    category: 'Class 11 Foundation',
    topic: 'Geometry',
    isPremium: false,
    readTime: '8 min read',
    date: '2026-06-12'
  }
];

// Attach content dynamically to materials
materials.forEach((m) => {
  if (m.id === 'wb12-s3-vault') m.content = wb12Sem3FormulaVaultContent;
  else if (m.id === 'wb12-s3-unit1') m.content = wb12Sem3RelationsContent;
  else if (m.id === 'wb12-s3-unit2') m.content = wb12Sem3AlgebraContent;
  else if (m.id === 'wb12-s3-unit3') m.content = wb12Sem3CalculusContent;
  else if (m.id === 'wb12-s3-unit4') m.content = wb12Sem3ProbabilityContent;
  else if (m.id === 'wbjee-complex') m.content = complexNumbersBengaliContent;
  else if (m.id === 'wbjee-coord') m.content = coordinateGeometryBengaliContent;
  else if (m.id === 'wbjee-algebra') m.content = algebraBengaliContent;
  else if (m.id === 'wbjee-vec3d') m.content = vectors3DBengaliContent;
  else if (m.id === 'madhyamik-capsule') m.content = madhyamikQuadraticGeometryContent;
  else if (m.id === 'bsc-real-analysis') m.content = bscHonoursRealAnalysisContent;
  else m.content = `# ${m.title}\n\n` + sampleContent;
});

// ── Helpers ─────────────────────────────────────────────────────────────────────

const getIcon = (type: MaterialType) => {
  switch (type) {
    case 'article':
      return <BookOpen size={20} />;
    case 'guide':
      return <FileText size={20} />;
    case 'notes':
      return <Award size={20} />;
  }
};

const getTypeColor = (type: MaterialType) => {
  switch (type) {
    case 'article':
      return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    case 'guide':
      return 'text-brand-gold bg-brand-gold/10 border-brand-gold/25';
    case 'notes':
      return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
  }
};

const handleDownloadPDF = (material: Material) => {
  exportStudyMaterialPDF(material);
};

// ── Sub-components ──────────────────────────────────────────────────────────────

/** Floating scroll-to-top button shown while reading */
const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-8 right-8 z-50 p-3 bg-brand-gold text-dark-950 rounded-full shadow-lg shadow-brand-gold/20 hover:scale-105 transition-transform cursor-pointer"
      aria-label="Scroll to top"
    >
      <ChevronUp size={22} />
    </motion.button>
  );
};

/** CSS-based watermark overlay for lecture notes */
const WatermarkOverlay: React.FC = () => (
  <div
    className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none"
    aria-hidden="true"
    style={{
      backgroundImage: `url("data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400'>
          <g transform='rotate(-30, 300, 200)'>
            <text x='50%' y='45%' dominant-baseline='middle' text-anchor='middle'
                  font-size='32' font-family='sans-serif' font-weight='900'
                  fill='#d4af37' opacity='0.04' letter-spacing='4'>
              RAJ SIR MATH ACADEMY
            </text>
            <text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle'
                  font-size='20' font-family='sans-serif' font-weight='bold'
                  fill='#ffffff' opacity='0.03' letter-spacing='5'>
              ${CONTACT_INFO.phone}
            </text>
          </g>
        </svg>`
      )}")`,
      backgroundRepeat: 'repeat',
      backgroundPosition: 'center center',
    }}
  />
);

/** Reading progress bar at the very top of the viewport */
const ReadingProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-gold via-yellow-400 to-amber-500 z-[100] origin-left print:hidden"
      style={{ scaleX }}
    />
  );
};

// ── Material Card ───────────────────────────────────────────────────────────────

interface MaterialCardProps {
  material: Material;
  onSelect: (m: Material) => void;
}

const MaterialCard: React.FC<MaterialCardProps> = ({ material, onSelect }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 15 }}
    transition={{ duration: 0.2 }}
    onClick={() => onSelect(material)}
    className="bg-dark-900 rounded-2xl p-6 border border-white/10 hover:border-brand-gold/45 transition-all duration-300 hover:shadow-xl hover:shadow-brand-gold/10 group flex flex-col h-full relative overflow-hidden cursor-pointer"
    role="button"
    tabIndex={0}
    aria-label={`Read ${material.title}`}
    onKeyDown={(e) => e.key === 'Enter' && onSelect(material)}
  >
    {/* Ambient Glow */}
    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-gold/10 transition-colors"></div>

    {material.isPremium && (
      <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-orange-500 text-dark-950 font-bold text-[10px] px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-md">
        <Lock size={10} />
        PREMIUM
      </div>
    )}

    {material.badge && !material.isPremium && (
      <div className="absolute top-4 right-4 bg-brand-gold/15 text-brand-gold font-serif-royal font-bold text-[10px] px-2.5 py-0.5 rounded-md border border-brand-gold/30">
        {material.badge}
      </div>
    )}

    <div className="flex items-start gap-3.5 mb-4 relative z-10">
      <div className={`p-2.5 rounded-xl border flex-shrink-0 ${getTypeColor(material.type)}`}>
        {getIcon(material.type)}
      </div>
      <div className="min-w-0 pr-12">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="text-[11px] font-bold text-brand-gold uppercase tracking-wider">
            {material.category}
          </span>
          <span className="text-slate-500 text-[10px]">•</span>
          <span className="text-[11px] font-medium text-slate-400">
            {material.topic}
          </span>
        </div>
        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-brand-gold transition-colors leading-snug">
          {material.title}
        </h3>
      </div>
    </div>

    <p className="text-slate-300 text-xs sm:text-sm mb-6 flex-grow leading-relaxed line-clamp-3 relative z-10">
      {material.description}
    </p>

    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/10 relative z-10">
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono text-slate-400 bg-dark-950 px-2.5 py-1 rounded-lg border border-white/5 flex items-center gap-1.5">
          <Clock size={12} className="text-brand-gold" /> {material.readTime}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDownloadPDF(material);
          }}
          className="p-1.5 text-slate-400 hover:text-brand-gold hover:bg-white/5 rounded-lg border border-white/5 hover:border-brand-gold/30 transition-all cursor-pointer"
          title="Download PDF Notes"
          aria-label="Download PDF"
        >
          <Download size={13} />
        </button>
      </div>

      <span className="flex items-center gap-1 text-xs font-bold text-brand-gold group-hover:text-brand-goldLight transition-colors">
        Read Full Notes
        <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
      </span>
    </div>
  </motion.div>
);

// ── Material Reader ─────────────────────────────────────────────────────────────

interface MaterialReaderProps {
  material: Material;
  onClose: () => void;
  readingTheme: ReadingTheme;
  onToggleTheme: () => void;
}

const MaterialReader: React.FC<MaterialReaderProps> = ({
  material,
  onClose,
  readingTheme,
  onToggleTheme,
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  // Keyboard shortcut: Escape to go back
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handlePrint = () => {
    const inIframe = window.self !== window.top;
    try {
      toast('Opening browser print view...', { icon: '🖨️' });
      window.print();
      
      // If user is inside an iframe preview where browser suppresses print dialog, also trigger PDF download
      if (inIframe) {
        setTimeout(() => {
          handleDownloadPDF(material);
        }, 700);
      }
    } catch (err) {
      console.warn('Print blocked by iframe policy:', err);
      toast('Direct printing blocked in browser preview frame. Downloading PDF notes...', { icon: '📄', duration: 4000 });
      handleDownloadPDF(material);
    }
  };

  const handleCopyNotes = () => {
    if (!material.content) return;
    navigator.clipboard.writeText(material.content);
    setCopied(true);
    toast.success('Notes copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Raj Sir, I was reviewing the study notes for "${material.title}" on the portal and had a doubt. Could you please guide me?`
  );

  return (
    <div
      data-reading-theme={readingTheme}
      className="min-h-screen bg-dark-950 pt-32 pb-24 px-4 sm:px-6 lg:px-8 print:min-h-0 print:bg-white print:pt-4 print:pb-4 print:px-0 transition-colors duration-200"
    >
      <ReadingProgressBar />
      <ScrollToTopButton />

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8 print:hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-slate-400 hover:text-brand-gold transition-colors group cursor-pointer text-sm font-medium"
            >
              <ArrowLeft
                size={18}
                className="group-hover:-translate-x-1 transition-transform text-brand-gold"
              />
              <span>Back to Study Materials</span>
            </button>

            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <ReadingThemeToggle theme={readingTheme} onToggle={onToggleTheme} />
              {/* Primary PDF Download Button */}
              <button
                onClick={() => handleDownloadPDF(material)}
                className="px-3.5 py-2 rounded-xl bg-brand-gold hover:bg-brand-goldLight text-dark-950 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-brand-gold/15"
                title="Download Clean Multi-Page PDF Notes"
              >
                <Download size={15} />
                <span>Download PDF</span>
              </button>

              {/* Print Button */}
              <button
                onClick={handlePrint}
                className="px-3.5 py-2 rounded-xl bg-dark-900 hover:bg-dark-850 text-slate-200 hover:text-white border border-white/10 hover:border-brand-gold/40 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                title="Print Notes via Browser Print Dialog"
              >
                <Printer size={15} className="text-brand-gold" />
                <span>Print Notes</span>
              </button>

              {/* Copy Notes */}
              <button
                onClick={handleCopyNotes}
                className="px-3 py-2 rounded-xl bg-dark-900 hover:bg-dark-850 text-slate-300 hover:text-white border border-white/10 hover:border-brand-gold/40 text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                title="Copy markdown notes to clipboard"
              >
                {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>

              {/* WhatsApp Doubt */}
              <a
                href={`https://wa.me/${CONTACT_INFO.phone.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#25D366] border border-[#25D366]/30 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer shadow-sm"
              >
                <MessageCircle size={15} />
                <span className="hidden sm:inline">Ask Doubt on WhatsApp</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="bg-dark-900 rounded-2xl p-6 sm:p-8 border border-brand-gold/25 relative overflow-hidden mb-8">
            <div className="flex items-center gap-2.5 mb-3 flex-wrap">
              <span className="text-xs font-bold text-dark-950 bg-brand-gold px-2.5 py-0.5 rounded-md">
                {material.category}
              </span>
              <span className="text-xs font-semibold text-slate-300 px-2.5 py-0.5 rounded-md bg-dark-800 border border-white/10">
                {material.topic}
              </span>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                <Clock size={13} className="text-brand-gold" />
                {material.readTime}
              </span>
              {material.badge && (
                <span className="text-xs text-brand-gold font-bold flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-brand-gold/10 border border-brand-gold/30">
                  <Sparkles size={12} /> {material.badge}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-serif-royal font-bold text-white mb-3 leading-snug">
              {material.title}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {material.description}
            </p>
          </div>
        </motion.div>

        {/* Content Body */}
        <motion.div
          ref={contentRef}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="bg-dark-900 rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden print:bg-white print:text-black print:p-0 print:border-none print:shadow-none"
        >
          <WatermarkOverlay />

          <div className="prose prose-invert max-w-none prose-headings:font-serif-royal prose-headings:text-white prose-headings:font-bold prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-a:text-brand-gold prose-blockquote:border-l-brand-gold prose-blockquote:bg-brand-gold/5 prose-blockquote:text-slate-200 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-li:marker:text-brand-gold relative z-10 print:prose-neutral">
            <ReactMarkdown
              remarkPlugins={[remarkGfm, remarkMath]}
              rehypePlugins={[rehypeKatex]}
              components={{
                code({ className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  const isBlock = typeof children === 'string' && children.includes('\n');

                  if (match?.[1] === 'mathplot') {
                    return <MathPlot config={String(children).replace(/\n$/, '')} />;
                  }

                  if (isBlock || match) {
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  }

                  return (
                    <code
                      className="bg-brand-gold/10 text-brand-gold px-1.5 py-0.5 rounded text-sm font-mono border border-brand-gold/20"
                      {...props}
                    >
                      {children}
                    </code>
                  );
                },
              }}
            >
              {material.content || ''}
            </ReactMarkdown>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10 print:hidden">
            <div className="text-xs text-slate-400 text-center sm:text-left flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-brand-gold" />
              <span>Prepared for Raj Sir Math Academy students • Updated for 2026 Curriculum</span>
            </div>
            
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => handleDownloadPDF(material)}
                className="px-3.5 py-1.5 bg-brand-gold hover:bg-brand-goldLight text-dark-950 font-bold rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
              >
                <Download size={13} />
                <span>Save PDF</span>
              </button>

              <button
                onClick={handlePrint}
                className="px-3.5 py-1.5 bg-dark-850 hover:bg-dark-800 text-slate-200 border border-white/10 hover:border-brand-gold/40 rounded-lg text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer size={13} className="text-brand-gold" />
                <span>Print</span>
              </button>

              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-xs text-brand-gold hover:text-brand-goldLight font-bold uppercase tracking-wider transition-colors flex items-center gap-1 cursor-pointer ml-1"
              >
                <ChevronUp size={16} />
                Back to Top
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// ── Folder Accordions ───────────────────────────────────────────────────────────

const TopicAccordion = ({
  topic,
  materials,
  onSelect,
}: {
  topic: string;
  materials: Material[];
  onSelect: (m: Material) => void;
}) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="mb-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 w-full p-3.5 bg-dark-950/80 rounded-xl border border-white/5 hover:border-brand-gold/30 transition-all cursor-pointer text-left"
      >
        {isOpen ? (
          <FolderOpen size={18} className="text-brand-gold" />
        ) : (
          <Folder size={18} className="text-brand-gold" />
        )}
        <span className="text-sm font-bold text-slate-200">{topic}</span>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-dark-900 text-slate-400 font-mono ml-1">
          {materials.length} {materials.length === 1 ? 'file' : 'files'}
        </span>
        <ChevronDown
          size={16}
          className={`ml-auto text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pl-4 sm:pl-6 pr-2 py-3 space-y-2.5 border-l-2 border-brand-gold/20 ml-4 mt-2">
              {materials.map((mat) => (
                <div
                  key={mat.id}
                  className="flex items-center justify-between p-3.5 bg-dark-900 rounded-xl border border-white/5 hover:border-brand-gold/30 transition-all group gap-3"
                >
                  <div
                    className="flex items-start gap-3 cursor-pointer flex-1 min-w-0"
                    onClick={() => onSelect(mat)}
                  >
                    <FileText
                      size={18}
                      className="text-brand-gold flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-200 group-hover:text-brand-gold transition-colors truncate">
                        {mat.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        {mat.badge && (
                          <span className="text-[10px] font-bold text-brand-gold bg-brand-gold/10 border border-brand-gold/25 px-1.5 py-0.2 rounded">
                            {mat.badge}
                          </span>
                        )}
                        <span className="text-[11px] text-slate-400 font-mono">
                          {mat.readTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => onSelect(mat)}
                      className="px-3 py-1.5 text-xs font-bold bg-brand-gold text-dark-950 hover:bg-brand-goldLight rounded-lg transition-colors cursor-pointer"
                    >
                      Read
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDownloadPDF(mat);
                      }}
                      className="p-1.5 text-slate-400 hover:text-brand-gold hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                      title="Download PDF"
                    >
                      <Download size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FolderAccordion = ({
  category,
  topics,
  onSelect,
}: {
  category: string;
  topics: Record<string, Material[]>;
  onSelect: (m: Material) => void;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const totalInCategory = Object.values(topics).reduce((acc, curr) => acc + curr.length, 0);

  return (
    <div className="mb-5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3.5 w-full p-4.5 bg-dark-900 rounded-2xl border border-white/10 hover:border-brand-gold/40 transition-all cursor-pointer"
      >
        {isOpen ? (
          <FolderOpen className="text-brand-gold" size={22} />
        ) : (
          <Folder className="text-brand-gold" size={22} />
        )}
        <div className="text-left">
          <span className="text-base sm:text-lg font-serif-royal font-bold text-white block">
            {category}
          </span>
          <span className="text-xs text-slate-400 font-medium">
            {totalInCategory} study items available
          </span>
        </div>
        <ChevronDown
          className={`ml-auto text-brand-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          size={18}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pl-3 sm:pl-6 pr-1 py-4 space-y-3 border-l-2 border-brand-gold/25 ml-6 mt-2">
              {Object.entries(topics).map(([topic, mats]) => (
                <TopicAccordion
                  key={topic}
                  topic={topic}
                  materials={mats}
                  onSelect={onSelect}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Main Component ──────────────────────────────────────────────────────────────

export const StudyMaterials: React.FC = () => {
  const navigate = useNavigate();
  const [readingTheme, toggleReadingTheme] = useReadingTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'folder' | 'grid'>('folder');
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Available categories
  const categories = [
    { id: 'all', label: 'All Categories (সকল বিভাগ)' },
    { id: 'WB Class 12 (Third Semester)', label: 'WB Class 12 (Third Semester)' },
    { id: 'WBJEE & Competitive', label: 'WBJEE & Engineering' },
    { id: 'WB Class 10 (Madhyamik)', label: 'Class 10 Madhyamik' },
    { id: 'B.Sc Mathematics Honours', label: 'B.Sc Math Honours' },
    { id: 'Class 11 Foundation', label: 'Class 11 Foundation' },
  ];

  // Available topics for pills
  const allTopics = useMemo(() => {
    return [...new Set(materials.map((m) => m.topic))];
  }, []);

  // Keyboard shortcut: "/" to focus search
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !selectedMaterial) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedMaterial]);

  const filteredMaterials = useMemo(() => {
    return materials.filter((material) => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        material.title.toLowerCase().includes(query) ||
        material.topic.toLowerCase().includes(query) ||
        material.category.toLowerCase().includes(query) ||
        material.description.toLowerCase().includes(query);
      const matchesCategory =
        activeCategory === 'all' || material.category === activeCategory;
      const matchesFilter =
        activeFilter === 'all' || material.type === activeFilter;
      const matchesTopic = !activeTopic || material.topic === activeTopic;

      return matchesSearch && matchesCategory && matchesFilter && matchesTopic;
    });
  }, [searchQuery, activeCategory, activeFilter, activeTopic]);

  const groupedMaterials = useMemo(() => {
    const groups: Record<string, Record<string, Material[]>> = {};
    filteredMaterials.forEach((mat) => {
      if (!groups[mat.category]) groups[mat.category] = {};
      if (!groups[mat.category][mat.topic]) groups[mat.category][mat.topic] = [];
      groups[mat.category][mat.topic].push(mat);
    });
    return groups;
  }, [filteredMaterials]);

  const handleSelectMaterial = useCallback((material: Material) => {
    setSelectedMaterial(material);
  }, []);

  const handleCloseMaterial = useCallback(() => {
    setSelectedMaterial(null);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  }, []);

  // ── Reader View ───────────────────────────────────────────────────────────────

  if (selectedMaterial) {
    return (
      <MaterialReader
        material={selectedMaterial}
        onClose={handleCloseMaterial}
        readingTheme={readingTheme}
        onToggleTheme={toggleReadingTheme}
      />
    );
  }

  // ── List View ─────────────────────────────────────────────────────────────────

  const totalCount = materials.length;
  const filteredCount = filteredMaterials.length;

  return (
    <div
      data-reading-theme={readingTheme}
      className="min-h-screen bg-dark-950 pt-32 pb-24 px-4 sm:px-6 lg:px-8 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center justify-between gap-4 mb-6">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-slate-400 hover:text-brand-gold transition-colors group cursor-pointer text-sm font-medium"
            >
              <ArrowLeft
                size={18}
                className="group-hover:-translate-x-1 transition-transform text-brand-gold"
              />
              <span>Back to Home</span>
            </button>
            <ReadingThemeToggle theme={readingTheme} onToggle={toggleReadingTheme} />
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full academic-badge mb-3">
                <Sparkles size={13} className="text-brand-gold" />
                <span className="text-[11px] font-serif-royal font-bold uppercase tracking-wider text-brand-goldLight">
                  Raj Sir Math Academy • Repository of Wisdom
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-serif-royal font-bold text-white mb-3">
                Study Materials &{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold via-yellow-400 to-amber-500">
                  Lecture Vault
                </span>
              </h1>
              <p className="text-slate-300 max-w-2xl text-base sm:text-lg leading-relaxed font-light">
                Comprehensive chapter-by-chapter notes, LaTeX formula cheat sheets, and visual guides tailored for WB Board Class 12 (Semester 3), WBJEE, Madhyamik, and B.Sc Honours.
              </p>
            </div>

            {/* Folder vs Grid Toggle */}
            <div className="flex items-center gap-2 bg-dark-900 p-1.5 rounded-xl border border-white/10 self-start md:self-auto">
              <button
                onClick={() => setViewMode('folder')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'folder'
                    ? 'bg-brand-gold text-dark-950 shadow-md shadow-brand-gold/20'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Folder Tree View"
              >
                <ListTree size={16} />
                <span>Tree View</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-brand-gold text-dark-950 shadow-md shadow-brand-gold/20'
                    : 'text-slate-400 hover:text-white'
                }`}
                title="Grid Cards View"
              >
                <LayoutGrid size={16} />
                <span>Card View</span>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-serif-royal font-bold whitespace-nowrap transition-all border cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-brand-gold text-dark-950 border-brand-gold shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                    : 'bg-dark-900 text-slate-300 border-white/10 hover:border-brand-gold/40 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Search & Topic Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4 mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                ref={searchInputRef}
                type="text"
                placeholder='Search topics, formulas, chapters... (Press "/")'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-dark-900 border border-white/10 rounded-xl py-3 pl-11 pr-10 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-brand-gold/50 focus:border-brand-gold outline-none transition-all text-sm"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors p-1 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Type Filters */}
            <div className="flex gap-2 overflow-x-auto pb-1 w-full md:w-auto no-scrollbar">
              {(['all', 'guide', 'notes', 'article'] as FilterType[]).map(
                (filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-2 rounded-xl font-serif-royal font-bold capitalize whitespace-nowrap transition-all text-xs border cursor-pointer ${
                      activeFilter === filter
                        ? 'bg-brand-gold/15 text-brand-gold border-brand-gold/50'
                        : 'bg-dark-900 text-slate-400 hover:text-white border-white/10 hover:bg-white/5'
                    }`}
                  >
                    {filter === 'all' ? 'All Formats' : filter}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Topic Chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              onClick={() => setActiveTopic(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border cursor-pointer ${
                activeTopic === null
                  ? 'bg-brand-gold/20 text-brand-goldLight border-brand-gold/40'
                  : 'bg-dark-900 text-slate-400 border-white/5 hover:text-white hover:border-white/20'
              }`}
            >
              All Topics
            </button>
            {allTopics.map((topic) => (
              <button
                key={topic}
                onClick={() =>
                  setActiveTopic(activeTopic === topic ? null : topic)
                }
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border cursor-pointer ${
                  activeTopic === topic
                    ? 'bg-brand-gold/20 text-brand-goldLight border-brand-gold/40'
                    : 'bg-dark-900 text-slate-400 border-white/5 hover:text-white hover:border-white/20'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          {/* Result Count Info */}
          {(searchQuery || activeCategory !== 'all' || activeFilter !== 'all' || activeTopic) && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-slate-400 font-light"
            >
              Showing {filteredCount} of {totalCount} study resources
              {searchQuery && (
                <>
                  {' '}
                  matching &ldquo;
                  <span className="text-brand-gold font-semibold">{searchQuery}</span>&rdquo;
                </>
              )}
            </motion.p>
          )}
        </motion.div>

        {/* Materials Presentation */}
        {viewMode === 'folder' ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-4xl mx-auto"
          >
            {Object.keys(groupedMaterials).length > 0 ? (
              Object.entries(groupedMaterials).map(([category, topics]) => (
                <FolderAccordion
                  key={category}
                  category={category}
                  topics={topics}
                  onSelect={handleSelectMaterial}
                />
              ))
            ) : null}
          </motion.div>
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.05 },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredMaterials.map((material) => (
                <MaterialCard
                  key={material.id}
                  material={material}
                  onSelect={handleSelectMaterial}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Empty Search State */}
        {filteredCount === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-dark-900 rounded-3xl border border-white/10 mt-6"
          >
            <div className="w-16 h-16 bg-dark-800 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/5">
              <BookOpen size={30} className="text-slate-500" />
            </div>
            <h3 className="text-lg font-serif-royal font-bold text-white mb-2">
              No matching study materials found
            </h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto text-xs sm:text-sm">
              Try modifying your search keywords or switching to &ldquo;All Categories&rdquo; to browse our entire lecture repository.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setActiveFilter('all');
                setActiveTopic(null);
              }}
              className="px-6 py-2.5 bg-brand-gold text-dark-950 hover:bg-brand-goldLight rounded-xl font-serif-royal font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Clear All Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
