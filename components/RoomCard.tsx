import React from 'react';
import { Users, Check } from 'lucide-react';
import { Room } from '../types';

interface RoomCardProps {
  room: Room;
  onBook: () => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onBook }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative h-64 overflow-hidden group">
        <img 
          src={room.imageUrl} 
          alt={room.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-brand-900 shadow-sm">
          {room.capacity}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">{room.title}</h3>
        <p className="text-gray-600 mb-6 text-sm leading-relaxed">{room.description}</p>
        
        <div className="mb-8 flex-grow">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Amenities</h4>
          <ul className="space-y-2">
            {room.features.map((feature, idx) => (
              <li key={idx} className="flex items-center text-sm text-gray-700">
                <Check className="w-4 h-4 text-brand-500 mr-2 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-500 block">Starting from</span>
            <span className="text-xl font-bold text-brand-600">{room.price}</span>
            <span className="text-xs text-gray-500"> / night</span>
          </div>
          <button 
            onClick={onBook}
            className="bg-brand-900 hover:bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors duration-300"
          >
            Check Availability
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;