import React from "react";

const PricingCard = ({ pricing }) => {
  const { name, price, description, features, period } = pricing;
  return (
    <div className="h-full flex flex-col">
      <div className="h-full rounded-xl shadow-lg grow bg-linear-to-br from-white to-gray-50 p-8 border border-gray-200 transition-all duration-300 hover:shadow-2xl hover:scale-105 flex flex-col">
        <h3 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          {name}
        </h3>
        <p className="text-gray-600 text-sm mb-6">{description}</p>

        <div className="mb-6">
          <span className="text-5xl font-bold text-gray-900">${price}</span>
          <span className="text-gray-500 ml-2 text-sm">/{period}</span>
        </div>
        <ul className="space-y-4 mb-8 flex-1">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-gray-700 text-sm">
              <span className="bg-green-100 text-green-600 rounded-full w-5 h-5 flex items-center justify-center mr-3 text-xs">
                ✓
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <button className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 hover:shadow-lg active:scale-95">
          Get Started
        </button>
      </div>
    </div>
  );
};

export default PricingCard;
