import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import constantApi from "../constantApi";
import { useCart } from "../CartContext/CartContext";
import SecondNavbar from "../components/SecondNavbar";
import Item from "../components/Items";
import ImageWithFallback from "../components/ImageWithFallback";
import SubFamily from "../Pages/subFamily";
import BookSpecs from "../Pages/BookSpec";
import { CompanyContext } from "../CompanyContext/CompanyContext";

const ProductDetails = () => {
  const { addToCart } = useCart();
  const params = useParams();
  const { company } = useContext(CompanyContext);
  const [product, setProduct] = useState(null);
  const BASE_URL = constantApi.baseUrl;

  // =====================
  // RELATED PRODUCTS LOGIC
  // =====================

  const [allProducts, setAllProducts] = useState([]);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    const companyId = company?.data?.id || 26;

    axios
      .post(`${BASE_URL}/item_location_master/charity/list/${companyId}`)
      .then((res) => {
        const data = Array.isArray(res.data?.data) ? res.data.data : [];
        setAllProducts(data);

        const selected = data.find((item) => String(item.id) === String(params.id));
        setProduct(selected || null);

        if (selected) {
          const rel = data
            .filter(
              (item) =>
                item.id !== selected.id &&
                item.family_master?.id === selected.family_master?.id
            )
            .slice(0, 4);

          setRelated(rel);
        }
      })
      .catch((error) => console.error("Error fetching product:", error));
  }, [params.id, company]);

  if (!product) {
    return <p>Loading...</p>;
  }
  const baseUrl = `${constantApi.imageUrl}/`;

  // const imageFilename = product.item_image.split("/").pop();
  // const imageUrl = `${baseUrl}${imageFilename}`;
  console.log("product image is", product.item_image);

  return (
    <>
      <div className="sticky -mt-4 -top-[6px] z-50 bg-white shadow mb-16">
        <SecondNavbar />
      </div>

      <div className="ml-16 mt-6">
        <SubFamily />{" "}
      </div>

      <div className=" flex  grid-cols-2 gap-4 p-6 mx-auto  z-0 -mt-2">
        {/* Product Image and Thumbnails */}
        <div className="left">
          {/* <div className="w-[90%] !h-[506px] bg-gray-100">
            <img
            src={`${baseUrl}${product.item_image}`}
            alt="Main"
            className="w-[90%] !h-[306px] flex object-fit rounded-lg shadow-md ml-5 z-10 items-center mx-auto align-centre ju"
          />
          </div> */}
          <div className="w-[90%] h-[410px] bg-gray-100 flex items-center justify-center mx-auto rounded-2xl ">
            <ImageWithFallback
              src={product.item_image ? `${baseUrl}${product.item_image}` : null}
              alt="Main"
              className="w-[75%] h-[240px] object-contain rounded-lg shadow-md"
            />
          </div>

          <div className="flex grid-cols-4 gap-5 mt-3 ml-2 justify-around">
            <ImageWithFallback
              src={product.item_image ? `${baseUrl}${product.item_image}` : null}
              alt="Thumb1"
              className="w-18 h-18 object-cover rounded-lg border cursor-pointer hover:scale-105 transition-transform"
            />
            <ImageWithFallback
              src={product.item_image ? `${baseUrl}${product.item_image}` : null}
              alt="Thumb2"
              className="w-18 h-18 object-cover rounded-lg border cursor-pointer hover:scale-105 transition-transform"
            />
            <ImageWithFallback
              src={product.item_image ? `${baseUrl}${product.item_image}` : null}
              alt="Thumb3"
              className="w-18 h-18 object-cover rounded-lg border cursor-pointer hover:scale-105 transition-transform"
            />
            <ImageWithFallback
              src={product.item_image ? `${baseUrl}${product.item_image}` : null}
              alt="Thumb4"
              className="w-18 h-18 object-cover rounded-lg border cursor-pointer hover:scale-105 transition-transform"
            />
          </div>
        </div>
        {/* description book */}
        <div className="h-[512px w-180   border-b-red-500  pt-6 pl-1 ">
          <div className="border-b-2">
            <h2 className="!text-[24px] font-medium mb-0 hover:text-red-400">
              {product.item_name}
            </h2>
            <p className="inline-block text-black-700 leading-none  p-2">
              by {product.itemdesclong}
            </p>
          </div>
          {/* <h3 className="font-extrabold pt-2">About Book:</h3>
          
          <p className="text-black-700 leading-normal text-base">
            {product.item_description}
          </p> */}
          {product.item_description && (
            <h3 className="font-extrabold pt-2">About Book:</h3>
          )}

          {product.item_description && (
            <p className="text-black-700 leading-normal text-base">
              {product.item_description}
              <div className="border-b-2 pt-3"></div>
            </p>
          )}

          <BookSpecs />
        </div>
        {/* Product Details */}

        <div className="h-[512px]  leading-normal pl-15 mt-6 ">
          <div class="flex gap-3   ">
            {/*  Hardcover (not selected)  */}
            <div class=" w-26 h-16 border border-gray-300 hover:!border-blue-600 hover:bg-blue-200 rounded-xl p-3 cursor-pointer flex justify-center flex-col items-center">
              <p class="text-sm text-gray-600">Hardcover</p>
              <p class="font-semibold text-gray-900">₹{product.itemprice}</p>
            </div>

            {/*  Paperback (selected state)  */}
            <div class="w-26 h-16 border hover:!border-blue-600 hover:bg-blue-200 rounded-xl p-3 cursor-pointer ring-1 !ring-blue-600 flex justify-center flex-col items-center">
              <p class="text-sm text-gray-600">Paperback</p>
              <p class="font-semibold text-gray-900">₹{product.itemprice}</p>
            </div>
          </div>
          <p className="text-gray-700 mb-0">{product.itemdesc}</p>

          <div className="space-y-2">
            <p className="text-gray-800 font-bold ">
              Availability: <span className="text-green-600">In Stock</span>
            </p>
            <p className="text-gray-800 font-semibold leading-none">
              Brand:{" "}
              <span className="text-gray-600">{product?.brand?.brandname}</span>
            </p>
            <p className="text-gray-800 font-bold">
              Category:{" "}
              <span className="text-gray-600">
                {product?.family_master?.itemfamname}
              </span>
            </p>
          </div>

          {/* Pricing Section */}
          <div className="flex items-baseline space-x-3 font-roboto mt-1">
            <p className="text-sm text-gray-900 ">₹</p>
            <p className="text-xl text-gray-900 font-bold">
              {product.itemprice}
            </p>
            <p className="text-base text-red-500 line-through ml-2 leading-none">
              ₹{product.itemlanprice}
            </p>
            <p className="text-gray-600">{product.description}</p>
          </div>

          {/* Size Selection */}
          <div className="mt-1">
            <h3 className="text-sm text-gray-800 uppercase leading-none  tracking-wide">
              Select Size
            </h3>
            <div className="flex gap-3">
              <label className="border border-gray-300 rounded-xl px-4 py-2 cursor-pointer shadow p-4 pb-0 hover:bg-gray-100">
                <input type="radio" name="size" className="hidden" />
                {product?.size_master?.itemsizename}
              </label>
            </div>
          </div>

          {/* Product Details Table */}

          <div className="mt-4 ">
            {/* <h3 className="text-xl font-semibold border-b pb-0 mb-0 text-gray-800"> */}
            <h3 className="text-xl font-semibold  pb-0 mb-0 text-gray-800">
              Product Details
            </h3>

            {/* <p className="w-auto text-gray-700 leading-none bg-gray-50 p-1 rounded-xl shadow-sm">
              {product.itemdesclong}
            </p> */}
            <p className="inline-block text-gray-700 leading-none bg-gray-50 p-2 rounded-xl shadow-sm">
              {product.itemdesclong}
            </p>
            <br></br>

            <div className="mt-3 inline-block bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <table className="table-auto text-left text-sm w-auto">
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <th className="px-5 py-3 font-medium text-gray-700 bg-gray-100">
                      Color
                    </th>
                    <td className="px-5 py-3 text-gray-800">
                      {product?.item_color?.itemcolname}
                    </td>
                  </tr>

                  <tr className="border-b hover:bg-gray-50">
                    <th className="px-5 py-3 font-medium text-gray-700 bg-gray-100">
                      Material
                    </th>
                    <td className="px-5 py-3 text-gray-800">Latex</td>
                  </tr>

                  <tr className="hover:bg-gray-50">
                    <th className="px-5 py-3 font-medium text-gray-700 bg-gray-100">
                      Weight
                    </th>
                    <td className="px-5 py-3 text-gray-800">
                      {product.itmwweight}gm
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="mt-2.5">
            <button
              onClick={() => addToCart(product)}
              className="text-centre !px-[50px] py-2 rounded-xl !bg-red-500 text-white border !border-red-500 shadow-md
             transition-all duration-300 hover:!bg-transparent hover:!text-red-500"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      <div className=" mt-9"></div>
      <div className="border border-t-2 mb-6"></div>

      {/* related products  */}
      <div className=" pb-16 px-4">
        <h2 className="text-2xl font-medium text-gray-800 uppercase mb-6">
          Related Products
        </h2>

        {/* <div className="grid grid-cols-1 md:grid-cols-4 gap-6"> */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {related.length === 0 && <p>No related products found.</p>}

          {related.map((item) => (
            <div
              key={item.id}
              className="relative bg-white shadow-md rounded-2xl border w-full h-[410px] flex flex-col overflow-hidden group"
            >
              {/* IMAGE + HOVER ACTIONS */}
              <div className="relative w-full h-[260px] flex items-center justify-center overflow-hidden bg-white rounded-t-2xl mb-4">
                <img
                  src={`${baseUrl}${item.item_image}`}
                  alt={item.item_name}
                  className="h-full w-full max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105 mb-1"
                />

                {/* Hover actions same as old design */}
                {/*bg-black*/}
                <div
                  className="absolute inset-0  bg-opacity-40 flex items-center 
            justify-center gap-2 opacity-0 group-hover:opacity-100 transition"
                >
                  <button
                    onClick={() => navigate(`/product/${item.id}`)}
                    className="text-white text-lg w-9 h-8 rounded-full bg-primary 
              flex items-center justify-center hover:bg-gray-800 transition"
                    title="View Product"
                  >
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </button>

                  <button
                    onClick={() => addToWishlist(item)}
                    className="text-white text-lg w-9 h-8 rounded-full bg-primary 
              flex items-center justify-center hover:bg-gray-800 transition"
                    title="Add to Wishlist"
                  >
                    <i className="fa-solid fa-heart"></i>
                  </button>
                </div>
              </div>

              {/* TEXT CONTENT */}
              <div className="pt-4 pb-3 px-4">
                <h4 className="text-gray-900 text-l font-medium mt-2 leading-tight text-center line-clamp-2 px-2 ">
                  {item.item_name}
                </h4>

                <div className="flex items-baseline mb-1 space-x-2">
                  <p className="text-red-500 text-lg font-bold text-center mt-2 mb-4">
                    ₹{item.itemprice}
                  </p>
                  <p className="text-sm text-gray-400 line-through">
                    ₹{item.itemlanprice}
                  </p>
                </div>

                {/* STAR RATING */}
                <div className="flex items-center">
                  <div className="flex gap-1 text-sm text-yellow-400">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                  <div className="text-xs text-gray-500 ml-3">(150)</div>
                </div>
              </div>

              {/* ADD TO CART BUTTON */}
              <button
                onClick={() => addToCart(item)}
                className="block w-full py-1 text-center text-white bg-primary border 
            border-primary rounded-b-2xl hover:bg-transparent hover:text-primary transition !mt-4 "
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
