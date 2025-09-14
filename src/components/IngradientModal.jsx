import React from 'react';
import {X} from 'lucide-react';

const IngredienModal = ({dish, onClose }) => {
    if(!dish) return null;

    return(
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header*/}
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-xl">
                    <h2 className="text-2xl font-bold text-gary-800">Dish Details</h2>
                    <button
                    onClick={onclose}
                    className="p-2 hover: bg-gray-100 rouded-full transition-colors duration-200"
                    >
                        <X className="w-6 h-6 text-gary-600"/>
                    </button>
                </div>
                {/*Content */}
                <div className="p-6">
                    {/*Dis Image */}
                    <div className="mb-6">
                        <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-64 object-cover rounded-lg"
                        />
                    </div>

                    {/*Dish Info */}
                    <div className="mb-6">
                        <div className="flex items-center gap-3 mb-3">
                            <h3 className="text-xl font-semibold text-gray-800">{dish.name}</h3>
                            <div classname={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                dish.type === 'VEG' ? 'border-green-500' : 'border-red-500'
                            } `}>
                            <div className={`w-3 h-3 rounded-full ${
                                dish.type === 'VEG' ? 'bg-green-500' : 'bg-red-500'
                                }`}>
                                </div>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                dish.type === 'VEG' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {dish.type}
                                </span>
                        </div>
                        <p className="text-gray-600 leading-relaxed">{dish.description}</p>
                    </div>

                    {/* Ingredients*/}
                    <div>
                        <h4 className="text-lg font-semibold text-gray-800 mb-4">Ingredients</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {dish.ingredients.map((ingredient, index) => (
                                <div key={index}
                                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <span classNmae="font-medium text-gary-700">{ingredient.name}</span>
                                    <span className="text-sm text-gary-500">{ingredient.quantity}</span>
                                    </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/*Footer */}
                <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 rounded-b-xl">
                    <button onClick={onClose}
                    classname="w-full bg-orange-500 hover:bg-orange-600ntext-white py-3 rounded-lg font-medium transition-colors duration-200">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default IngredienModal;