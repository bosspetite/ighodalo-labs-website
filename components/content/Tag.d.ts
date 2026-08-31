import * as React from 'react';
export interface TagProps {
  children: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
}
