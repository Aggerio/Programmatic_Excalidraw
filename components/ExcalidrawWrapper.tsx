'use client';

import { Excalidraw } from '@excalidraw/excalidraw';
import type { ExcalidrawImperativeAPI } from '@excalidraw/excalidraw/types';
import { forwardRef, useState, useEffect } from 'react';

interface ExcalidrawWrapperProps {
    // Add any props if needed
}

const ExcalidrawWrapper = forwardRef<ExcalidrawImperativeAPI, ExcalidrawWrapperProps>((props, ref) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <div className="h-[500px] w-full border border-gray-300 flex items-center justify-center">Loading Excalidraw...</div>;
    }

    return (
        <div style={{ height: '500px', width: '100%' }}>
            <Excalidraw
                excalidrawAPI={(api) => {
                    // Expose API for debugging
                    (window as any).excalidrawAPI = api;

                    if (ref) {
                        if (typeof ref === 'function') {
                            ref(api);
                        } else {
                            ref.current = api;
                        }
                    }
                }}
            />
        </div>
    );
});

ExcalidrawWrapper.displayName = 'ExcalidrawWrapper';

export default ExcalidrawWrapper;
