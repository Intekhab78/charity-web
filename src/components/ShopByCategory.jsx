import { useEffect, useState } from "react";
import constantApi from "../constantApi";
import axios from "axios";
import { useCart } from "../CartContext/CartContext";
import { Link } from "react-router-dom";
import Select from "react-select";
import { motion } from "framer-motion";
import ImageWithFallback from "./ImageWithFallback";
// import SecondNavbar from "./SecondNavbar";
import PriceSlider from "../Pages/pricesSlider";
import SubFamily from "../Pages/subFamily";
import { useParams } from "react-router-dom";
import { DEFAULT_COMPANY_ID, DEFAULT_LOCATION_ID } from "../utils/companySelection";

function ShopByCategory() {
  const [categories, setCategories] = useState([]);
  const [filterCategories, setFilterCategories] = useState([]);

  const [brands, setBrands] = useState([]);
  const [sizes, setSizes] = useState([]);

  const params = useParams();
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

  const fetchData = async () => {
    try {
      const response = await axios.post(
        `${constantApi.baseUrl}/item_location_master/charity/list/${DEFAULT_COMPANY_ID}`
      );

      const items = Array.isArray(response.data?.data) ? response.data.data : [];

      const normalize = (v) =>
        (v || "")
          .toString()
          .trim()
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9\-]/g, "");

      console.log("ShopByCategory params.id:", params.id);
      console.log("ShopByCategory items count:", items.length);

      const filteredDeprtmentData = items.filter((item) => {
        const departname = item.departname;
        const deptObj = item.item_department || {};
        const candidates = [
          departname,
          deptObj.itemdeptname,
          deptObj.id,
          item.item_department?.id,
        ];

        const normParams = normalize(params.id);
        return candidates.some((c) => normalize(c) === normParams);
      });

      console.log("filteredDeprtmentData count:", filteredDeprtmentData.length);

      // console.log("filteredDeprtmentData----------", filteredDeprtmentData);

      // Ensure filterCategories is an array
      const selectedCategories = Array.isArray(filterCategories)
        ? filterCategories
        : [filterCategories];

      if (selectedCategories.length === 0) {
        setProducts(filteredDeprtmentData);
      } else {
        const filterData = filteredDeprtmentData.filter((category) =>
          selectedCategories.includes(category.item_department.id)
        );
        setProducts(filterData);
        console.log("filterData", filterData);
      }
      setIsLoadingProducts(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setProducts([]);
      setIsLoadingProducts(false);
    }
  };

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

  const handleCategoryChange = (selectedOptions) => {
    setFilterCategories(selectedOptions.map((option) => option.value));
  };

  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.itemdeptname,
  }));

  return (
    <>
      <div className="sticky -mt-4 -top-[6px] z-50 bg-white shadow ">
        <SecondNavbar />
      </div>
      {/* <div className=" mx-auto px-4 w-full">
  <div className="container grid md:grid-cols-4 grid-cols-2 gap-6 pt-16 pb-16 items-start w-full"> */}
      <div className="w-full px-4">
        <div className="grid md:grid-cols-4 grid-cols-2 gap-6 pt-16 pb-16 items-start w-full">
          {/* <!-- ./sidebar --> */}
          {/* <div class="col-span-1 bg-white px-4 pb-6 shadow rounded overflow-hiddenb hidden md:block"> */}
          <div className="col-span-1 bg-white px-5 pb-6 shadow rounded-2xl hidden md:block h-screen sticky top-0 overflow-y-auto">
            <div className=" divide-gray-200 space-y-1 ">
              {/* <div class="divide-y divide-gray-200 space-y-1 "> */}
              <div>
                <SubFamily />
              </div>

              {/* categories */}
              <div className="">
                <h3 className="text-sm text-black-800 mb-3 Capitalize !font-bold transition-transform transform tracking-wide">
                  Categories
                </h3>
                <Select
                  options={categoryOptions}
                  isMulti
                  onChange={handleCategoryChange}
                  value={categoryOptions.filter((option) =>
                    filterCategories.includes(option.value)
                  )}
                  placeholder="Select categories..."
                  className="text-black-600 "
                />
              </div>

              <div className="pt-4 tracking-wide">
                <h3 className="text-sm text-black-800 mb-3 Capitalize !font-bold tracking-wide">
                  Brands
                </h3>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <div key={brand.id} className="flex items-center">
                      <input
                        type="checkbox"
                        name={`brand-${brand.id}`}
                        id={`brand-${brand.id}`}
                        className="text-primary focus:ring-0 rounded-sm cursor-pointer"
                      />
                      <label
                        htmlFor={`brand-${brand.id}`}
                        className="text-black-600 ml-3 cursor-pointer text-sm"
                      >
                        {brand.brandname}
                      </label>
                      {/* <div className="ml-auto text-gray-600 text-sm">
                      ({brand.count})
                    </div> */}
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-6">
                <PriceSlider />
              </div>

              <div className="pt-4">
                <h3 className="text-sm text-gray-800 mb-3 Capitalize !font-bold tracking-wide">
                  Size
                </h3>
                <div className="flex items-center gap-2">
                  {sizes.map((size) => (
                    <div key={size} className="size-selector">
                      <input
                        type="radio"
                        name="size"
                        id={`size-${size}`}
                        className="hidden"
                      />
                      <label
                        htmlFor={`size-${size}`}
                        className="text-xs border border-gray-200 rounded-sm h-6 w-6 flex items-center justify-center cursor-pointer shadow-sm text-gray-600"
                      >
                        {size.itemsizename}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 tracking-wide">
                <h3 className="text-sm text-black-800 mb-3 Capitalize !font-bold tracking-wide">
                  Deals & Discount
                </h3>
                <div className="space-y-2 text-sm text-black-1000">
                  <div className="hover:text-red-500 cursor-pointer">
                    All Discounts
                  </div>
                  <div className="hover:text-red-500 cursor-pointer">
                    Today's Deals
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- products --> */}

          <div className="col-span-3">
            <div className="grid md:grid-cols-4 grid-cols-2 gap-6 ">
              {isLoadingProducts ? (
                <p className="text-center text-gray-600 font-semibold text-lg w-full col-span-4">Loading...</p>
              ) : products.length === 0 ? (
                <p className="text-center text-red-600 font-semibold text-lg w-full col-span-4">
                  No charity item available
                </p>
              ) : (
                products.map((product, index) => (
                  <motion.div
                    whileHover={{ y: -4 }}
                    key={index}
                    className="bg-white shadow rounded-2xl overflow-hidden group flex flex-col"
                  >
                    {/* IMAGE */}
                    <div className="relative w-full h-[220px] flex items-center justify-center overflow-hidden bg-white rounded-t-2xl mb-4">
                      <Link to={`/items/${product.id}`}>
                        <ImageWithFallback
                          src={product.item_image ? `${baseUrl}${product.item_image}` : null}
                          alt={product.item_name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                    </div>

                    {/* DETAILS */}
                    <div className="flex-1">
                      <div className="pt-0 pb-2 px-4">
                        <Link
                          to={`/items/${product.id}`}
                          className="font-medium text-xl mb-2 text-gray-800 hover:text-primary transition"
                        >
                          {product.item_name}
                        </Link>

                        <div className="flex items-baseline mb-1 space-x-2">
                          <p className="text-xl text-primary font-semibold">
                            Rs {product.itemprice}
                          </p>
                        </div>

                        <div className="text-xs text-gray-500">
                          {product.itemlanprice}
                        </div>
                      </div>
                    </div>

                    {/* ADD TO CART BUTTON */}
                    <button
                      onClick={() => addToCart(product)}
                      className="mt-auto block w-full py-2 text-center text-white bg-primary border border-primary 
                     rounded-b-2xl hover:bg-transparent hover:text-primary transition"
                    >
                      Add to Cart
                    </button>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ShopByCategory;
