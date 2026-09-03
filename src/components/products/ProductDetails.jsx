import { useState } from "react";

const ProductDetails = ({ product }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock additional images
  const images = [product.image, product.image, product.image, product.image];

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Image Gallery */}
      <div>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-4">
          <img
            src={images[selectedImage]}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 bg-primary text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
              {product.badge}
            </span>
          )}
          {product.inStock && (
            <span className="absolute top-4 right-4 bg-green-500 text-white text-sm font-bold px-4 py-1.5 rounded-full shadow-lg">
              In Stock
            </span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-2">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`rounded-lg overflow-hidden border-2 transition-all ${
                selectedImage === index
                  ? "border-primary"
                  : "border-transparent"
              }`}
            >
              <img
                src={img}
                alt={`${product.name} view ${index + 1}`}
                className="w-full aspect-square object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-6">
        <div>
          <p className="text-primary font-semibold mb-2">{product.category}</p>
          <h1 className="text-4xl font-display font-bold">{product.name}</h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400">
                  {i < Math.floor(product.rating) ? "★" : "☆"}
                </span>
              ))}
              <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
          </div>
        </div>

        <div className="text-4xl font-bold gradient-text">
          ${product.price.toLocaleString()}
        </div>

        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          {product.description}
        </p>

        <div>
          <h3 className="font-semibold mb-3">Features</h3>
          <ul className="space-y-2">
            {product.features.map((feature, index) => (
              <li
                key={index}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-300"
              >
                <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-4">
          <button className="btn-primary flex-1 flex items-center justify-center gap-2">
            Add to Cart
          </button>
          <button className="btn-secondary flex-1">Buy Now</button>
        </div>

        <div className="border-t dark:border-gray-700 pt-6">
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span>✅ Free Shipping</span>
            <span>🔄 30-Day Returns</span>
            <span>🔒 Secure Checkout</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
