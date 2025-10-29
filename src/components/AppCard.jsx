import { useState } from "react";
import AppSize from "./AppSize";
import { products } from "./../data";

export default function AppCard() {
  const [currentProductId, setCurrentProductId] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = products.find((p) => p.id === currentProductId);

  const handleColorChange = (productId) => {
    setCurrentProductId(productId);
    setSelectedSize(null);
  };

  const handleAddToBag = () => {
    if (selectedSize) {
      alert(`Added to bag: ${product.name} - ${selectedSize}`);
      console.log("Added to cart:", { product, size: selectedSize });
    }
  };

  const handleFavoriteToggle = () => {
    setIsFavorite(!isFavorite);
  };

  if (!product) {
    return <div className="text-center py-8">Product not found</div>;
  }

  return (
    <div className="product-card flex flex-col items-center md:items-start justify-center xl:justify-start md:flex-row my-0 pt-10 pb-12 gap-6 xl:mx-auto mx-4 md:max-w-[1280px]">
      <div className="flex flex-col self-start mb-6 md:hidden">
        <h2 className="mb-1 text-xl font-bold">{product.name}</h2>
        <p className="mb-3 text-xs font-medium ">{product.type}</p>
        <span className="block text-xs font-medium">{product.price}</span>
      </div>
      <div className="white relative grid grid-cols-1 lg:grid-cols-2 gap-3 item-after">
        {product.imageUrl.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${product.name} view ${index + 1}`}
            className="w-[396px]"
          />
        ))}
      </div>
      <div className="flex flex-col max-w-96">
        <div className="hidden md:block mb-6">
          <h2 className="mb-1 text-xl font-bold">{product.name}</h2>
          <p className="mb-3 text-xs font-medium ">{product.type}</p>
          <span className="block text-xs font-medium">{product.price}</span>
        </div>
        <div className="flex gap-2 mb-6">
          {products.map((prod) => (
            <img
              key={prod.id}
              src={prod.thumb}
              alt={prod.color}
              className={`color-button w-13 rounded-sm cursor-pointer ${
                currentProductId === prod.id ? "chosen" : ""
              }`}
              onClick={() => handleColorChange(prod.id)}
            />
          ))}
        </div>

        <AppSize selectedSize={selectedSize} onSizeSelect={setSelectedSize} />

        <div className="flex flex-col gap-2 mb-6">
          <button
            onClick={handleAddToBag}
            className="add-to-bag-btn flex justify-center items-center w-full py-4 border border-neutral-black rounded-full bg-black text-xs text-white cursor-pointer"
          >
            Add to Bag
          </button>
          <button
            onClick={handleFavoriteToggle}
            className={`favorite-btn flex justify-center items-center w-full py-4 px- gap-1 border rounded-full cursor-pointer ${isFavorite ? 'border-black' : 'border-neutral-300'}`}
          >
            <span className="text-xs font-medium leading-none">Favorite</span>
            {isFavorite ? (
              <svg
                width="18"
                height="16"
                viewBox="0 0 18 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15.2185 1.95887C14.8354 1.57562 14.3806 1.2716 13.88 1.06418C13.3794 0.85676 12.8428 0.75 12.301 0.75C11.7591 0.75 11.2225 0.85676 10.722 1.06418C10.2214 1.2716 9.76654 1.57562 9.38347 1.95887L8.58847 2.75387L7.79347 1.95887C7.0197 1.1851 5.97024 0.750401 4.87597 0.750401C3.78169 0.750401 2.73224 1.1851 1.95847 1.95887C1.1847 2.73264 0.75 3.78209 0.75 4.87637C0.75 5.97064 1.1847 7.0201 1.95847 7.79387L2.75347 8.58887L8.58847 14.4239L14.4235 8.58887L15.2185 7.79387C15.6017 7.4108 15.9057 6.95598 16.1132 6.45539C16.3206 5.95479 16.4273 5.41823 16.4273 4.87637C16.4273 4.3345 16.3206 3.79795 16.1132 3.29735C15.9057 2.79676 15.6017 2.34194 15.2185 1.95887Z"
                  fill="black"
                  stroke="#111111"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            ) : (
              <svg
                width="18"
                height="16"
                viewBox="0 0 18 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15.2185 1.95887C14.8354 1.57562 14.3806 1.2716 13.88 1.06418C13.3794 0.85676 12.8428 0.75 12.301 0.75C11.7591 0.75 11.2225 0.85676 10.722 1.06418C10.2214 1.2716 9.76654 1.57562 9.38347 1.95887L8.58847 2.75387L7.79347 1.95887C7.0197 1.1851 5.97024 0.750401 4.87597 0.750401C3.78169 0.750401 2.73224 1.1851 1.95847 1.95887C1.1847 2.73264 0.75 3.78209 0.75 4.87637C0.75 5.97064 1.1847 7.0201 1.95847 7.79387L2.75347 8.58887L8.58847 14.4239L14.4235 8.58887L15.2185 7.79387C15.6017 7.4108 15.9057 6.95598 16.1132 6.45539C16.3206 5.95479 16.4273 5.41823 16.4273 4.87637C16.4273 4.3345 16.3206 3.79795 16.1132 3.29735C15.9057 2.79676 15.6017 2.34194 15.2185 1.95887V1.95887Z"
                  stroke="#111111"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
        <div>
          <span className="block text-xs font-bold mb-2">Shipping</span>
          <p className="text-xs font-medium mb-7">
            You'll see our shipping options at checkout.
          </p>
          <p className="text-xs font-medium mb-6">
            The radiance lives on in the Nike Air Force 1 '07, the b-ball icon
            that puts a fresh spin on what you know best: crisp leather, bold
            colors and the perfect amount of flash to make you shine.
          </p>
          <ul className="text-xs font-medium mb-7">
            <li>Shown: {product.color}</li>
            <li>Style: {product.style}</li>
          </ul>
          <a href="#" className="text-xs font-bold underline">
            View Product Details
          </a>
        </div>
      </div>
    </div>
  );
}
