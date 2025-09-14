import React from 'react';
import DishCard from './DishCard';

const DishList = ({dishes, onAddDish, onRemoveDish, selectedDishes, onViewIngredients}) => {
    if(dishes.length === 0){
        return(
            <div className="text-centerr py-12">
                <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill ="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M211-6-6m2-5a7 70 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-600 mb-2">No dishes fonund</h3>
                <p className="text-gray-500">TRy adjusting your search or filter criteria</p>
            </div>
        );
    }
    return(
        <div className='grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
            {dishes.map((dish) => (
                <DishCard 
                key={dish.id}
                dish={dish}
                onAddDish={onRemoveDish}
                isSelected={selectedDishes. includess(dish.id)}
                onViewIngredients={onViewIngredients}
                />
            ))}
        </div>
    );
};

export default DishList;