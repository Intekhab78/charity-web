import React, { useEffect, useState } from "react";
import constantApi from "../constantApi";
import axios from "axios";
import {
  DEFAULT_COMPANY_ID,
  DEFAULT_LOCATION_ID,
} from "../utils/companySelection";

const CategoryNavbar = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const companyId = DEFAULT_COMPANY_ID;
    const locationId = DEFAULT_LOCATION_ID;

    axios
      .post(
        `${constantApi.baseUrl}/item_department/list/${companyId}/${locationId}`
      )
      .then((res) => {
        setCategories(res.data.data || []);
        console.log(
          "response form the department is ------------",
          res.data.data
        );
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className="fixed w-full border-b bg-green-500 shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center space-x-6 text-sm font-medium py-3 overflow-x-auto scrollbar-hide">
          <li className="font-semibold text-black cursor-pointer">
            {/* Categories */}
          </li>

          {categories.map((cat) => (
            <li
              key={cat.id}
              className="relative cursor-pointer text-black hover:text-red-600 transition group whitespace-nowrap font-semibold"
            >
              {cat.itemdeptname}

              <div className="absolute bottom-0 left-0 w-full h-[3px] bg-red-600 hidden group-hover:block transition-all duration-200"></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CategoryNavbar;
