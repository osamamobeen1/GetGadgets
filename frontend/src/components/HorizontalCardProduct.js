import React, { useContext, useEffect, useRef, useState } from "react";
import fetchCategoryWiseProduct from "../helpers/fetchCategoryWiseProduct";
import displayINRCurrency from "../helpers/displayCurrency";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import addToCart from "../helpers/addToCart";
import Context from "../context";

const HorizontalCardProduct = ({ category, heading }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const loadingList = new Array(6).fill(null);

  const scrollElement = useRef();
  const { fetchUserAddToCart } = useContext(Context);

  const handleAddToCart = async (e, id) => {
    e.preventDefault(); // prevent navigating when button clicked
    await addToCart(e, id);
    fetchUserAddToCart();
  };

  const fetchData = async () => {
    setLoading(true);
    const categoryProduct = await fetchCategoryWiseProduct(category);
    setLoading(false);
    setData(categoryProduct?.data || []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const scrollRight = () => {
    scrollElement.current.scrollLeft += 320;
  };
  const scrollLeft = () => {
    scrollElement.current.scrollLeft -= 320;
  };

  return (
    <div className="container mx-auto px-4 my-10 relative">
      {/* Heading */}
      <h2 className="text-2xl font-semibold py-4 border-l-4 border-red-600 pl-3">
        {heading}
      </h2>

      {/* Scroll buttons */}
      <button
        className="bg-white shadow-lg rounded-full p-2 absolute -left-4 top-1/2 -translate-y-1/2 text-lg hidden md:flex items-center justify-center z-10 hover:bg-red-600 hover:text-white transition"
        onClick={scrollLeft}
      >
        <FaAngleLeft />
      </button>
      <button
        className="bg-white shadow-lg rounded-full p-2 absolute -right-4 top-1/2 -translate-y-1/2 text-lg hidden md:flex items-center justify-center z-10 hover:bg-red-600 hover:text-white transition"
        onClick={scrollRight}
      >
        <FaAngleRight />
      </button>

      {/* Scrollable products */}
      <div
        className="flex items-stretch gap-6 overflow-x-scroll scrollbar-none scroll-smooth"
        ref={scrollElement}
      >
        {loading
          ? loadingList.map((_, index) => (
              <div
                key={index}
                className="min-w-[300px] max-w-[300px] h-40 bg-white rounded-xl shadow-md flex"
              >
                <div className="bg-red-500 h-full w-32 animate-pulse rounded-l-xl" />
                <div className="p-4 flex-1 space-y-2">
                  <div className="h-5 bg-slate-200 rounded-full w-3/4 animate-pulse" />
                  <div className="h-4 bg-slate-200 rounded-full w-1/2 animate-pulse" />
                  <div className="flex gap-3">
                    <div className="h-5 bg-slate-200 rounded-full w-20 animate-pulse" />
                    <div className="h-5 bg-slate-200 rounded-full w-16 animate-pulse" />
                  </div>
                  <div className="h-8 bg-slate-200 rounded-full w-full animate-pulse" />
                </div>
              </div>
            ))
          : data.map((product) => (
              <div
                key={product?._id}
                className="group min-w-[300px] max-w-[300px] h-40 bg-white rounded-xl shadow-md hover:shadow-xl transition-all flex border border-gray-100"
              >
                {/* Image */}
                <Link
                  to={`/product/${product?._id}`}
                  className="bg-slate-100 h-full w-32 flex justify-center items-center overflow-hidden rounded-l-xl"
                >
                  <img
                    src={product.productImage[0]}
                    alt={product?.productName}
                    className="object-contain h-full p-2 transform group-hover:scale-110 transition duration-300"
                  />
                </Link>

                {/* Details */}
                <div className="p-3 flex flex-col justify-between flex-1">
                  <div>
                    <Link
                      to={`/product/${product?._id}`}
                      className="font-semibold text-base text-gray-800 line-clamp-1 hover:text-red-600 transition"
                    >
                      {product?.productName}
                    </Link>
                    <p className="text-sm text-gray-500 capitalize">
                      {product?.category}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-red-600 font-bold text-sm">
                        {displayINRCurrency(product?.sellingPrice)}
                      </p>
                      {product?.price > product?.sellingPrice && (
                        <p className="text-gray-400 line-through text-xs">
                          {displayINRCurrency(product?.price)}
                        </p>
                      )}
                    </div>

                    <button
                      className="mt-2 w-full text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-full font-medium transition shadow hover:shadow-md"
                      onClick={(e) => handleAddToCart(e, product?._id)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default HorizontalCardProduct;
