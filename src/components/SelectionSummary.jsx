import React from 'react';
import {ShoppingBag} from 'lucide-react';

const SelectionSummary = ({ selectedDishes, totalSelected}) => {
    if(totalSelected === 0) return null;
    return(
        <div classname="flxed bottom-6 left-6 right-6 bg-white shadow-lg rounded-xl border border-gray-200 p-4 z-40">
            <div classname="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="bg-orange-500 p-2 rounded-lg">
                        <ShoppingBag className="w-6 h-6 text-white"/>
                    </div>
                <div>
                <h3 className="font-semibold text-gray-800">Selected Items</h3>
                <p className="text-sm text-gray-600">
                    {totalSelected} dish{totalSelected !== 1 ? 'es': ''} selected for your party
                </p>
            </div>
        </div>
        <button classNmae="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200">Continue</button>
        </div>
        </div>
    );
};

export default SelectionSummary;