import React, { useState } from "react";
import { Range } from "react-range";


const PriceSlider = () => {
  const MIN = 49;
  const MAX = 20000;

  const [values, setValues] = useState([MIN, MAX]);

  return (
    <div className="w-full px-2">
      <h3 className="text-sm text-gray-800 !font-bold mb-2">Price</h3>

      <p className="text-gray-700 mb-3">
        ₹{values[0].toLocaleString()} – ₹{values[1].toLocaleString()}+
      </p>
        <div className="flex flex-row ">
      <Range className=""
        step={100}
        min={MIN}
        max={MAX}
        values={values}
        onChange={(val) => setValues(val)}
        renderTrack={({ props, children }) => (
          <div
            {...props}
            className="w-[70%] h-1 bg-blue-300 rounded-md "
          >
            {children}
          </div>
        )}
        renderThumb={({ props }) => (
          <div
            {...props}
            className="
              w-6 h-6 bg-white border-4 border-blue-600 rounded-full 
              shadow-md flex items-center justify-center 
            "
          >
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
          </div>
        )}
      />

      {/* GO BUTTON */}
      <button
        className="
           px-4 py-1 border rounded-full  ml-6 !-mt-3
          hover:bg-gray-100 transition text-gray-700 
        "
      >
        Go
      </button>
      </div>
    </div>
  );
};

export default PriceSlider;
