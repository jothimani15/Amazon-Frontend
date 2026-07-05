import React from "react";

const CategoryFilter = ({ onSelect }) => {

    const categories = [
        "Electronics",
        "Fashion",
        "Mobiles",
        "Books",
        "Home",
        "Sports"
    ];

    return (
        <select onChange={(e) => onSelect(e.target.value)}>
            <option value="">All Categories</option>

            {categories.map((category, index) => (
                <option key={index} value={category}>
                    {category}
                </option>
            ))}
        </select>
    );
};

export default CategoryFilter;