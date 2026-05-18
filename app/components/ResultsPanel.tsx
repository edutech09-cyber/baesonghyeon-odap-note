'use client';

import { useState } from 'react';

interface AnalysisResult {
  topicAnalysis: string;
  conceptSummary: string;
  fillInTheBlank: string[];
  similarProblems: string[];
}

interface Props {
  result: AnalysisResult;
}

const TABS = [
  { id: 'topic', label: '📋 문제 분석', key: 'topicAnalysis' },
  { id: 'concept', label: '💡 핵심 개념', key: 'conceptSummary' },
  { id: 'fillblank', label: '✏️ 빈칸 채우기', key: 'fillInTheBlank' },
  { id: 'similar', label: '📝 유사 문제', key: 'similarProblems' },
];

export default function ResultsPanel({ result }: Props) {
  const [activeTab, setActiveTab] = useState('topic');

  const renderContent = () => {
    switch (activeTab) {
      case 'topic':
        return (
          <div className="prose max-w-none">
            <div className="whitespace-pre-wrap text-[#1a3a4a] leading-relaxed text-sm">
              {result.topicAnalysis}
            </div>
          </div>
        );
      case 'concept':
        return (
          <div className="whitespace-pre-wrap text-[#1a3a4a] leading-relaxed text-sm">
            {result.conceptSummary}
          </div>
        );
      case 'fillblank':
        return (
          <div className="space-y-3">
            {result.fillInTheBlank.map((q, i) => (
              <div key={i} className="bg-[#e0f7fa] rounded-xl p-4 border border-[#b3e5fc]">
                <span className="text-[#0288d1] font-bold mr-2">{i + 1}.</span>
                <span className="text-[#1a3a4a] text-sm">{q}</span>
              </div>
            ))}
          </div>
        );
      case 'similar':
        return (
          <div className="space-y-4">
            {result.similarProblems.map((p, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border-2 border-[#b3e5fc] shadow-sm">
                <div className="flex items-start gap-2">
                  <span className="bg-gradient-to-br from-[#29b6f6] to-[#0288d1] text-white rounded-full w-7 h-7 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-[#1a3a4a] text-sm leading-relaxed whitespace-pre-wrap">{p}</p>
                </div>
              </div>
            ))}
          </div>
        );
    }
  };

  return (
    <div className="cloud-card p-6 mt-6">
      <h2 className="text-xl font-bold text-[#0288d1] mb-4 flex items-center gap-2">
        ✨ AI 분석 결과
      </h2>

      <div className="flex gap-2 mb-5 flex-wrap">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn px-4 py-2 text-sm font-semibold transition-all ${
              activeTab === tab.id ? 'active' : ''
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="min-h-[200px]">
        {renderContent()}
      </div>
    </div>
  );
}
