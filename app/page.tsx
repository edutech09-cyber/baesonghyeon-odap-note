'use client';

import { useState } from 'react';
import SubjectSelector from './components/SubjectSelector';
import ImageUpload from './components/ImageUpload';
import ProblemCountSelector from './components/ProblemCountSelector';
import ResultsPanel from './components/ResultsPanel';

interface AnalysisResult {
  topicAnalysis: string;
  conceptSummary: string;
  fillInTheBlank: string[];
  similarProblems: string[];
}

export default function Home() {
  const [subject, setSubject] = useState('korean');
  const [image, setImage] = useState<File | null>(null);
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!image) {
      setError('문제 사진을 업로드해주세요! 📸');
      return;
    }
    setError('');
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', image);
      formData.append('subject', subject);
      formData.append('count', String(count));

      const res = await fetch('/api/analyze', { method: 'POST', body: formData });
      if (!res.ok) throw new Error('서버 오류');
      const data = await res.json();
      setResult(data);
    } catch {
      setError('문제 생성에 실패했습니다. 다시 시도해주세요. 😢');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 relative overflow-hidden">
      {/* 배경 구름 장식 */}
      <div className="fixed top-10 left-5 text-8xl opacity-10 pointer-events-none select-none">☁️</div>
      <div className="fixed top-40 right-8 text-6xl opacity-10 pointer-events-none select-none">⛅</div>
      <div className="fixed bottom-20 left-10 text-7xl opacity-10 pointer-events-none select-none">🌤️</div>
      <div className="fixed bottom-10 right-5 text-5xl opacity-10 pointer-events-none select-none">☁️</div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">☁️ 🌈 ☁️</div>
          <h1 className="text-3xl font-extrabold text-[#0288d1] mb-1 drop-shadow-sm">
            배송현의 오답노트
          </h1>
          <p className="text-[#4fc3f7] font-medium text-sm">
            문제 사진을 올리면 AI가 유사 문제를 만들어줘요! ✨
          </p>
        </div>

        {/* 메인 카드 */}
        <div className="cloud-card p-6 space-y-6">
          {/* 과목 선택 */}
          <SubjectSelector selected={subject} onChange={setSubject} />

          <hr className="border-[#b3e5fc]" />

          {/* 이미지 업로드 */}
          <ImageUpload image={image} onImageChange={setImage} />

          <hr className="border-[#b3e5fc]" />

          {/* 문제 개수 선택 */}
          <ProblemCountSelector count={count} onChange={setCount} />

          {/* 오류 메시지 */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm text-center">
              {error}
            </div>
          )}

          {/* 생성 버튼 */}
          <button
            onClick={handleGenerate}
            disabled={loading || !image}
            className="btn-sky w-full py-4 text-lg flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <span className="loading-spin text-xl">⚙️</span>
                AI가 문제를 만들고 있어요...
              </>
            ) : (
              <>
                <span>✨</span>
                문제 생성하기
                <span>✨</span>
              </>
            )}
          </button>
        </div>

        {/* 결과 패널 */}
        {result && <ResultsPanel result={result} />}

        {/* 푸터 */}
        <div className="text-center mt-8 text-[#87ceeb] text-xs">
          ☁️ 배송현의 오답노트 · AI 학습 도우미 ☁️
        </div>
      </div>
    </div>
  );
}
