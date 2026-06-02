import { useContext, useEffect, useState } from "react";
import constantApi from "../constantApi";
import axios from "axios";
import { useCart } from "../CartContext/CartContext";
import { Link } from "react-router-dom";
import Select from "react-select";
import { motion } from "framer-motion";
import SecondNavbar from "../components/SecondNavbar";
import PriceSlider from "../Pages/pricesSlider";
import SubFamily from "../Pages/subFamily";
import { DEFAULT_COMPANY_ID, DEFAULT_LOCATION_ID } from "../utils/companySelection";

function Shop() {
  const [categories, setCategories] = useState([]);
  const [filterCategories, setFilterCategories] = useState([]);

  const [brands, setBrands] = useState([]);
  const [sizes, setSizes] = useState([]);
  const BASE_URL = constantApi.baseUrl; // Update with your backend URL

  useEffect(() => {
    axios
      .post(
        `${constantApi.baseUrl}/item_department/list/${DEFAULT_COMPANY_ID}/${DEFAULT_LOCATION_ID}`
      )
      .then((res) => {
        setCategories(Array.isArray(res.data.data) ? res.data.data : []);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  const handleCategory = (id) => {
    setFilterCategories((prev) => {
      if (prev.includes(id)) {
        return prev.filter((categoryId) => categoryId !== id);
      } else {
        return [...prev, id];
      }
    });
  };
  //////////////////////
  const getStockBadge = (stock) => {
    if (stock === 0) return { label: "Sold Out", color: "bg-red-600" };
    if (stock <= 5) return { label: `${stock} left`, color: "bg-orange-500" };
    return { label: `In Stock (${stock})`, color: "bg-green-600" };
  };

  // Fetch products
  const fetchData = async () => {
    try {
      const res = await axios.post(
        `${constantApi.baseUrl}/item_location_master/charity/list/${DEFAULT_COMPANY_ID}`
      );

      console.log(
        "res is item_location_master/charity/list----------------",
        res.data
      );

      const items = Array.isArray(res.data?.data) ? res.data.data : [];
      console.log("Shop fetched items:", items.length);
      setProducts(items);
      setIsLoadingProducts(false);
    } catch (err) {
      console.error("Error fetching products", err);
      setProducts([]);
      setIsLoadingProducts(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  const fetchBrand = async () => {
    try {
      const response = await axios.post(`${constantApi.baseUrl}/brand/list`);
      setBrands(response.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const fetchSize = async () => {
    try {
      const response = await axios.post(
        `${constantApi.baseUrl}/size_master/list`
      );
      // console.log("response is size ", response.data.data);
      setSizes(response.data.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    fetchBrand();
    fetchSize();
  }, [filterCategories]);

  const baseUrl = `${constantApi.imageUrl}/`;
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);

  const handleAddToCartWithToast = (product) => {
    addToCart(product);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleCategoryChange = (selectedOptions) => {
    setFilterCategories(selectedOptions.map((option) => option.value));
  };

  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.itemdeptname,
  }));

  return (
    <>
      {/* Toast Notification */}
      {showToast && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
          <span className="font-semibold">Added to cart</span>
        </motion.div>
      )}

      <div className="sticky -mt-4 -top-[6px] z-50 bg-white shadow ">
        <SecondNavbar />
      </div>

      <div className="grid md:grid-cols-4 grid-cols-2 gap-6 pt-16 pb-16 items-start w-full">


        {/* <!-- products --> */}

        <div className="col-span-3">
          <div className="flex flex-wrap justify-left gap-y-8 gap-4">
            {isLoadingProducts ? (
              <p className="text-center text-gray-600 font-semibold text-lg w-full">Loading charity items...</p>
            ) : products.length < 1 ? (
              <p className="text-center text-red-600 font-semibold text-lg w-full">
                No charity item available
              </p>
            ) : (
              products.map((product, index) => {
                const isOutOfStock =
                  Number(
                    product.stock || product.remaining_stock || 0
                  ) === 0;

                const badge = getStockBadge(
                  Number(product.stock || product.remaining_stock || 0)
                );

                return (
                  <motion.div
                    key={product.id || index}
                    className="relative z-0 bg-white shadow-md rounded-2xl border w-full h-[350px] max-w-4xl mx-auto flex flex-row overflow-hidden group p-6 gap-8"
                  >
                    {/* LEFT: ROUNDED IMAGE */}
                    <div className="relative w-80 h-80 flex-shrink-0">
                      {/* Rounded Image Container */}
                      <div className="relative w-[440px]  h-full  rounded-4xl overflow-hidden bg-gray-100 flex items-center justify-center shadow-lg border-4 border-gray-200 ">
                        {product.item_image ? (
                          <img
                            src={`${baseUrl}${product.item_image}`}
                            alt={product.item_name}
                            className="w-full  max-w-3xl h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        ) : (
                          <div className="text-gray-400 text-sm">
                            No image
                          </div>
                        )}
                      </div>
                    </div>

                    {/* RIGHT: PRODUCT DETAILS */}
                    <div className="flex-1 flex flex-col justify-between pl-30">
                      <div>
                        <span
                          className={`absolute top-28 left-124 px-2 py-1 pt-28 rounded-full text-xs font-semibold text-white ${badge.color}`}
                        >
                          {badge.label}
                        </span>

                        {/* PRODUCT NAME */}
                        <Link to={`/items/${product.id}`}>
                          <h2 className="text-2xl font-bold text-gray-900 mb-3 pt-32">
                            {product.item_name}
                          </h2>
                        </Link>

                        {/* AUTHOR */}
                        {product.author && (
                          <p className="text-gray-600 text-base mb-4">
                            {product.author}
                          </p>
                        )}

                        {/* PRICE */}
                        <div className="mb-6">
                          <p className="text-red-500 text-3xl font-bold">
                            Rs. {product.itemprice || "0.00"}
                          </p>
                        </div>

                      </div>

                      {/* BOOK NOW BUTTON */}
                      <div className="mt-auto">
                        <button
                          disabled={isOutOfStock}
                          onClick={() => handleAddToCartWithToast(product)}
                          className="w-[60%] py-4  text-lg font-semibold rounded-lg transition-all duration-300 block cursor-pointer border-none outline-none"
                          style={{
                            backgroundColor: isOutOfStock ? '#d1d5db' : '#c28b5a',
                            color: isOutOfStock ? '#6b7280' : '#ffffff',
                            cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                            boxShadow: isOutOfStock ? 'none' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                          }}
                          onMouseEnter={(e) => {
                            if (!isOutOfStock) {
                              e.target.style.backgroundColor = '#a6754a';
                              e.target.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isOutOfStock) {
                              e.target.style.backgroundColor = '#c28b5a';
                              e.target.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                            }
                          }}
                        >
                          {isOutOfStock ? "Unavailable" : "Book Now"}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        </div>
      </div>
      {/* </div> */}
    </>
  );
}

export default Shop;
