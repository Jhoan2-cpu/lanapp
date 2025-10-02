import type { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const Card = ({ children, ...props }: CardProps) => {
  return (
    <div className="card" {...props}>
      {children}
    </div>
  );
};
