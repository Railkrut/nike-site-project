import { sizes, requiredSizes } from './../data';

const AppSize = ({ selectedSize, onSizeSelect }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-xs font-bold">Select Size</span>
        <span className="text-xs font-bold text-neutral-500">Size Guide</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {sizes.map(size => {
          const isRequired = requiredSizes.includes(size);
          const isSelected = selectedSize === size;
          
          return (
            <div
              key={size}
              className={`
                flex justify-center py-2.5 border rounded-md text-xs font-medium cursor-pointer
                ${isRequired 
                  ? 'required text-select-border bg-gray-100' 
                  : `hover:border-black ${isSelected ? 'border-black bg-gray-50' : ''}`
                }
              `}
              onClick={() => !isRequired && onSizeSelect(size)}
            >
              {size}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AppSize;
