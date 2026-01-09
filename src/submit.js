// submit.js

import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showClearConfirm, setShowClearConfirm] = useState(false);
    const clearCanvas = useStore((state) => state.clearCanvas);
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleSubmit = async () => {
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2000);
        }, 1000);
    };

    const handleClear = () => {
        // Show confirmation if there are nodes or edges
        if (nodes.length > 0 || edges.length > 0) {
            setShowClearConfirm(true);
        }
    };

    const confirmClear = () => {
        clearCanvas();
        setShowClearConfirm(false);
    };

    const cancelClear = () => {
        setShowClearConfirm(false);
    };

    return (
        <>
            {showClearConfirm && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        padding: '24px',
                        borderRadius: '8px',
                        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                        maxWidth: '400px',
                        width: '90%'
                    }}>
                        <h3 style={{ margin: '0 0 12px 0', fontSize: '18px', color: '#1e293b' }}>
                            Clear Canvas?
                        </h3>
                        <p style={{ margin: '0 0 20px 0', fontSize: '14px', color: '#64748b' }}>
                            This will remove all nodes and connections. This action cannot be undone.
                        </p>
                        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                            <button
                                className="btn btn-secondary btn-sm"
                                onClick={cancelClear}
                            >
                                Cancel
                            </button>
                            <button
                                className="btn btn-danger btn-sm"
                                onClick={confirmClear}
                                style={{
                                    backgroundColor: '#ef4444',
                                    color: 'white',
                                    border: 'none'
                                }}
                            >
                                Clear All
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <button
                className="btn btn-secondary btn-sm"
                onClick={handleClear}
                disabled={nodes.length === 0 && edges.length === 0}
            >
                <span>🗑️</span>
                Clear
            </button>
            <button
                className="btn btn-primary"
                onClick={handleSubmit}
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <>
                        <span>⏳</span>
                        Submitting...
                    </>
                ) : showSuccess ? (
                    <>
                        <span>✅</span>
                        Success!
                    </>
                ) : (
                    <>
                        <span>🚀</span>
                        Submit Pipeline
                    </>
                )}
            </button>
        </>
    );
}
