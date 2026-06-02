import { useState, useEffect} from "react";
import axios from "axios";
import constantApi from "../constantApi";
import LocationPickerMap from "./LocationPickerMap";


export default function ShippingAddresses({ embedded = false, addresses = [], refreshAddresses }) {
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null); // <-- THIS LINE IS MISSING
const [lat, setLat] = useState(null);
const [lng, setLng] = useState(null);
useEffect(() => {
  if (showModal) {
    (async () => {
      try {
        const coords = await getUserLocation();
        setLat(coords.latitude);
        setLng(coords.longitude);

        const address = await getAddressFromCoordinates(coords.latitude, coords.longitude);
        if (address) {
          setForm((prev) => ({
            ...prev,
            address_line1: address.road || address.suburb || "",
            address_line2: address.neighbourhood || "",
            city:
              address.city ||
              address.town ||
              address.village ||
              address.county ||
              "",
            state: address.state || address.state_district || "",
            country: address.country || "",
            pincode: address.postcode || "",
          }));
        }
      } catch (err) {
        console.warn("Could not get user location:", err);
      }
    })();
  }
}, [showModal]);
const handleLocationChange1 = async (newLat, newLng) => {
  setLat(newLat);
  setLng(newLng);

  const address = await getAddressFromCoordinates(newLat, newLng);
  if (address) {
    setForm((prev) => ({
      ...prev,
      address_line1: address.road || address.suburb || "",
      address_line2: address.neighbourhood || "",
      city:
        address.city ||
        address.town ||
        address.village ||
        address.county ||
        "",
      state: address.state || address.state_district || "",
      country: address.country || "",
      pincode: address.postcode || "",
    }));
  }
};

  const [editAddress, setEditAddress] = useState(null);
  const [form, setForm] = useState({
    full_name: "",
    phone_number: "",
    alternate_phone_number: "",
    pincode: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    country: "",
    address_type: "Home",
    is_default: false,
  });
  const [loading, setLoading] = useState(false);
  const [showUseLocationButton, setShowUseLocationButton] = useState(false);
  const token = localStorage.getItem("token");
  const customerDetails = JSON.parse(localStorage.getItem("customerDetails"));

  // ---------------- HANDLE FORM CHANGE ----------------

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  // ---------------- CREATE OR UPDATE ADDRESS ----------------
  const handleSubmit = async () => {
    setLoading(true);

    try {
      if (editAddress) {
        // UPDATE
        await axios.post(
          `${constantApi.baseUrl}/shipping_address/update/${editAddress.id}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log("Address updated");
        setShowUseLocationButton(false); // Hide button on edit

      } else {
        // CREATE
        const finalData = {
          ...form,
          customer_id: customerDetails.customer_id,
          customer_code: customerDetails.customer_code,
          email: customerDetails.email,
        };
        await axios.post(`${constantApi.baseUrl}/shipping_address/create`, finalData, {
          headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        });
        console.log("Address created");
        setShowUseLocationButton(true); // ✅ Show button after save

      }

      setShowModal(false);
      setEditAddress(null);
      setForm({
        full_name: "",
        phone_number: "",
        alternate_phone_number: "",
        pincode: "",
        address_line1: "",
        address_line2: "",
        city: "",
        state: "",
        country: "",
        address_type: "Home",
        is_default: false,
      });

      refreshAddresses(); // Refresh addresses in Accounts.jsx
    } catch (err) {
      console.error("Failed:", err);
    }

    setLoading(false);
    setShowUseLocationButton(true); // Show the button after saving

  };

  // ---------------- EDIT ADDRESS ----------------
  const handleEdit = (addr) => {
    setEditAddress(addr);
    setForm({ ...addr });
    setShowModal(true);
  };

  // ---------------- DELETE ADDRESS ----------------
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this address?")) return;
    try {
      await axios.delete(`${constantApi.baseUrl}/shipping_address/delete/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Address deleted");
      refreshAddresses();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // ---------------- GET USER LOCATION ----------------
  const getUserLocation = () =>
    new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject("Geolocation not supported");
      } else {
        navigator.geolocation.getCurrentPosition(
          (position) => resolve(position.coords),
          (err) => reject(err.message)
        );
      }
    });

  // ---------------- REVERSE GEOCODE ----------------
  const getAddressFromCoordinates = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
        {
          headers: {
            "User-Agent": "YourAppName/1.0 (your@email.com)",
          },
        }
      );
      const data = await res.json();
      return data.address;
    } catch (err) {
      console.error("Reverse geocoding failed:", err);
      return null;
    }
  };
  const handleSelectAddress = (id) => {
  setSelectedId(id);
  localStorage.setItem("selectedShippingAddressId", id);
};
useEffect(() => {
  if (!selectedId && addresses.length > 0) {
    const defaultAddress = addresses.find(a => a.is_default);
    if (defaultAddress) setSelectedId(defaultAddress.id);
  }
}, [addresses, selectedId]);
  // ---------------- FILL FORM USING LOCATION ----------------
  const fillFormWithLocation = async () => {
    try {
      const { latitude, longitude } = await getUserLocation();
      const address = await getAddressFromCoordinates(latitude, longitude);

      if (!address) return;

      setForm((prev) => ({
        ...prev,
        address_line1: address.road || address.suburb || "",
        address_line2: address.neighbourhood || "",
        city:
          address.city ||
          address.town ||
          address.village ||
          address.county ||
          "",
        state: address.state || address.state_district || "",
        country: address.country || "",
        pincode: address.postcode || "",
      }));
    } catch (err) {
      console.error("Could not fetch location:", err);
      alert("Location access denied or unavailable");
    }
  };

  const handleLocationChange = async (newLat, newLng) => {
  setLat(newLat);
  setLng(newLng);

  const address = await getAddressFromCoordinates(newLat, newLng);
  if (address) {
    setForm((prev) => ({
      ...prev,
      address_line1: address.road || address.suburb || "",
      address_line2: address.neighbourhood || "",
      city:
        address.city ||
        address.town ||
        address.village ||
        address.county ||
        "",
      state: address.state || address.state_district || "",
      country: address.country || "",
      pincode: address.postcode || "",
    }));
  }
};

  return (
    <div className={embedded ? "" : "container mx-auto px-4 py-6"}>
      {!embedded && <h2 className="text-2xl font-semibold mb-6">Shipping Addresses</h2>}

      {addresses.length === 0 ? (
        <p className="text-gray-700 font-medium">No shipping address found.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4"> {/* Always 2 cards per row */}
          {addresses.map((address) => (
            <div
              key={address.id}
              className={`bg-white border rounded-lg shadow p-4 cursor-pointer transition hover:shadow-lg relative ${selectedId === address.id ? "border-blue-500 ring-1 ring-blue-400" : ""
                }`}
onClick={() => handleSelectAddress(address.id)}
              style={{ minHeight: "220px" }} // make height same for all cards
            >
              {/* Checkbox + Info */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  readOnly
                  checked={selectedId === address.id}
                  className="mt-1 accent-blue-500"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{address.full_name}</h3>
                  <p className="text-sm text-gray-600">{address.phone_number}</p>
                  {address.alternate_phone_number && (
                    <p className="text-sm text-gray-600">{address.alternate_phone_number}</p>
                  )}
                  <p className="text-sm text-gray-600">
                    {address.address_line1}{address.address_line2 && `, ${address.address_line2}`}
                  </p>
                  <p className="text-sm text-gray-600">
                    {address.city}, {address.state}, {address.pincode}, {address.country}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Type: {address.address_type}</p>
                </div>
              </div>

              {/* Edit/Delete Buttons */}
              <div className="flex items-center justify-end gap-3 mt-4">
                <button
                  onClick={(e) => { e.stopPropagation(); handleEdit(address); }}
                  className="px-3 py-1 !bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDelete(address.id); }}
                  className="px-3 py-1 !bg-red-600 text-white text-sm rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {/* New Address Card */}
          <div
            onClick={async () => {
              setEditAddress(null);
              setShowModal(true);
            }}
            className="border rounded-lg shadow p-4 flex flex-col justify-center items-center cursor-pointer hover:border-blue-500 hover:shadow-md transition"
            style={{ minHeight: "220px" }} // same height as other cards
          >
            <div className="text-3xl text-blue-600 font-bold">+</div>
            <p className="!text-gray-700 mt-2 font-medium">Add New Address</p>
          </div>

        </div>
      )}

      {/* Add/Edit Modal */}
      {/* Add/Edit Modal */}
   {showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-2">
    <div className="bg-white rounded-2xl p-4 w-full max-w-lg max-h-[90vh] overflow-auto">

      {/* Title */}
      <h2 className="text-xl font-semibold mb-4 text-center">
        {editAddress ? "Edit Address" : "Add New Address"}
      </h2>

      {/* Use Current Location Button */}
      <div className="flex justify-center mb-4">
        <button
          type="button"
          onClick={fillFormWithLocation}
          className="px-5 py-2 !bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium"
        >
          📍 Use Current Location
        </button>
      </div>

      {/* MAP */}
      <div className="h-40 mb-4 rounded overflow-hidden border">  {/* smaller height */}
        {lat && lng ? (
          <LocationPickerMap
            lat={lat}
            lng={lng}
            showModal={showModal}
            onLocationChange={handleLocationChange}
          />
        ) : (
          <p className="text-center mt-16 text-gray-500">
            Fetching current location...
          </p>
        )}
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { key: "full_name", label: "Full Name" },
          { key: "phone_number", label: "Phone Number" },
          { key: "alternate_phone_number", label: "Alternate Phone Number" },
          { key: "pincode", label: "Pincode" },
          { key: "address_line1", label: "Address Line 1" },
          { key: "address_line2", label: "Address Line 2" },
          { key: "city", label: "City" },
          { key: "state", label: "State" },
          { key: "country", label: "Country" },
        ].map(({ key, label }) => (
          <div key={key} className="flex flex-col">
            <label className="text-gray-700 text-sm font-medium mb-1">
              {label}
            </label>
            <input
              type="text"
              name={key}
              value={form[key]}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        ))}
      </div>

      {/* Default Checkbox */}
      <div className="flex items-center gap-2 mt-4">
        <input
          type="checkbox"
          name="is_default"
          checked={form.is_default}
          onChange={handleChange}
          className="accent-blue-600 w-4 h-4"
        />
        <label className="text-sm text-gray-700">Set as default</label>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-6">
        <button
          type="button"
          className="px-4 py-2 !bg-gray-200 rounded hover:bg-gray-300"
          onClick={() => setShowModal(false)}
        >
          Cancel
        </button>
        <button
          type="button"
          className="px-4 py-2 !bg-blue-600 text-white rounded hover:bg-blue-700"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </div>

    </div>
  </div>
)}

    </div>

  );
}
