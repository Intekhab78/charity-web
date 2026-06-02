import React, { useEffect, useMemo, useState, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useCart } from "../CartContext/CartContext";
import constantApi from "../constantApi";
import img1 from "../assets/images/orangebac.png";
import "./slider.css";
import { CompanyContext } from "../CompanyContext/CompanyContext";
import { motion } from "framer-motion";
import { FaHeart, FaSearch } from "react-icons/fa";
import ImageWithFallback from "./ImageWithFallback";


export default function NewArrivals({ departmentName }) {
  const baseUrl = `${constantApi.imageUrl}/`;
  const { addToCart } = useCart();
  const { company } = useContext(CompanyContext);

  const [clickedButtonId, setClickedButtonId] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const { categoryId } = useParams();

  // Pagination + Search + Filters
  const [currentPageByCategory, setCurrentPageByCategory] = useState({});
  const [perPage] = useState(10);
  const [globalSearch, setGlobalSearch] = useState("");
  const [sidebarFilters, setSidebarFilters] = useState({
    priceMin: "",
    priceMax: "",
    stock: "all",
    author: "",
    brand: "",
  });

  const [sortByByCategory, setSortByByCategory] = useState({});

  const getProductImageSrc = (image) => {
    if (!image) return null;
    const trimmed = image.toString().trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("http") || trimmed.startsWith("data:")) {
      return trimmed;
    }
    if (trimmed.startsWith("/")) {
      return `${constantApi.baseUrl.replace(/\/api$/, "")}${trimmed}`;
    }
    if (trimmed.startsWith("uploads/")) {
      return `${constantApi.baseUrl.replace(/\/api$/, "")}/${trimmed}`;
    }
    return `${baseUrl}${trimmed}`;
  };

  // Fetch products
  const fetchData = async () => {
    try {
      const companyId = company?.data?.id || 26;
      const res = await axios.post(
        `${constantApi.baseUrl}/item_location_master/charity/list/${companyId}`
      );

      console.log(
        "res is item_location_master/charity/list----------------",
        res.data
      );
      const items = Array.isArray(res.data?.data) ? res.data.data : [];
      const normalizedDepartmentName = departmentName?.trim().toLowerCase();
      const filteredItems = normalizedDepartmentName
        ? items.filter((item) => {
            const itemDepartmentName =
              item?.departname || item?.item_department?.itemdeptname || "";
            return (
              itemDepartmentName.trim().toLowerCase() ===
              normalizedDepartmentName
            );
          })
        : items;
      console.log("Fetched items count:", items.length);
      setProducts(filteredItems);
      setIsLoadingProducts(false);
    } catch (err) {
      console.error("Error fetching products", err);
      setProducts([]);
      setIsLoadingProducts(false);
    }
  };

  useEffect(() => {
    console.log("compnay is --------", company);
    fetchData();
  }, [categoryId, company, departmentName]);

  const [subFamilies, setSubFamilies] = useState([]);

  const fetchSubFamilies = async () => {
    try {
      const res = await axios.post(
        `${constantApi.baseUrl}/sub_family_master/list`
      );
      setSubFamilies(res.data.data || []);
    } catch (err) {
      console.error("Error loading subfamilies", err);
    }
  };

  useEffect(() => {
    fetchSubFamilies();
  }, []);

  // Category name (based on subfamily)
  const getCategoryName = (product) => {
    const id = Number(product.subfamliy);
    if (!id) {
      return (
        product?.departname ||
        product?.item_department?.itemdeptname ||
        "Uncategorized"
      );
    }

    const match = subFamilies.find((s) => Number(s.id) === id);
    return match ? match.itemsfamname : `SubFamily-${id}`;
  };

  // Stock badgead
  const getStockBadge = (stock) => {
    if (stock === 0) return { label: "Sold Out", color: "bg-red-600" };
    if (stock <= 5) return { label: `${stock} left`, color: "bg-orange-500" };
    return { label: `In Stock (${stock})`, color: "bg-green-600" };
  };

  // Group by Sub-Department
  const groupedProducts = useMemo(() => {
    return products.reduce((acc, p) => {
      const cat = getCategoryName(p);
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(p);
      return acc;
    }, {});
  }, [products]);

  // Filtering + Sorting + Pagination
  const getDisplayProductsForCategory = (category) => {
    const list = groupedProducts[category] || [];

    // Search
    const search = globalSearch.trim().toLowerCase();

    // Filters
    const priceMin = parseFloat(sidebarFilters.priceMin || 0) || 0;
    const priceMax =
      parseFloat(sidebarFilters.priceMax || Infinity) || Infinity;
    const stockFilter = sidebarFilters.stock;
    const authorFilter = sidebarFilters.author.trim().toLowerCase();
    const brandFilter = sidebarFilters.brand.trim().toLowerCase();

    let filtered = list.filter((p) => {
      const price = parseFloat(p.itemprice) || 0;
      const stock = Number(p.stock || p.remaining_stock || 0);

      if (price < priceMin) return false;
      if (price > priceMax) return false;

      if (stockFilter === "in" && stock === 0) return false;
      if (stockFilter === "low" && !(stock > 0 && stock <= 5)) return false;
      if (stockFilter === "out" && stock !== 0) return false;

      if (authorFilter) {
        const hay = (p.author || p.itemdesclong || "").toLowerCase();
        if (!hay.includes(authorFilter)) return false;
      }

      if (brandFilter) {
        const brand = p.brandname || p.brand?.name || p.company?.compdesc || "";
        if (!String(brand).toLowerCase().includes(brandFilter)) return false;
      }

      if (search) {
        const hay =
          `${p.item_name} ${p.itemdesc} ${p.author} ${p.brandname}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }

      return true;
    });

    // Sorting
    const sortKey = sortByByCategory[category] || "alpha-asc";
    filtered = [...filtered];

    switch (sortKey) {
      case "alpha-asc":
        filtered.sort((a, b) =>
          (a.item_name || "").localeCompare(b.item_name || "")
        );
        break;
      case "alpha-desc":
        filtered.sort((a, b) =>
          (b.item_name || "").localeCompare(a.item_name || "")
        );
        break;
      case "price-asc":
        filtered.sort(
          (a, b) =>
            (parseFloat(a.itemprice) || 0) - (parseFloat(b.itemprice) || 0)
        );
        break;
      case "price-desc":
        filtered.sort(
          (a, b) =>
            (parseFloat(b.itemprice) || 0) - (parseFloat(a.itemprice) || 0)
        );
        break;
    }

    // Pagination
    const page = currentPageByCategory[category] || 1;
    const start = (page - 1) * perPage;
    const end = start + perPage;

    return {
      allCount: filtered.length,
      pages: Math.max(1, Math.ceil(filtered.length / perPage)),
      page,
      items: filtered.slice(start, end),
    };
  };

  const setPageForCategory = (category, page) => {
    setCurrentPageByCategory((prev) => ({ ...prev, [category]: page }));
  };
  const [showPopup, setShowPopup] = useState(false);

  // Reset pagination on filter/search change
  useEffect(() => {
    setCurrentPageByCategory({});
  }, [globalSearch, sidebarFilters, sortByByCategory, products]);


  const handleAddToCart = (product, productId) => {
    console.log(product)
    if (!productId) {
      addToCart(product);
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
      return;
    }
    addToCart(product);
    setClickedButtonId(productId);
    setShowToast(true);
    setTimeout(() => {
      setClickedButtonId(null);
      setShowToast(false);
    }, 200);

  };

  const handleAddToCartWithToast = (product) => {
    addToCart(product);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // ---------------------------------------
  // RENDER
  // ---------------------------------------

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

      <div className="w-full px-4 pb-16">


        {/* <h2 className="text-2xl font-medium text-gray-800 uppercase mb-6">
        Top New sdfsArrivals
      </h2> */}

        <div className="flex gap-6">
          {/* SIDEBAR */}
          <aside className="w-64 hidden lg:block">
            <div className="bg-white border rounded-xl p-4 shadow-sm sticky top-4">
              <h4 className="font-semibold mb-3 ">Filters</h4>

              {/* Price Min */}
              <label className="block text-sm mb-1">Price min</label>
              <input
                type="number"
                value={sidebarFilters.priceMin}
                onChange={(e) =>
                  setSidebarFilters((s) => ({
                    ...s,
                    priceMin: e.target.value,
                  }))
                }
                className="w-full border rounded px-2 py-1 mb-2 text-sm"
              />

              {/* Price Max */}
              <label className="block text-sm mb-1">Price max</label>
              <input
                type="number"
                value={sidebarFilters.priceMax}
                onChange={(e) =>
                  setSidebarFilters((s) => ({
                    ...s,
                    priceMax: e.target.value,
                  }))
                }
                className="w-full border rounded px-2 py-1 mb-2 text-sm"
              />

              {/* Stock Filter */}
              <label className="block text-sm mb-1">Stock</label>
              <select
                value={sidebarFilters.stock}
                onChange={(e) =>
                  setSidebarFilters((s) => ({
                    ...s,
                    stock: e.target.value,
                  }))
                }
                className="w-full border rounded px-2 py-1 mb-2 text-sm"
              >
                <option value="all">All</option>
                <option value="in">In Stock</option>
                <option value="low">Low Stock (≤5)</option>
                <option value="out">Out of Stock</option>
              </select>

              {/* Author */}
              <label className="block text-sm mb-1">Author</label>
              <input
                type="text"
                value={sidebarFilters.author}
                onChange={(e) =>
                  setSidebarFilters((s) => ({
                    ...s,
                    author: e.target.value,
                  }))
                }
                className="w-full border rounded px-2 py-1 mb-2 text-sm"
              />

              {/* Brand */}
              <label className="block text-sm mb-1">Brand / Company</label>
              <input
                type="text"
                value={sidebarFilters.brand}
                onChange={(e) =>
                  setSidebarFilters((s) => ({
                    ...s,
                    brand: e.target.value,
                  }))
                }
                className="w-full border rounded px-2 py-1 mb-3 text-sm"
              />

              {/* Reset */}
              <button
                onClick={() =>
                  setSidebarFilters({
                    priceMin: "",
                    priceMax: "",
                    stock: "all",
                    author: "",
                    brand: "",
                  })
                }
                className="w-full py-2 rounded bg-gray-100 text-sm"
              >
                Reset Filters
              </button>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1">


            {/* CATEGORY SECTIONS */}
            <div className="space-y-12">
              {isLoadingProducts ? (
                <p className="text-center text-gray-600 font-semibold text-lg">Loading charity items...</p>
              ) : products.length < 1 ? (
                <p className="text-center text-red-600 font-semibold text-lg">
                  No charity item available
                </p>
              ) : (
                Object.keys(groupedProducts).map((category) => {
                  const { allCount, pages, page, items } =
                    getDisplayProductsForCategory(category);
                  {/* .filter((category) => category !== "Aqeeqah"); */ }
                  const sortVal = sortByByCategory[category] || "alpha-asc";

                  return (
                    <section key={category}>
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div>

                        </div>

                      </div>

                      {/* Always show product grid */}
                      <div className="grid grid-cols-2 gap-6">
                        {/* <div className="flex flex-wrap justify-left gap-y-8 gap-4"> */}
                        {items.map((product, index) => {
                          const rawStock =
                            product.stock ?? product.remaining_stock;
                          const hasStockInfo = rawStock !== undefined && rawStock !== null;
                          const stockValue = hasStockInfo ? Number(rawStock) : 1;
                          const isOutOfStock = hasStockInfo ? stockValue === 0 : false;

                          const badge = hasStockInfo
                            ? getStockBadge(stockValue)
                            : { label: "Available", color: "bg-green-600" };

                          const imageSrc = getProductImageSrc(product.item_image);

                          return (

                            <motion.div
                              key={product.id ?? index}
                              whileHover={{ y: -4 }}
                              // style={{ backgroundImage:`url(${img1})`}}
                              style={{
                                backgroundImage: `url(${img1})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat",
                              }}
                              className="relative bg-white shadow-md rounded-2xl border w-full   flex flex-row overflow-hidden group p-6 gap-6"
                            >
                              {showPopup && (
                                <div className="fixed top-6 right-6 z-[9999]">
                                  <div className="bg-green-600 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-slide-in">
                                    <i className="fa-solid fa-circle-check"></i>
                                    <span className="text-sm font-medium">
                                      Item added to cart
                                    </span>
                                  </div>
                                </div>
                              )}
                              {/* LEFT: ROUNDED IMAGE */}
                              <div className="relative w-85 h-48 flex-shrink-0">


                                {/* Rounded Image Container */}
                                <div className="relative w-full h-full rounded-2xl overflow-hidden bg-gray-100 flex items-center justify-center shadow-lg border-4 border-gray-200">
                                  <ImageWithFallback
                                    src={imageSrc}
                                    alt={product.item_name}
                                    className="w-full object-cover transition-transform duration-300 group-hover:scale-110"
                                  />
                                </div>
                              </div>

                              {/* RIGHT: PRODUCT DETAILS */}
                              <div className="flex-1 flex flex-col justify-between">
                                <div>
                                  <span
                                    className={`absolute mt-6   px-2 py-2 rounded-full text-xs font-semibold text-white ${badge.color} z-20`}
                                  >
                                    {badge.label}
                                  </span>
                                  {/* PRODUCT NAME */}
                                  {/* <Link to={`/items/${product.id}`}>
                                </Link> */}
                                  <h2 className="text-2xl font-bold text-gray-900 mb-0 line-clamp-2 mt-12 pt-4">
                                    {product.item_name}
                                  </h2>

                                  {/* AUTHOR */}
                                  {product.author && (
                                    <p className="text-gray-600 text-sm mb-3 line-clamp-1">
                                      {product.author}
                                    </p>
                                  )}

                                  {/* PRICE */}
                                  <div className="mb-0 mt-2">
                                    <p className="text-red-500 text-2xl font-bold">
                                      $ {product.itemprice || "0.00"}
                                    </p>
                                  </div>
                                </div>

                                {/* BOOK NOW BUTTON */}
                                <div className="mt-auto">
                                  <button
                                    disabled={isOutOfStock}
                                    onClick={() => handleAddToCartWithToast(product)}
                                    className="w-full py-3 text-base font-semibold rounded-lg transition-all duration-300 block cursor-pointer border-none outline-none"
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
                        })}
                      </div>

                      {/* Pagination */}
                      {pages > 1 && (
                        <div className="flex items-center justify-center gap-2 mt-6">
                          <button
                            onClick={() =>
                              setPageForCategory(category, Math.max(1, page - 1))
                            }
                            className="px-3 py-1 border  rounded-xl shadow p-4"
                            disabled={page === 1}
                          >
                            Prev
                          </button>

                          <span className="px-3 py-1 border rounded-xl shadow p-4 text-sm">
                            Page {page} of {pages}
                          </span>

                          <button
                            onClick={() =>
                              setPageForCategory(
                                category,
                                Math.min(pages, page + 1)
                              )
                            }
                            className="px-3 py-1 border rounded-xl shadow p-4"
                            disabled={page === pages}
                          >
                            Next
                          </button>
                        </div>
                      )}

                    </section>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
