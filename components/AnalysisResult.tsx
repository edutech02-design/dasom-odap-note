'use client';

import { AnalysisResult, GeneratedProblem, FillInTheBlank } from '@/types';
import { useState } from 'react';

interface Props {
  result: AnalysisResult;
}

export default function AnalysisResultView({ result }: Props) {
  const [showAnswers, setShowAnswers] = useState<Set<number>>(new Set());

  const toggleAnswer = (i: number) => {
    setShowAnswers((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <Section title="🍓 주제 분석" borderColor="#ff6b8a">
        <p className="font-black text-base mb-1" style={{ color: '#c41e5c' }}>{result.topic}</p>
        <p className="leading-relaxed text-sm whitespace-pre-line" style={{ color: '#7a3055' }}>{result.conceptAnalysis}</p>
      </Section>

      <Section title="⭐ 핵심 개념 정리" borderColor="#b478ff">
        <ul className="space-y-2">
          {result.keyConcepts.map((c, i) => (
            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#7a3055' }}>
              <span className="mt-0.5 w-5 h-5 rounded-full text-xs flex items-center justify-center flex-shrink-0 font-black"
                style={{ background: 'rgba(255,107,138,0.15)', color: '#ff6b8a' }}>
                {i + 1}
              </span>
              <span className="leading-relaxed">{c}</span>
            </li>
          ))}
        </ul>
      </Section>

      {result.fillInTheBlanks.length > 0 && (
        <Section title={`🌸 빈칸 뚫기 연습 (${result.fillInTheBlanks.length}문제)`} borderColor="#ff85a1">
          <div className="space-y-3">
            {result.fillInTheBlanks.map((item, i) => (
              <FillBlankItem key={i} item={item} index={i} />
            ))}
          </div>
        </Section>
      )}

      <Section title="✨ 유사 문제" borderColor="#ffa050">
        <div className="space-y-4">
          {result.generatedProblems.map((p, i) => (
            <ProblemItem
              key={i}
              problem={p}
              index={i}
              showAnswer={showAnswers.has(i)}
              onToggle={() => toggleAnswer(i)}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({
  title, borderColor, children,
}: {
  title: string; borderColor: string; children: React.ReactNode;
}) {
  return (
    <div className="card p-5 border-l-4" style={{ borderLeftColor: borderColor }}>
      <h3 className="font-black text-sm mb-3" style={{ color: '#c41e5c' }}>{title}</h3>
      {children}
    </div>
  );
}

function ProblemItem({
  problem, index, showAnswer, onToggle,
}: {
  problem: GeneratedProblem;
  index: number;
  showAnswer: boolean;
  onToggle: () => void;
}) {
  void index;
  return (
    <div className="rounded-2xl p-4 border-2" style={{ background: 'rgba(255,240,245,0.7)', borderColor: 'rgba(255,107,138,0.2)' }}>
      <p className="font-bold text-sm mb-2" style={{ color: '#5c2d44' }}>
        <span className="font-black mr-1" style={{ color: '#ff6b8a' }}>Q{problem.number}.</span>
        {problem.question}
      </p>
      {problem.options && problem.options.length > 0 && (
        <ol className="ml-4 mb-3 space-y-1">
          {problem.options.map((opt, j) => (
            <li key={j} className="text-sm" style={{ color: '#7a3055' }}>
              {j + 1}. {opt}
            </li>
          ))}
        </ol>
      )}
      <button
        onClick={onToggle}
        className="text-xs font-black transition-colors"
        style={{ color: '#ff6b8a' }}
      >
        {showAnswer ? '▲ 정답 숨기기' : '▼ 정답 보기'}
      </button>
      {showAnswer && (
        <div className="mt-2 p-3 rounded-2xl border-2" style={{ background: 'rgba(255,107,138,0.08)', borderColor: 'rgba(255,107,138,0.3)' }}>
          <p className="text-sm font-black" style={{ color: '#c41e5c' }}>정답: {problem.answer}</p>
          <p className="text-sm mt-1 leading-relaxed" style={{ color: '#7a3055' }}>{problem.explanation}</p>
        </div>
      )}
    </div>
  );
}

function FillBlankItem({ item, index }: { item: FillInTheBlank; index: number }) {
  const [revealed, setRevealed] = useState(false);
  const parts = item.sentence.split('___');

  return (
    <div className="rounded-2xl p-3 border-2" style={{ background: 'rgba(255,240,245,0.7)', borderColor: 'rgba(255,107,138,0.2)' }}>
      <p className="text-xs font-black mb-1" style={{ color: '#ff6b8a' }}>문제 {index + 1}</p>
      <p className="text-sm leading-relaxed mb-2" style={{ color: '#5c2d44' }}>
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < parts.length - 1 && (
              <span
                onClick={() => setRevealed(!revealed)}
                className="inline-block mx-1 px-2 py-0.5 rounded-xl cursor-pointer font-black text-sm transition-all border-2"
                style={revealed
                  ? { background: 'rgba(255,107,138,0.15)', color: '#c41e5c', borderColor: 'rgba(255,107,138,0.4)' }
                  : { background: 'rgba(255,107,138,0.1)', color: 'rgba(255,107,138,0.1)', borderColor: 'rgba(255,107,138,0.25)' }
                }
              >
                {item.blanks[i] ?? '?'}
              </span>
            )}
          </span>
        ))}
      </p>
      <button
        onClick={() => setRevealed(!revealed)}
        className="text-xs font-black transition-colors"
        style={{ color: '#ff6b8a' }}
      >
        {revealed ? '▲ 답 숨기기' : '▼ 정답 보기'}
      </button>
    </div>
  );
}
