import * as React from 'react';
export interface ToastProps {
  tone?: 'success' | 'info' | 'error';
  children: React.ReactNode;
  onDismiss?: () => void;
}
