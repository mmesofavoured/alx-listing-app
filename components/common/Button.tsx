import React from 'react';
import { ButtonProps } from '../../interfaces';

const Button: React.FC<ButtonProps> = ({ children, onClick, variant = 'primary', type = 'button' }) => {
  const base = 'px-4 py-2 rounded-md font-medium';
  const style = variant === 'primary'
    ? `${base} bg-blue-600 text-white hover:bg-blue-700`
    : `${base} bg-gray-200 text-gray-800 hover:bg-gray-300`;

  return (
    <button type={type} onClick={onClick} className={style}>
      {children}
    </button>
  );
};

export default Button;
