'use client';

const COUNTS = [1, 3, 5, 7, 10];

interface Props {
  count: number;
  onChange: (count: number) => void;
}

export default function ProblemCountSelector({ count, onChange }: Props) {
  return (
    <div>
      <h2 className="text-lg font-bold text-[#0288d1] mb-3 flex items-center gap-2">
        🔢 유사 문제 생성 개수
      </h2>
      <div className="flex gap-3 flex-wrap">
        {COUNTS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`count-btn ${count === n ? 'active' : ''}`}
          >
            {n}개
          </button>
        ))}
      </div>
    </div>
  );
}
