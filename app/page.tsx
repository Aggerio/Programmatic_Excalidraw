'use client';

import dynamic from 'next/dynamic';
import { useState, useRef } from 'react';
import type { ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types';


// Dynamically import the ExcalidrawWrapper with SSR disabled
const ExcalidrawWrapper = dynamic(
  () => import('@/components/ExcalidrawWrapper'),
  { ssr: false }
);

export default function Home() {
  const [text, setText] = useState('');
  const excalidrawAPIRef = useRef<ExcalidrawImperativeAPI | null>(null);

  const handleAddToCanvas = async () => {
    if (!excalidrawAPIRef.current || !text.trim()) return;

    const { convertToExcalidrawElements } = await import('@excalidraw/excalidraw');

    const api = excalidrawAPIRef.current;
    const currentElements = api.getSceneElements();

    const newElements = convertToExcalidrawElements([
      {
        type: 'text',
        x: 100 + Math.random() * 300,
        y: 100 + Math.random() * 300,
        text: text,
        fontSize: 20,
      },
    ]);

    api.updateScene({
      elements: [...currentElements, ...newElements],
    });

    setText('');
  };

  return (
    <main className="flex min-h-screen flex-col items-center p-8 gap-8 font-[family-name:var(--font-geist-sans)]">
      <h1 className="text-2xl font-bold">Excalidraw Programmatic Insert Demo</h1>

      <div className="flex gap-4 w-full max-w-2xl">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to add to canvas..."
          className="flex-1 p-2 border border-gray-300 rounded text-black"
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAddToCanvas();
          }}
        />
        <button
          onClick={handleAddToCanvas}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
        >
          Add to Canvas
        </button>
      </div>

      <div className="w-full max-w-5xl h-[600px] border border-gray-200 rounded-lg overflow-hidden shadow-sm">
        <ExcalidrawWrapper
          ref={(api) => {
            excalidrawAPIRef.current = api;
          }}
        />
      </div>
    </main>
  );
}
