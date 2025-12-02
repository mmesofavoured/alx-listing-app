export interface CardProps {
  title: string;
  description?: string;
  image?: string; // path in public/assets
  href?: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  type?: 'button' | 'submit' | 'reset';
}
