import { useEffect, useState } from "react";
import axios from "axios";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import constantApi from "../constantApi";
import { useCart } from "../CartContext/CartContext";
import { DEFAULT_COMPANY_ID } from "../utils/companySelection";
import qurbaniFallback from "../assets/images/OurServices/qurabani.jpg";
import "./LandingProducts.css";

const getProductImageSrc = (image) => {
  if (!image) return qurbaniFallback;

  const trimmed = image.toString().trim();
  if (!trimmed) return qurbaniFallback;
  if (/^(https?:|data:)/i.test(trimmed)) return trimmed;

  const apiRoot = constantApi.baseUrl.replace(/\/api\/?$/, "");
  if (trimmed.startsWith("/")) return `${apiRoot}${trimmed}`;
  if (trimmed.startsWith("uploads/")) return `${apiRoot}/${trimmed}`;

  return `${constantApi.imageUrl}/${trimmed.replace(/^\/+/, "")}`;
};

const LandingProducts = () => {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);

      try {
        const res = await axios.post(
          `${constantApi.baseUrl}/item_location_master/charity/list/${DEFAULT_COMPANY_ID}`
        );
        const items = Array.isArray(res.data?.data) ? res.data.data : [];
        setProducts(items);
      } catch (err) {
        console.error("Error loading landing products:", err);
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const isCustomerLoggedIn =
    Boolean(localStorage.getItem("token")) &&
    Boolean(localStorage.getItem("customerDetails"));

  const handleQuantityChange = (productId, value) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(0, Number(value) || 0),
    }));
  };

  const handleBookNow = (product) => {
    if (!isCustomerLoggedIn) {
      navigate("/login");
      return;
    }

    const quantity = Math.max(1, Number(quantities[product.id]) || 1);
    addToCart(product, quantity);
    navigate("/cart");
  };

  if (isLoading) {
    return (
      <section className="landing-products">
        <p className="landing-products__loading">Loading products...</p>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section className="landing-products">
      <div className="landing-products__inner">
        <div className="landing-products__heading">
          <h2 className="landing-products__title">Products!</h2>
          <div className="landing-products__divider">
            <span className="landing-products__divider-line" />
            <span className="landing-products__divider-dot" />
            <span className="landing-products__divider-dot" />
            <span className="landing-products__divider-dot" />
            <span className="landing-products__divider-line" />
          </div>
        </div>

        <div className="landing-products__grid">
          {products.map((product) => {
            const price = Number(product.itemprice || 0);
            const department =
              product?.departname ||
              product?.item_department?.itemdeptname ||
              "Big Animal";

            return (
              <article
                key={product._id || product.id}
                className="landing-product-card"
              >
                <div className="landing-product-card__media">
                  <img
                    src={getProductImageSrc(product.item_image)}
                    alt={product.item_name}
                    className="landing-product-card__image"
                    onError={(e) => {
                      e.currentTarget.src = qurbaniFallback;
                    }}
                  />
                </div>

                <div className="landing-product-card__body">
                  <div className="landing-product-card__location">
                    <FaMapMarkerAlt className="landing-product-card__location-icon" />
                    <span>Odisha</span>
                  </div>

                  <h3 className="landing-product-card__name">
                    {product.item_name}
                  </h3>

                  <p className="landing-product-card__meta">
                    Per Share{" "}
                    <span className="landing-product-card__department">
                      {department}
                    </span>
                  </p>

                  <div className="landing-product-card__price">
                    <span className="landing-product-card__currency">₹</span>
                    <span className="landing-product-card__amount">
                      {Math.round(price)}
                    </span>
                  </div>

                  <div className="landing-product-card__actions">
                    {isCustomerLoggedIn && (
                      <input
                        type="number"
                        min="0"
                        value={quantities[product.id] ?? 1}
                        onChange={(e) =>
                          handleQuantityChange(product.id, e.target.value)
                        }
                        className="landing-product-card__quantity"
                        aria-label={`Shares for ${product.item_name}`}
                      />
                    )}

                    <button
                      type="button"
                      onClick={() => handleBookNow(product)}
                      className="landing-product-card__button"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LandingProducts;
