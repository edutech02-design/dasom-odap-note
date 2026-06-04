'use client';

interface Props {
  count: number;
  onChange: (count: number) => void;
}

const OPTIONS = [1, 3, 5, 10];

export default function ProblemCountSelector({ count, onChange }: Props) {
  return (
    <div>
      <h2 className="text-sm font-black mb-3" style={{ color: '#c41e5c' }}>⭐ 생성할 문제 개수</h2>
      <div className="flex gap-4 justify-center items-center flex-wrap">
        <span className="text-sm font-bold px-3 py-1.5 rounded-full" style={{ background: 'rgba(255,107,138,0.1)', color: '#c41e5c', border: '2px solid rgba(255,107,138,0.3)' }}>
          문제 개수 :
        </span>
        {OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className="w-12 h-12 rounded-full font-black text-base transition-all border-2 flex items-center justify-center"
            style={count === n
              ? { background: 'linear-gradient(135deg, #ff85a1, #ff6b8a)', color: 'white', borderColor: '#ff6b8a', boxShadow: '0 4px 14px rgba(255,107,138,0.45)' }
              : { background: 'rgba(255,240,245,0.9)', color: '#c06080', borderColor: 'rgba(255,107,138,0.3)' }
            }
          >
            {n}
          </button>
        ))}
      </div>
      <p className="text-xs mt-2 text-center" style={{ color: 'rgba(92,45,68,0.5)' }}>선택한 개수만큼 유사 문제를 생성합니다 🍓</p>
    </div>
  );
}
