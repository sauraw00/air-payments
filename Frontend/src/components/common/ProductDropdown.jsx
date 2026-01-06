import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PRODUCTS } from "../../data/mockData";

const ProductDropdown = () => {
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0]);
  const [showProductMenu, setShowProductMenu] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setShowProductMenu(!showProductMenu)}
        className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
      >
        {selectedProduct.icon.includes(".svg") ? (
          <img
            src={selectedProduct.icon}
            alt={selectedProduct.name}
            className="w-5 h-5"
          />
        ) : (
          <span className="text-lg">{selectedProduct.icon}</span>
        )}

        <span className="font-medium">{selectedProduct.name}</span>
        <ChevronDown size={16} className="text-gray-600" />
      </button>

      {showProductMenu && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
          {PRODUCTS.map((product) => (
            <button
              key={product.id}
              onClick={() => {
                setSelectedProduct(product);
                setShowProductMenu(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-100 text-left transition"
            >
              {product.icon.includes(".svg") ? (
                <img
                  src={product.icon}
                  alt={product.name}
                  className="w-5 h-5"
                />
              ) : (
                <span className="text-lg">{product.icon}</span>
              )}

              <span className="text-sm font-medium text-gray-700">
                {product.name}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductDropdown;
