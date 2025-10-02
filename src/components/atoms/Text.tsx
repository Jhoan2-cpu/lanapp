import type { ReactNode, HTMLAttributes } from 'react';

interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
  variant?: 'body' | 'caption' | 'title' | 'subtitle';
}

export const Text = ({ children, variant = 'body', ...props }: TextProps) => {
  return (
    <p className={`text text-${variant}`} {...props}>
      {children}
    </p>
  );
};
