import React, { useState, useMemo } from 'react';
import { dishes } from './data/mockDishes';
import Filters from './components/Filters';
import DishList from './components/DishList';
import IngredientModal from './components/IngredientModal';
import SelectionSummary from './components/SelectionSummary';
import { Utensils } from 'lucide-react';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('STARTER');
  const [searchTerm, setSearchTerm] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [currentDish, setCurrentDish] = useState(null);

  // Calculate selected dish counts by category
  const selectedDishCounts = useMemo(() => {
    const counts = { 'STARTER': 0, 'MAIN COURSE': 0, 'DESSERT': 0, 'SIDES': 0 };
    selectedDishes.forEach(dishId => {
      const dish = dishes.find(d => d.id === dishId);
      if (dish) {
        counts[dish.mealType]++;
      }
    });
    return counts;
  }, [selectedDishes]);

  // Filter dishes based on current criteria
  const filteredDishes = useMemo(() => {
    return dishes.filter(dish => {
      // Filter by category
      if (dish.mealType !== selectedCategory) return false;
      
      // Filter by veg preference
      if (vegOnly && dish.type !== 'VEG') return false;
      
      // Filter by search term
      if (searchTerm && !dish.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }
      
      return true;
    });
  }, [selectedCategory, searchTerm, vegOnly]);

  const handleAddDish = (dishId) => {
    setSelectedDishes(prev => [...prev, dishId]);
  };

  const handleRemoveDish = (dishId) => {
    setSelectedDishes(prev => prev.filter(id => id !== dishId));
  };

  const handleViewIngredients = (dish) => {
    setCurrentDish(dish);
  };

  const handleCloseModal = () => {
    setCurrentDish(null);
  };

  const totalSelected = selectedDishes.length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-xl">
              <Utensils className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Party Menu Selection</h1>
              <p className="text-gray-600">Choose delicious dishes for your perfect party</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Filters
          activeCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          vegOnly={vegOnly}
          onVegOnlyChange={setVegOnly}
          selectedDishCounts={selectedDishCounts}
        />

        <DishList
          dishes={filteredDishes}
          onAddDish={handleAddDish}
          onRemoveDish={handleRemoveDish}
          selectedDishes={selectedDishes}
          onViewIngredients={handleViewIngredients}
        />
      </main>

      {/* Selection Summary */}
      <SelectionSummary
        selectedDishes={selectedDishes}
        totalSelected={totalSelected}
      />

      {/* Ingredient Modal */}
      <IngredientModal
        dish={currentDish}
        onClose={handleCloseModal}
      />

      {/* Bottom Padding for Summary */}
      {totalSelected > 0 && <div className="h-24"></div>}
    </div>
  );
}

export default App;