'use client';

import { useRef, useState } from 'react';

interface Props {
  image: File | null;
  onImageChange: (file: File | null) => void;
}

export default function ImageUpload({ image, onImageChange }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    onImageChange(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleRemove = () => {
    onImageChange(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div>
      <h2 className="text-lg font-bold text-[#0288d1] mb-3 flex items-center gap-2">
        📸 문제 사진 업로드
      </h2>

      {preview ? (
        <div className="relative rounded-2xl overflow-hidden border-2 border-[#29b6f6]">
          <img src={preview} alt="업로드된 문제" className="w-full max-h-72 object-contain bg-white" />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md text-[#0288d1] font-bold hover:bg-red-50 hover:text-red-500 transition-colors"
          >
            ✕
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0288d1aa] to-transparent py-2 px-3">
            <p className="text-white text-sm font-semibold truncate">📎 {image?.name}</p>
          </div>
        </div>
      ) : (
        <div
          className={`upload-zone p-10 flex flex-col items-center justify-center gap-3 cursor-pointer ${
            dragOver ? 'drag-over' : ''
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
        >
          <div className="text-5xl">☁️</div>
          <p className="text-[#0288d1] font-bold text-base">클릭 또는 드래그해서 사진 올리기</p>
          <p className="text-[#87ceeb] text-sm">JPG, PNG, WEBP 지원</p>
        </div>
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />
    </div>
  );
}
