'use client';

import { useState, useEffect } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import AnalysisResultView from '@/components/AnalysisResult';
import {
  SvgChiikawa,
  SvgHachiware,
  SvgUsagi,
  SvgChiikawaWithStrawberry,
  SvgChiikawaStudying,
  SvgSilverStar,
  SvgPastelStrawberry,
} from '@/components/ChiikawaDecos';
import { Subject, AnalysisResult } from '@/types';

/* ─── 떠다니는 요소 타입 ─── */
type FloatItem = { id: number; type: 'berry' | 'star'; left: number; delay: number; duration: number; scale: number };

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [count, setCount] = useState<number>(3);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [floats, setFloats] = useState<FloatItem[]>([]);

  useEffect(() => {
    const items: FloatItem[] = [
      /* 딸기 10개 — 넉넉하게 크게 */
      ...Array.from({ length: 10 }, (_, i) => ({
        id: i,
        type: 'berry' as const,
        left: 4 + (i * 9.5) % 92,
        delay: i * 1.1,
        duration: 10 + (i * 3.7) % 8,
        scale: 1.2 + (i * 0.23) % 0.9,   // 1.2 ~ 2.1
      })),
      /* 실버 별 8개 */
      ...Array.from({ length: 8 }, (_, i) => ({
        id: 100 + i,
        type: 'star' as const,
        left: 2 + (i * 12.5) % 94,
        delay: 0.5 + i * 1.4,
        duration: 9 + (i * 2.3) % 7,
        scale: 0.8 + (i * 0.28) % 0.9,   // 0.8 ~ 1.7
      })),
    ];
    setFloats(items);
  }, []);

  const handleImageSelect = (_file: File, dataUrl: string) => {
    setPreview(dataUrl);
    setResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!subject) { setError('과목을 먼저 선택해주세요!'); return; }
    if (!preview) { setError('문제 사진을 업로드해주세요!'); return; }
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: preview, subject, count }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? '분석에 실패했습니다.');
      }
      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4" style={{ position: 'relative', overflow: 'hidden' }}>

      {/* ══ 배경 레이어 ══ */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>

        {/* 고정 파스텔 딸기 — 배경 곳곳에 크게 */}
        {([
          { top: '3%',  left: '0%',   r: -15, sz: 130, op: 0.28 },
          { top: '18%', right: '0%',  r:  12, sz: 115, op: 0.24 },
          { top: '42%', left: '-2%',  r:  -8, sz: 120, op: 0.22 },
          { top: '60%', right: '-1%', r:  18, sz: 110, op: 0.25 },
          { top: '78%', left: '1%',   r: -10, sz: 105, op: 0.20 },
          { top: '85%', right: '0%',  r:   8, sz: 120, op: 0.22 },
        ] as { top?:string; left?:string; right?:string; r:number; sz:number; op:number }[]).map((s, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: s.top, left: s.left, right: s.right,
            transform: `rotate(${s.r}deg)`,
            opacity: s.op,
          }} className="chiikawa-float">
            <SvgPastelStrawberry size={s.sz} />
          </div>
        ))}

        {/* 고정 배경 실버 별 핀 */}
        {([
          { top: '8%',  left: '6%',   r: 20,  sz: 70, op: 0.55 },
          { top: '5%',  right: '8%',  r: -15, sz: 58, op: 0.50 },
          { top: '30%', left: '5%',   r: 10,  sz: 64, op: 0.48 },
          { top: '35%', right: '5%',  r: -25, sz: 72, op: 0.52 },
          { top: '55%', left: '7%',   r: 30,  sz: 60, op: 0.45 },
          { top: '65%', right: '6%',  r: -10, sz: 68, op: 0.50 },
          { top: '80%', left: '4%',   r: -20, sz: 62, op: 0.44 },
          { top: '88%', right: '7%',  r: 15,  sz: 74, op: 0.48 },
        ] as { top?:string; left?:string; right?:string; r:number; sz:number; op:number }[]).map((s, i) => (
          <div key={i} style={{
            position: 'absolute',
            top: s.top, left: s.left, right: s.right,
            transform: `rotate(${s.r}deg)`,
            opacity: s.op,
          }} className="chiikawa-sway">
            <SvgSilverStar size={s.sz} />
          </div>
        ))}

        {/* 고정 치이카와 — 양쪽 사이드에 크게 */}
        <div style={{ position:'absolute', left:'0%', top:'8%', opacity:0.55 }} className="chiikawa-sway2">
          <SvgChiikawa size={155} />
        </div>
        <div style={{ position:'absolute', right:'0%', top:'5%', opacity:0.50 }} className="chiikawa-sway">
          <SvgHachiware size={145} />
        </div>
        <div style={{ position:'absolute', left:'-1%', top:'40%', opacity:0.48 }} className="chiikawa-float">
          <SvgChiikawaWithStrawberry size={150} />
        </div>
        <div style={{ position:'absolute', right:'0%', top:'38%', opacity:0.46 }} className="chiikawa-sway2">
          <SvgUsagi size={148} />
        </div>
        <div style={{ position:'absolute', left:'0%', top:'72%', opacity:0.44 }} className="chiikawa-sway">
          <SvgChiikawaStudying size={145} />
        </div>
        <div style={{ position:'absolute', right:'0%', top:'70%', opacity:0.42 }} className="chiikawa-float">
          <SvgChiikawa size={140} />
        </div>

        {/* 떠올라가는 파스텔 딸기 + 실버 별 */}
        {floats.map((f) => (
          <div
            key={f.id}
            className={f.type === 'berry' ? 'berry-float' : 'star-float'}
            style={{
              left: `${f.left}%`,
              animationDelay: `${f.delay}s`,
              animationDuration: `${f.duration}s`,
              transform: `scale(${f.scale})`,
            }}
          >
            {f.type === 'berry'
              ? <SvgPastelStrawberry size={56} />
              : <SvgSilverStar size={44} />
            }
          </div>
        ))}
      </div>

      {/* ══ 메인 콘텐츠 ══ */}
      <div className="max-w-2xl mx-auto" style={{ position: 'relative', zIndex: 1 }}>

        {/* 헤더 */}
        <header className="mb-6">
          <div className="card px-6 py-6 text-center">
            {/* 헤더 치이카와 3종 — 더 크게 */}
            <div className="flex justify-center items-end gap-5 mb-3">
              <div className="chiikawa-sway2">
                <SvgHachiware size={80} />
              </div>
              <div className="chiikawa-deco">
                <SvgChiikawaWithStrawberry size={96} />
              </div>
              <div className="chiikawa-sway">
                <SvgUsagi size={80} />
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 mb-1">
              <SvgPastelStrawberry size={28} />
              <h1 className="text-2xl font-black" style={{ color: '#c41e5c', textShadow: '0 1px 0 rgba(255,255,255,0.8)' }}>
                다솜이의 오답노트
              </h1>
              <SvgPastelStrawberry size={28} />
            </div>
            <p className="text-sm mt-1 font-semibold" style={{ color: '#c06080' }}>
              문제 사진을 올리면 AI가 유사 문제를 만들어줘요 ✨
            </p>
          </div>
        </header>

        {/* 입력 카드 */}
        <div className="card p-6 space-y-6">
          <SubjectSelector
            selected={subject}
            onSelect={(s) => { setSubject(s); setResult(null); setError(null); }}
          />
          <hr style={{ borderColor: 'rgba(255,107,138,0.2)' }} />
          <ImageUploader onImageSelect={handleImageSelect} preview={preview} />
          <hr style={{ borderColor: 'rgba(255,107,138,0.2)' }} />
          <ProblemCountSelector count={count} onChange={setCount} />

          {error && (
            <div className="rounded-2xl p-3 text-sm font-semibold" style={{ background: 'rgba(255,107,138,0.1)', border: '2px solid rgba(255,107,138,0.35)', color: '#c41e5c' }}>
              🍓 {error}
            </div>
          )}

          <button
            className="btn-primary w-full py-4 text-base"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="spinner" />
                AI가 분석 중이에요...
              </span>
            ) : (
              '🍓 문제 생성하기'
            )}
          </button>
        </div>

        {/* 카드 아래 캐릭터 장식 — 더 크게 */}
        <div className="flex justify-around items-end mt-5 px-2">
          <div className="chiikawa-sway2" style={{ opacity: 0.75 }}>
            <SvgChiikawa size={72} />
          </div>
          <div className="chiikawa-float" style={{ opacity: 0.72, animationDelay: '0.8s' }}>
            <SvgChiikawaStudying size={80} />
          </div>
          <div className="chiikawa-sway" style={{ opacity: 0.72 }}>
            <SvgHachiware size={72} />
          </div>
        </div>

        {/* 결과 */}
        {result && (
          <div className="mt-4 animate-fade-in">
            <div className="flex items-center gap-2 mb-4 px-1">
              <h2 className="text-base font-black" style={{ color: '#c41e5c' }}>✨ 분석 결과</h2>
              <span className="ml-auto text-sm font-bold px-3 py-1 rounded-full" style={{ background: 'rgba(255,107,138,0.12)', color: '#c41e5c', border: '2px solid rgba(255,107,138,0.3)' }}>
                {result.subject}
              </span>
            </div>
            <AnalysisResultView result={result} />
          </div>
        )}

        <footer className="text-center mt-10 pb-4 text-xs" style={{ color: 'rgba(92,45,68,0.4)' }}>
          Powered by GPT-4o Vision · 다솜이의 오답노트 🍓
        </footer>
      </div>
    </div>
  );
}
