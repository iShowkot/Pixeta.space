import React, { useState, useEffect } from 'react';
import GeneratingToast from './GeneratingToast';

interface ProgressToastManagerProps {
  /** Unique identifier for this toast instance */
  id: string | number;
  /** Initial message */
  message?: string;
  /** Cancel handler */
  onCancel?: () => void;
}

/**
 * Progress Toast Manager Component
 * 
 * Manages the state of a GeneratingToast component, allowing
 * external progress updates and state changes via a global registry.
 */
export function ProgressToastManager({
  id,
  message = "Generating GIF",
  onCancel
}: ProgressToastManagerProps) {
  const [progress, setProgress] = useState(0);
  const [cancelled, setCancelled] = useState(false);
  
  useEffect(() => {
    // Register this toast in the global registry
    if (!window.__progressToastRegistry) {
      window.__progressToastRegistry = {};
    }
    
    window.__progressToastRegistry[id] = {
      setProgress,
      setCancelled,
    };
    
    // Cleanup on unmount
    return () => {
      if (window.__progressToastRegistry) {
        delete window.__progressToastRegistry[id];
      }
    };
  }, [id]);
  
  const handleCancel = () => {
    if (!cancelled) {
      setCancelled(true);
      if (onCancel) {
        onCancel();
      }
    }
  };
  
  return (
    <GeneratingToast
      progress={progress}
      message={message}
      onCancel={!cancelled ? handleCancel : undefined}
      cancelled={cancelled}
    />
  );
}

/**
 * Update progress for a specific toast
 * Uses requestAnimationFrame for smooth updates
 */
export function updateToastProgress(id: string | number, progress: number) {
  if (window.__progressToastRegistry && window.__progressToastRegistry[id]) {
    // Use RAF to batch updates for smooth rendering
    requestAnimationFrame(() => {
      if (window.__progressToastRegistry && window.__progressToastRegistry[id]) {
        window.__progressToastRegistry[id].setProgress(progress);
      }
    });
  }
}

/**
 * Set cancelled state for a specific toast
 */
export function setToastCancelled(id: string | number, cancelled: boolean) {
  if (window.__progressToastRegistry && window.__progressToastRegistry[id]) {
    window.__progressToastRegistry[id].setCancelled(cancelled);
  }
}

// Global type declarations
declare global {
  interface Window {
    __progressToastRegistry?: {
      [key: string]: {
        setProgress: (progress: number) => void;
        setCancelled: (cancelled: boolean) => void;
      };
    };
  }
}

export default ProgressToastManager;
