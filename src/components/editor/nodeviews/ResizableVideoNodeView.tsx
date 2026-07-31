import React, { useRef, useState, useCallback } from 'react';
import { NodeViewWrapper, NodeViewProps } from '@tiptap/react';
import { Maximize2, Trash2, MoveLeft, MoveRight, AlignCenter } from 'lucide-react';

export const ResizableVideoNodeView: React.FC<NodeViewProps> = ({
  node,
  updateAttributes,
  deleteNode,
  selected,
}) => {
  const { src, title, controls, autoplay, loop, muted, poster, align, width, height } = node.attrs;
  const containerRef = useRef<HTMLDivElement>(null);
  const [resizing, setResizing] = useState(false);

  const currentWidth = width || '100%';
  const currentHeight = height || 'auto';

  // ── Mouse Drag Resize Handler ──────────────────────────────────────────────
  const handleMouseDown = useCallback(
    (e: React.MouseEvent, direction: 'se' | 'sw' | 'ne' | 'nw') => {
      e.preventDefault();
      e.stopPropagation();
      setResizing(true);

      const startX = e.clientX;
      const startY = e.clientY;
      const startWidth = containerRef.current ? containerRef.current.clientWidth : 480;
      const startHeight = containerRef.current ? containerRef.current.clientHeight : 270;
      const aspectRatio = startWidth / startHeight;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        let deltaX = moveEvent.clientX - startX;
        let deltaY = moveEvent.clientY - startY;

        if (direction === 'sw' || direction === 'nw') deltaX = -deltaX;
        if (direction === 'ne' || direction === 'nw') deltaY = -deltaY;

        let newWidth = Math.max(120, startWidth + deltaX);
        let newHeight = Math.max(80, startHeight + deltaY);

        if (moveEvent.shiftKey) {
          newHeight = newWidth / aspectRatio;
        }

        updateAttributes({
          width: `${Math.round(newWidth)}px`,
          height: `${Math.round(newHeight)}px`,
        });
      };

      const handleMouseUp = () => {
        setResizing(false);
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    },
    [updateAttributes]
  );

  const alignWrapperClass: Record<string, string> = {
    left: 'inline-block mr-3 mb-3 float-left clear-none',
    center: 'block mx-auto my-4 text-center clear-both',
    right: 'inline-block ml-3 mb-3 float-right clear-none',
    full: 'block w-full my-4 clear-both',
  };

  const wrapperClass = alignWrapperClass[align || 'center'] || alignWrapperClass.center;

  const styleAttr: React.CSSProperties = {};
  if (currentWidth) styleAttr.width = currentWidth;
  if (currentHeight && currentHeight !== 'auto') styleAttr.height = currentHeight;

  return (
    <NodeViewWrapper className={`relative group inline-block my-2 transition-all ${wrapperClass}`}>
      <div
        ref={containerRef}
        className={`relative inline-block rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/60 shadow-xl transition-all ${
          selected || resizing ? 'ring-2 ring-purple-400 ring-offset-2 ring-offset-slate-950' : 'hover:ring-1 hover:ring-purple-500/50'
        }`}
        style={styleAttr}
      >
        <video
          src={src}
          controls={controls}
          autoPlay={autoplay}
          loop={loop}
          muted={muted}
          poster={poster}
          preload="metadata"
          className="w-full h-full object-cover block rounded-2xl"
        />

        {title && (
          <div className="text-[11px] text-slate-400 text-center py-1 px-2 bg-slate-950/80">
            {title}
          </div>
        )}

        {/* ── Selection Overlay Controls ─────────────────────────────────── */}
        {(selected || resizing) && (
          <>
            {/* Top Action Bar */}
            <div className="absolute top-2 right-2 z-20 flex items-center gap-1 bg-slate-950/90 border border-slate-700/80 rounded-xl p-1 shadow-lg backdrop-blur-md">
              <button
                type="button"
                onClick={() => updateAttributes({ align: 'left' })}
                title="Chapga"
                className={`p-1 rounded-lg text-xs ${align === 'left' ? 'bg-purple-500/30 text-purple-300' : 'text-slate-400 hover:text-white'}`}
              >
                <MoveLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => updateAttributes({ align: 'center' })}
                title="Markazda"
                className={`p-1 rounded-lg text-xs ${align === 'center' ? 'bg-purple-500/30 text-purple-300' : 'text-slate-400 hover:text-white'}`}
              >
                <AlignCenter className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => updateAttributes({ align: 'right' })}
                title="O'ngga"
                className={`p-1 rounded-lg text-xs ${align === 'right' ? 'bg-purple-500/30 text-purple-300' : 'text-slate-400 hover:text-white'}`}
              >
                <MoveRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => updateAttributes({ width: '100%', height: 'auto', align: 'full' })}
                title="To'liq Eni"
                className="p-1 rounded-lg text-xs text-slate-400 hover:text-white"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={deleteNode}
                title="Videoni o'chirish"
                className="p-1 rounded-lg text-xs text-red-400 hover:bg-red-500/20"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Dimension Badge */}
            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded-lg bg-slate-950/80 border border-slate-700 text-[10px] font-mono text-purple-300 shadow-md pointer-events-none">
              {containerRef.current ? `${containerRef.current.clientWidth}px × ${containerRef.current.clientHeight}px` : 'Drag to resize'}
            </div>

            {/* ── 4 Corner Mouse Drag Handles ───────────────────────────── */}
            <div
              onMouseDown={e => handleMouseDown(e, 'se')}
              className="absolute bottom-0 right-0 w-4 h-4 bg-purple-400 border-2 border-slate-950 rounded-full cursor-se-resize z-30 shadow-lg hover:scale-125 transition-transform"
              title="Drag to resize video width & height"
            />
            <div
              onMouseDown={e => handleMouseDown(e, 'sw')}
              className="absolute bottom-0 left-0 w-4 h-4 bg-purple-400 border-2 border-slate-950 rounded-full cursor-sw-resize z-30 shadow-lg hover:scale-125 transition-transform"
              title="Drag to resize video width & height"
            />
            <div
              onMouseDown={e => handleMouseDown(e, 'ne')}
              className="absolute top-0 right-0 w-4 h-4 bg-purple-400 border-2 border-slate-950 rounded-full cursor-ne-resize z-30 shadow-lg hover:scale-125 transition-transform"
              title="Drag to resize video width & height"
            />
            <div
              onMouseDown={e => handleMouseDown(e, 'nw')}
              className="absolute top-0 left-0 w-4 h-4 bg-purple-400 border-2 border-slate-950 rounded-full cursor-nw-resize z-30 shadow-lg hover:scale-125 transition-transform"
              title="Drag to resize video width & height"
            />
          </>
        )}
      </div>
    </NodeViewWrapper>
  );
};
