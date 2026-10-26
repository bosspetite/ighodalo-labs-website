import * as React from 'react';
export interface BadgeProps {
  tone?: 'primary' | 'accent' | 'neutral';
  children: React.ReactNode;
}
