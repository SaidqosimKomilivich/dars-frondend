import React, { useRef, useState, useCallback } from 'react';
import { NodeViewWrapper, NodeViewProps } from '@tiptap/react';
import { Maximize2, Trash2, MoveLeft, MoveRight, AlignCenter } from 'lucide-react';

export const ResizableImageNodeView: React.FC<NodeViewProps> = ({
  node,
  updateAttributes,
  deleteNode,
  selected,
}) => {
  const { src, alt, title, width, height, align } = node.attrs;
  const imageRef = useRef<HTMLImageElement>(null);
  const [resizing, setResizing] = useState(false);

  const currentWidth = width || 'auto';
  const currentHeight = height || 'auto';

  // ── Mouse Drag Resize ──────────────────────────────────────────────────────
  const handleMouseDown = useCallback(
    (e: React.MouseEvent, direction: 'se' | 'sw' | 'ne' | 'nw') => {
      e.preventDefault();
      e.stopPropagation();
      setResizing(true);

      const startX = e.clientX;
      const startY = e.clientY;
      const startWidth = imageRef.current ? imageRef.current.clientWidth : 300;
      const startHeight = imageRef.current ? imageRef.current.clientHeight : 200;
      const aspectRatio = startWidth > 0 && startHeight > 0 ? startWidth / startHeight : 16 / 9;

      const handleMouseMove = (moveEvent: MouseEvent) => {
        let deltaX = moveEvent.clientX - startX;
        let deltaY = moveEvent.clientY - startY;

        if (direction === 'sw' || direction === 'nw') deltaX = -deltaX;
        if (direction === 'ne' || direction === 'nw') deltaY = -deltaY;

        let newWidth = Math.max(60, startWidth + deltaX);
        let newHeight = Math.max(40, startHeight + deltaY);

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

  // ── Alignment → float-based side-by-side layout ─────────────────────────
  // 'left' / 'right' = float (allows images to sit side by side)
  // 'center' = centered block
  // 'full' = full width
  const wrapperStyle: React.CSSProperties = {};
  if (align === 'left') {
    wrapperStyle.float = 'left';
    wrapperStyle.marginRight = '12px';
    wrapperStyle.marginBottom = '8px';
    wrapperStyle.clear = 'none';
  } else if (align === 'right') {
    wrapperStyle.float = 'right';
    wrapperStyle.marginLeft = '12px';
    wrapperStyle.marginBottom = '8px';
    wrapperStyle.clear = 'none';
  } else if (align === 'full') {
    wrapperStyle.width = '100%';
    wrapperStyle.display = 'block';
    wrapperStyle.clear = 'both';
  } else {
    // center
    wrapperStyle.display = 'block';
    wrapperStyle.marginLeft = 'auto';
    wrapperStyle.marginRight = 'auto';
    wrapperStyle.clear = 'both';
  }

  const imageStyle: React.CSSProperties = {};
  if (currentWidth && currentWidth !== 'auto') imageStyle.width = currentWidth;
  if (currentHeight && currentHeight !== 'auto') imageStyle.height = currentHeight;

  return (
    <NodeViewWrapper style={{ ...wrapperStyle, position: 'relative', display: align === 'center' ? 'block' : 'block' }}>
      <div
        className={`relative inline-block rounded-2xl overflow-hidden transition-all ${
          selected || resizing
            ? 'ring-2 ring-teal-400 ring-offset-2 ring-offset-slate-950 shadow-2xl'
            : 'hover:ring-1 hover:ring-teal-500/40'
        }`}
        style={imageStyle}
      >
        <img
          ref={imageRef}
          src={src}
          alt={alt || ''}
          title={title || ''}
          loading="lazy"
          draggable={false}
          className="block max-w-full object-cover rounded-2xl select-none"
          style={{ width: currentWidth !== 'auto' ? '100%' : undefined, height: currentHeight !== 'auto' ? '100%' : undefined }}
        />

        {/* Selection Controls */}
        {(selected || resizing) && (
          <>
            {/* Alignment & Action Bar */}
            <div className="absolute top-2 right-2 z-20 flex items-center gap-0.5 bg-slate-950/90 border border-slate-700/80 rounded-xl p-1 shadow-lg backdrop-blur-md">
              <button type="button" onClick={() => updateAttributes({ align: 'left' })} title="Chapga (Float)" className={`p-1 rounded-lg ${align === 'left' ? 'bg-teal-500/30 text-teal-300' : 'text-slate-400 hover:text-white'}`}><MoveLeft className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => updateAttributes({ align: 'center' })} title="Markazga" className={`p-1 rounded-lg ${align === 'center' ? 'bg-teal-500/30 text-teal-300' : 'text-slate-400 hover:text-white'}`}><AlignCenter className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => updateAttributes({ align: 'right' })} title="O'ngga (Float)" className={`p-1 rounded-lg ${align === 'right' ? 'bg-teal-500/30 text-teal-300' : 'text-slate-400 hover:text-white'}`}><MoveRight className="w-3.5 h-3.5" /></button>
              <button type="button" onClick={() => updateAttributes({ width: '100%', height: 'auto', align: 'full' })} title="To'liq Eni" className="p-1 rounded-lg text-slate-400 hover:text-white"><Maximize2 className="w-3.5 h-3.5" /></button>
              <div className="w-px h-3 bg-slate-700 mx-0.5" />
              <button type="button" onClick={deleteNode} title="Rasmni o'chirish" className="p-1 rounded-lg text-red-400 hover:bg-red-500/20"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>

            {/* Size Badge */}
            <div className="absolute bottom-2 left-2 z-20 px-2 py-0.5 rounded-lg bg-slate-950/80 border border-slate-700 text-[10px] font-mono text-teal-300 shadow-md pointer-events-none">
              {imageRef.current ? `${imageRef.current.clientWidth}×${imageRef.current.clientHeight}px` : 'Drag to resize'}
            </div>

            {/* Corner Handles */}
            <div onMouseDown={e => handleMouseDown(e, 'se')} className="absolute bottom-0 right-0 w-4 h-4 bg-teal-400 border-2 border-slate-950 rounded-full cursor-se-resize z-30 shadow-lg hover:scale-125 transition-transform" />
            <div onMouseDown={e => handleMouseDown(e, 'sw')} className="absolute bottom-0 left-0 w-4 h-4 bg-teal-400 border-2 border-slate-950 rounded-full cursor-sw-resize z-30 shadow-lg hover:scale-125 transition-transform" />
            <div onMouseDown={e => handleMouseDown(e, 'ne')} className="absolute top-0 right-0 w-4 h-4 bg-teal-400 border-2 border-slate-950 rounded-full cursor-ne-resize z-30 shadow-lg hover:scale-125 transition-transform" />
            <div onMouseDown={e => handleMouseDown(e, 'nw')} className="absolute top-0 left-0 w-4 h-4 bg-teal-400 border-2 border-slate-950 rounded-full cursor-nw-resize z-30 shadow-lg hover:scale-125 transition-transform" />
          </>
        )}
      </div>
    </NodeViewWrapper>
  );
};
