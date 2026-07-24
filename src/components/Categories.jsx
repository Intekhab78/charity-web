
import { useEffect, useState } from "react";
import constantApi from "../constantApi";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  DEFAULT_COMPANY_ID,
  DEFAULT_LOCATION_ID,
} from "../utils/companySelection";
import sadqahFallback from "../assets/images/OurServices/sadqah2.jpg";
import qurbaniFallback from "../assets/images/OurServices/qurabani.jpg";
import aqeeqahFallback from "../assets/images/OurServices/aqiqah.jpg";

// 1. Accept 'currentCategory' as a prop here
function Categories({ currentCategory }) {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const ImageUrl = constantApi.imageUrl;

  const getCategoryDisplayName = (category) =>
    category?.deptname?.trim() || category?.itemdeptname?.trim() || "Unnamed";

  const getCategoryFallbackImage = (category) => {
    const normalizedName = getCategoryDisplayName(category).toLowerCase();

    switch (normalizedName) {
      case "sadqah":
      case "sadaqah":
        return sadqahFallback;
      case "qurbani":
        return qurbaniFallback;
      case "aqeeqah":
        return aqeeqahFallback;
      default:
        return sadqahFallback;
    }
  };

  const getCategoryImageSrc = (category) => {
    const imageName = (category?.dept_image || "").trim();

    if (!imageName) return getCategoryFallbackImage(category);
    if (/^https?:\/\//i.test(imageName)) return imageName;

    return `${ImageUrl}/${imageName.replace(/^\/+/, "")}`;
  };

  useEffect(() => {
    const companyId = DEFAULT_COMPANY_ID;
    const locationId = DEFAULT_LOCATION_ID;
    setIsLoading(true);

    axios
      .post(
        `${constantApi.baseUrl}/item_department/list/${companyId}/${locationId}`
      )
      .then((res) => {
        console.log(
          "API Response for department is :",
          { companyId, locationId },
          res.data.data
        );
        const nextCategories =
          res?.data?.success && Array.isArray(res.data.data) ? res.data.data : [];
        setCategories((prevCategories) =>
          nextCategories.length > 0 ? nextCategories : prevCategories
        );
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setCategories([]);
        setIsLoading(false);
      });
  }, []);

  const visibleCategories = categories.filter((category) => {
    if (!currentCategory) return true;

    const apiName = category.itemdeptname?.trim().toLowerCase();
    const hideName = currentCategory.trim().toLowerCase();

    return apiName !== hideName;
  });

  if (isLoading) {
    return (
      <div className="w-full flex items-center justify-center py-10">
        <p className="text-gray-600 text-lg font-semibold">
          Loading categories...
        </p>
      </div>
    );
  }

  if (visibleCategories.length === 0) {
    return (
      <div className="w-full flex items-center justify-center">
        <p className="text-red-600 text-lg font-semibold">
          Item category not available
        </p>
      </div>
    );
  }

  // const handleCategoryClick = (id) => {
  //   navigate(`/shop-by-category/${id}`);
  // };
  const handleCategoryClick = (category) => {
    // Normalize names to handle minor spelling and casing differences from the API.
    const categoryName = getCategoryDisplayName(category).toLowerCase();

    switch (categoryName) {
      case "aqeeqah":
        navigate("/Aqeeqah");
        break;
      case "sadqah":
      case "sadaqah":
        navigate("/Sadaqah");
        break;
      case "qurbani":
        navigate("/Qurbani");
        break;
      default:
        // Fallback if the name doesn't match exactly
        navigate(`/shop-by-category/${category.id}`);
        break;
    }
  };

  return (
    <div className="py-6 sm:py-8 bg-white mx-auto max-w-6xl px-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 group">
        {visibleCategories.map((category, index) => (
            // Moved key={index} here to the outermost wrapper
            <div key={index}>
              <p
                className="
                  relative text-center 
                  text-black text-3xl font-bold 
                  px-2 py-1 rounded-md 
                "
              >
                {getCategoryDisplayName(category)}
              </p>

              {/* <div
                onClick={() => handleCategoryClick(category.id)}
                className="
                  rounded-xl overflow-hidden 
                  shadow-md cursor-pointer border border-gray-200
                  hover:shadow-lg transition-all duration-300  
                "
              > */}
              {/* // Change this line in your map function: */}
              <div
                onClick={() => handleCategoryClick(category)} // Pass the whole object here
                className="rounded-xl overflow-hidden shadow-md cursor-pointer ..."
              >
                <div className="group w-58 md:w-125 h-40 md:h-59 flex items-center justify-center overflow-hidden">
                  <img
                    src={getCategoryImageSrc(category)}
                    alt={getCategoryDisplayName(category)}
                    className="
                        w-full
                        max-h-full
                        h-full
                        object-cover
                        transition-all duration-300
                        group-hover:brightness-75
                      "
                    onError={(e) => {
                      e.currentTarget.src = getCategoryFallbackImage(category);
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Categories;
