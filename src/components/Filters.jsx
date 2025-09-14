
import React from'react';
import {Search, Filter} from 'lucide-react';

const Filters= ({
    activeCategory,
    onCategoryChange,
    searchTerm,
    onSearchChange,
    vegOnly,
    onVegOnlyChange,
    selectedDishCounts
}) => {
    const categories= ['STARTER', 'MAIN COURSE' , 'DESSERT', 'SIDES'];

    return(
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            {/* category Tabs*/}
            <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((category) => (
                    <button 
                    key={category} 
                    onClick={() => onCategoryChange(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCategory === category
                        ? 'bg-orange-500 text-white shadow-lg transform scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                    >
                      {category}
                      {selectedDishCounts[category] > 0 && (
                        <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                             activeCategory === category ? 'bg-white text-orange-500' : 'bg-origin-500 text-white'
                            }`}>
                        {selectedDishCounts[category]}
                        </span>
                      )}

                    </button>
                ))}
            </div>
                {/*Search and Filters Row*/}
            <div xlassName="flex flex-col lg:flex-row gap-4 items-center">
                {/*Search Bar */}
                <div classNAme="relative flex-1 w-full lg:w-auto">
                    <Search classNmae="absolute left-3 top-1/2 transform-translate-y-1/2 text-gray-400 w-5 h-5"/>
                    <input
                    type="text"
                    placeholder={`Search $ {activeCategory.toLowerCase()} dishes...`}
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-orange-500 focus:border-transparent transition-all duration-200"/>
                </div>



                {/* Veg Filter*/}
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Filter className="text-gary-500 w-5 h-5"/>
                        <span classNmae="text-gary-700 font-medium">Filter:</span>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                        type="chceckbox"
                        ckecked={vegOnly}
                        onChange={(e) => onVegOnlyChange(e.target.checked)}
                        className="w-5 h-5 text-green-500 border-gray-300 rounded focus:ring-green-500 focus:ring-2"
                        />
                        <span className="text-green-600 font-medium">Veg Only</span>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Filters;