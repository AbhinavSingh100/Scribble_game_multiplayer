import { Eraser } from 'lucide-react';
import React, { useRef, useState, useEffect } from 'react'

interface WhiteboardProps {
    width: number,
    height: number
}

const Whiteboard: React.FC<WhiteboardProps> = ({ width, height }) => {

    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDrawing, setIsDrawing] = useState<boolean>(false);
    const [lastPoint, setLastPoint] = useState<{ x: number; y: number } | null>(null);
    const [color, setColor] = useState<string>('black');
    const [brushSize, setBrushSize] = useState<number>(2);
    const [isErasing, setIsErasing] = useState<boolean>(false);
    const colors = ['black', 'red', 'green', 'blue', 'purple', 'orange', 'gray'];

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        context.lineCap = 'round';
        context.lineJoin = 'round';
    }, []);

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        setIsDrawing(true);
        const { clientX, clientY } = 'touches' in e ? e.touches[0] : e;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        setLastPoint({ x: clientX - rect.left, y: clientY - rect.top });
    };

    const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return;
        const { clientX, clientY } = 'touches' in e ? e.touches[0] : e;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext('2d');
        if (!context || !lastPoint) return;
        const rect = canvas.getBoundingClientRect();
        const currentPoint = { x: clientX - rect.left, y: clientY - rect.top };

        context.beginPath();
        context.moveTo(lastPoint.x, lastPoint.y);
        context.lineTo(currentPoint.x, currentPoint.y);
        // Switch between draw and erase modes
        context.globalCompositeOperation = isErasing ? 'destination-out' : 'source-over';
        context.strokeStyle = isErasing ? 'rgba(0,0,0,1)' : color;
        context.lineWidth = brushSize;
        context.stroke();
        setLastPoint(currentPoint);
    }
    const stopDrawing = () => {
        setIsDrawing(false);
        setLastPoint(null);
    }

    const setEntryPoint = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        //setIsDrawing(true);
        const { clientX, clientY } = 'touches' in e ? e.touches[0] : e;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        setLastPoint({ x: clientX - rect.left, y: clientY - rect.top });

    }

  return (
    <>
    <div className='h-full w-full flex justify-center items-center gap-4 '>
        <canvas
            className='border-2'
            ref={canvasRef}
            width={width}
            height={height}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing} // Stop drawing if mouse leaves canvas
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            >

        </canvas>
        <div className='flex flex-col gap-3 p-3 items-center border rounded w-25 '>
            <div className='font-semibold'>Colors</div>
            <div className='flex flex-col h-40 flex-wrap gap-2'>
                {colors.map((c) => (
                    <button
                        key={c}
                        className={`w-6 h-6 rounded border ${color === c && !isErasing ? 'ring-2 ring-blue-500' : ''}`}
                        style={{ backgroundColor: c }}
                        onClick={() => { setColor(c); setIsErasing(false); }}
                        aria-label={`Set color ${c}`}
                    />
                ))}
            </div>
            <div className='items-center gap-2'>
                <label className='text-sm'>Brush</label>
                <input
                    type='range'
                    min={1}
                    max={30}
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    className='flex-1 w-full'
                />
            </div>
            <button
                className={`px-2 py-1 border rounded ${isErasing ? 'bg-gray-200 ring-2' : ''}`}
                onClick={() => setIsErasing((v) => !v)}
            >
                <Eraser className='h-5 w-5'/>
            </button>
            <button
                className='px-2 py-1 border rounded active:bg-gray-200 active:ring-2'
                onClick={() => {
                    const canvas = canvasRef.current;
                    const context = canvas?.getContext('2d');
                    if (canvas && context) {
                        context.clearRect(0, 0, canvas.width, canvas.height);
                    }
                }}
            >
                Clear
            </button>
        </div>

    </div>
    </>
  )
}

export default Whiteboard