import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SUBJECT_MAP: Record<string, string> = {
  korean: '중학교 국어',
  english: '중학교 영어',
  math: '중학교 수학',
  science: '중학교 과학',
  history: '중학교 역사',
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const image = formData.get('image') as File;
    const subject = formData.get('subject') as string;
    const count = parseInt(formData.get('count') as string, 10);

    if (!image || !subject || !count) {
      return NextResponse.json({ error: '필수 값이 없습니다.' }, { status: 400 });
    }

    const subjectLabel = SUBJECT_MAP[subject] || subject;
    const bytes = await image.arrayBuffer();
    const base64 = Buffer.from(bytes).toString('base64');
    const mimeType = image.type || 'image/jpeg';

    const prompt = `당신은 ${subjectLabel} 전문 교사입니다. 업로드된 문제 이미지를 분석해주세요.

다음 JSON 형식으로 정확히 응답해주세요 (마크다운 코드블록 없이 순수 JSON만):

{
  "topicAnalysis": "문제의 주제와 유형 분석, 관련 개념 설명 (2-3문단)",
  "conceptSummary": "관련 단원의 중점 개념 요약 (핵심 내용 정리, 3-5문단)",
  "fillInTheBlank": [
    "빈칸 채우기 문제 1 (___에 알맞은 말을 쓰시오 형식, 정답 포함)",
    "빈칸 채우기 문제 2",
    ...10개 작성...
  ],
  "similarProblems": [
    "유사 문제 1 (선지 포함 완전한 문제, 정답 표시)",
    ...${count}개 작성...
  ]
}

규칙:
- fillInTheBlank는 반드시 10개
- similarProblems는 반드시 ${count}개
- 각 유사 문제는 업로드된 문제와 동일한 유형과 난이도
- 모든 문제에 정답을 포함
- 한국어로 작성`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:${mimeType};base64,${base64}` },
            },
            { type: 'text', text: prompt },
          ],
        },
      ],
      max_tokens: 4000,
    });

    const raw = response.choices[0].message.content ?? '';
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json({ error: 'AI 응답 파싱 실패' }, { status: 500 });
    }

    const parsed = JSON.parse(jsonMatch[0]);
    return NextResponse.json(parsed);
  } catch (err) {
    console.error('API 오류:', err);
    return NextResponse.json({ error: '서버 오류가 발생했습니다.' }, { status: 500 });
  }
}
