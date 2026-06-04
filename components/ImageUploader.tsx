'use client';

import { useRef, useState, DragEvent, ChangeEvent } from 'react';

interface Props {
  onImageSelect: (file: File, preview: string) => void;
  preview: string | null;
}

export default function ImageUploader({ onImageSelect, preview }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => onImageSelect(file, e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <h2 className="text-sm font-black mb-3" style={{ color: '#c41e5c' }}>📸 문제 사진 업로드</h2>
      <div
        className="relative rounded-3xl border-2 border-dashed transition-all cursor-pointer"
        style={{
          borderColor: dragging ? '#ff6b8a' : 'rgba(255,107,138,0.35)',
          background: dragging ? 'rgba(255,107,138,0.08)' : 'rgba(255,240,245,0.6)',
          minHeight: 180,
        }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {preview ? (
          <div className="p-3">
            <img
              src={preview}
              alt="업로드된 문제"
              className="max-h-64 mx-auto rounded-2xl object-contain"
            />
            <p className="text-center text-sm mt-2 font-semibold" style={{ color: '#c06080' }}>
              🍓 클릭해서 다른 사진으로 변경
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 gap-2">
            <span className="text-4xl">🍓</span>
            <p className="font-bold text-sm" style={{ color: '#c06080' }}>사진을 드래그하거나 클릭해서 업로드</p>
            <p className="text-xs" style={{ color: 'rgba(92,45,68,0.45)' }}>JPG, PNG, WEBP 지원</p>
          </div>
        )}
      </div>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onChange} />
    </div>
  );
}
