import React from 'react';
import { CardProps } from '../../interfaces';
import Button from './Button';

const Card: React.FC<CardProps> = ({ title, description, image = '/assets/placeholder.jpg', href }) => {
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm bg-white">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-sm text-gray-600 mb-4">{description}</p>
        <div className="flex gap-2">
          <Button variant="primary">Details</Button>
          <Button variant="secondary">Book Now</Button>
        </div>
      </div>
    </div>
  );
};

export default Card;
