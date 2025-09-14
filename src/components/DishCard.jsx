import React from 'react';
import { Plus, Minus, Eye } from 'lucide-react';

const DishCard = ({ dish, onAddDish, onRemoveDish, isSelected, onViewIngredients }) => {
  const handleToggleDish = () => {
    if (isSelected) {
      onRemoveDish(dish.id);
    } else {
      onAddDish(dish.id);
    }
  };

  return (
    <div className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
      isSelected ? 'ring-2 ring-orange-500 ring-opacity-50' : ''
    }`}>
      {/* Image */}
      <div className="relative">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-48 object-cover rounded-t-xl"
        />
        {/* Veg/Non-Veg Indicator */}
        <div className={`absolute top-3 left-3 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
          dish.type === 'VEG' ? 'border-green-500' : 'border-red-500'
        }`}>
          <div className={`w-3 h-3 rounded-full ${
            dish.type === 'VEG' ? 'bg-green-500' : 'bg-red-500'
          }`}></div>
        </div>
        {/* Selected Badge */}
        {isSelected && (
          <div className="absolute top-3 right-3 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Selected
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{dish.name}</h3>
          <p className="text-gray-600 text-sm line-clamp-2">{dish.description}</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Add/Remove Button */}
          <button
            onClick={handleToggleDish}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
              isSelected
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-orange-500 hover:bg-orange-600 text-white'
            }`}
          >
            {isSelected ? (
              <>
                <Minus className="w-4 h-4" />
                Remove
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add
              </>
            )}
          </button>

          {/* Ingredients Button */}
          <button
            onClick={() => onViewIngredients(dish)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-200 text-sm font-medium"
          >
            <Eye className="w-4 h-4" />
            Ingredients
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishCard;