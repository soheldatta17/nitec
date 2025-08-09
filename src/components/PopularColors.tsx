import React, { useState } from 'react';

const colors = [
  { name: 'Blue', color: 'bg-blue-500', active: true },
  { name: 'Orange', color: 'bg-orange-500', active: false },
  { name: 'Green', color: 'bg-green-500', active: false },
  { name: 'Red', color: 'bg-red-500', active: false },
  { name: 'Cyan', color: 'bg-cyan-500', active: false },
];

const PopularColors = () => {
  const [selectedColor, setSelectedColor] = useState(0);

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-white/20">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Popular Colors</h3>
      <div className="flex space-x-3">
        {colors.map((color, index) => (
          <button
            key={color.name}
            onClick={() => setSelectedColor(index)}
            className={`w-12 h-12 rounded-xl ${color.color} hover:scale-110 transition-all duration-200 ${
              selectedColor === index ? 'ring-4 ring-offset-2 ring-blue-300' : ''
            }`}
            title={color.name}
          />
        ))}
      </div>
    </div>
  );
};

export default PopularColors;