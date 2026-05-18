'use client';

const SUBJECTS = [
  { id: 'korean', label: '국어', emoji: '📖' },
  { id: 'english', label: '영어', emoji: '🔤' },
  { id: 'math', label: '수학', emoji: '📐' },
  { id: 'science', label: '과학', emoji: '🔬' },
  { id: 'history', label: '역사', emoji: '🏛️' },
];

interface Props {
  selected: string;
  onChange: (subject: string) => void;
}

export default function SubjectSelector({ selected, onChange }: Props) {
  return (
    <div>
      <h2 className="text-lg font-bold text-[#0288d1] mb-3 flex items-center gap-2">
        🎓 과목 선택
      </h2>
      <div className="flex flex-wrap gap-3">
        {SUBJECTS.map((s) => (
          <button
            key={s.id}
            onClick={() => onChange(s.id)}
            className={`subject-btn px-5 py-2.5 text-sm flex items-center gap-2 ${
              selected === s.id ? 'active' : ''
            }`}
          >
            <span>{s.emoji}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
