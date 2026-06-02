// Issue #5  fix: Removed alert("hello") debug stub — replaced with a proper TODO comment.
// Issue #7  fix: handleLogout now also clears customerDetails from localStorage.
// Issue #16 fix: Geolocation result cached in sessionStorage — no repeat API call on re-mount.
// Issue #20 fix: Search button wired to handleSearch onClick.
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { RxHamburgerMenu } from "react-icons/rx";
import { FaMapMarkerAlt } from "react-icons/fa"; // Location icon
import logo1 from "../assets/images/help-care.png";
import constantApi from "../constantApi";
import { useCart } from "../CartContext/CartContext";

function Nav() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const { getCartItemCount } = useCart();
  const [itemDept, setItemDept] = useState([]);
  const [family, setFamily] = useState([]);
  const [subFamily, setSubFamily] = useState([]);
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedFamily, setSelectedFamily] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [location, setLocation] = useState({ city: "", postalCode: "" });
  const navigate = useNavigate();

  // Issue #20: navigate to search results page
  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  // Trigger search on Enter key press too
  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  // LIVE SEARCH PRODUCTS (debounced 300 ms)
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    const delayDebounce = setTimeout(() => {
      axios
        .get(
          `${constantApi.baseUrl}/item_master/globalSearch?keyword=${searchQuery}`
        )
        .then((res) => {
          setSearchResults(res.data.data || []);
        })
        .catch((err) =>
          console.error("Search error:", err.response?.data || err)
        );
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const token = localStorage.getItem("token");
  const storedCustomer = JSON.parse(localStorage.getItem("customerDetails"));
  const userName =
    storedCustomer?.name ||
    storedCustomer?.first_name ||
    storedCustomer?.customer_name;

  // Issue #7: also remove customerDetails on logout so stale user data doesn't linger
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("customerDetails");
    navigate("/");
  };

  // Fetch item departments
  useEffect(() => {
    axios
      .get(`${constantApi.baseUrl}/item_department/dropdown-list`)
      .then((res) => setItemDept(res.data.data))
      .catch((err) => console.error("Error fetching item departments:", err));
  }, []);

  // Fetch families
  const handleDeptClick = (deptId) => {
    setSelectedDept(deptId);
    setSelectedFamily(null);
    setSubFamily([]);
    axios
      .post(`${constantApi.baseUrl}/family_master/by_id_list`, { id: deptId })
      .then((res) => {
        const uniqueFamilies = res.data.data.filter(
          (v, i, a) => a.findIndex((t) => t.itemfamname === v.itemfamname) === i
        );
        setFamily(uniqueFamilies);
      })
      .catch((err) => console.error("Error fetching families:", err));
  };

  // Fetch sub-families
  const handleFamilyClick = (familyId) => {
    setSelectedFamily(familyId);
    axios
      .post(`${constantApi.baseUrl}/sub_family_master/by_id_list`, {
        id: familyId,
      })
      .then((res) => setSubFamily(res.data.data))
      .catch((err) => console.error("Error fetching sub-families:", err));
  };

  const [languageOpen, setLanguageOpen] = useState(false);

  const [selectedLanguage, setSelectedLanguage] = useState(
    localStorage.getItem("selectedLanguage") || "EN"
  );

  const [selectedCountry, setSelectedCountry] = useState(
    JSON.parse(localStorage.getItem("selectedCountry")) || {
      name: "India",
      code: "IN",
      flag: "https://flagcdn.com/w20/in.png",
    }
  );

  // Amazon India Languages
  const languages = [
    { code: "EN", label: "English - EN" },
    { code: "HI", label: "हिन्दी - HI" },
    { code: "TA", label: "தமிழ் - TA" },
    { code: "TE", label: "తెలుగు - TE" },
    { code: "KN", label: "ಕನ್ನಡ - KN" },
    { code: "ML", label: "മലയാളം - ML" },
    { code: "BN", label: "বাংলা - BN" },
    { code: "MR", label: "मराठी - MR" },
  ];

  useEffect(() => {
    localStorage.setItem("selectedLanguage", selectedLanguage);
  }, [selectedLanguage]);

  useEffect(() => {
    localStorage.setItem("selectedCountry", JSON.stringify(selectedCountry));
  }, [selectedCountry]);

  // Issue #16: Cache geolocation in sessionStorage to avoid repeated API calls on re-mount
  useEffect(() => {
    const cached = sessionStorage.getItem("userLocation");
    if (cached) {
      try {
        setLocation(JSON.parse(cached));
        return;
      } catch {
        // ignore malformed cache
      }
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const res = await axios.get(
              `https://nominatim.openstreetmap.org/reverse`,
              {
                params: {
                  format: "json",
                  lat: latitude,
                  lon: longitude,
                },
              }
            );
            const address = res.data.address;
            const loc = {
              city: address.city || address.town || address.village || "",
              postalCode: address.postcode || "",
            };
            setLocation(loc);
            sessionStorage.setItem("userLocation", JSON.stringify(loc));
          } catch {
            setLocation({ city: "Location unavailable", postalCode: "" });
          }
        },
        () => {
          setLocation({ city: "Location unavailable", postalCode: "" });
        }
      );
    }
  }, []);

  return (
    <nav className="bg-gray-800 fixed top-0 left-0 w-full z-50">
      {/* FULL-WIDTH NAVBAR — NO GAP */}
      <div className="w-full h-16 flex items-center justify-between px-4">
        {/* LEFT : LOGO + ADDRESS */}
        <div className="flex items-center gap-4">
          <Link to="/">
            <img src={logo1} alt="Logo" className="w-12 " />
          </Link>

          <div className="flex items-center gap-2 text-white cursor-pointer">
            <FaMapMarkerAlt className="text-yellow-400 text-lg" />
            <div className="leading-tight">
              <div className="font-medium text-sm">
                {location.city && location.postalCode
                  ? `${location.city}, ${location.postalCode}`
                  : "Detecting location..."}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER : FULL-WIDTH SEARCH BAR */}
        <div className="flex-1 flex justify-center items-center p-4">
          <div className="flex w-full">
            {/* ALL BUTTON */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="capitalize text-white px-4 py-2 bg-primary rounded-l-lg flex items-center gap-2"
            >
              <RxHamburgerMenu />
              All
            </button>

            {/* SEARCH INPUT */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search for products..."
              className="flex-1 px-4 py-2 focus:outline-none text-black"
            />

            {/* SEARCH BUTTON — Issue #20: wired to handleSearch */}
            <button
              onClick={handleSearch}
              className="bg-primary px-4 py-2 rounded-r-lg text-white flex items-center gap-2 hover:bg-blue-700"
            >
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
          </div>
        </div>

        {/* RIGHT : LINKS + PROFILE + CART */}
        <div className="flex items-center space-x-6 text-white capitalize">
          <div className="relative">
            <div
              className="flex items-center gap-1 text-white cursor-pointer"
              onClick={() => setLanguageOpen(!languageOpen)}
            >
              <img
                src={selectedCountry.flag}
                className="w-5 h-3 border"
                alt="flag"
              />
              <span className="text-sm font-semibold">{selectedLanguage}</span>
            </div>

            {languageOpen && (
              <div
                className="absolute top-8 right-0 bg-white shadow-xl rounded-md w-64 p-4 z-[999]"
                onMouseEnter={() => setLanguageOpen(true)}
                onMouseLeave={() => setLanguageOpen(false)}
              >
                <h3 className="text-gray-700 font-semibold text-sm mb-3">
                  Change Language
                </h3>

                <div className="space-y-2">
                  {languages.map((lang) => (
                    <div
                      key={lang.code}
                      onClick={() => setSelectedLanguage(lang.code)}
                      className="flex items-center gap-2 cursor-pointer p-1 hover:bg-gray-100 rounded"
                    >
                      <input
                        type="radio"
                        checked={selectedLanguage === lang.code}
                        readOnly
                      />
                      <span className="text-sm">{lang.label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-sm text-gray-700 flex items-center gap-2">
                  <img src={selectedCountry.flag} className="w-5 h-3 border" alt="selected country flag" />
                  <span>Shopping location preferences</span>
                </div>

                {/* Issue #5: Removed alert("hello") — country/region change is a planned feature */}
                <button
                  className="text-blue-600 text-sm mt-2 hover:underline"
                  onClick={() => setLanguageOpen(false)}
                >
                  Change country/region
                </button>
              </div>
            )}
          </div>
          <Link to="/" className="hover:text-gray-300">
            Home
          </Link>
          <div className="relative group">
            {/* The Trigger (About) */}
            <Link
              to="/about"
              className="flex items-center gap-1 hover:text-gray-300 py-2"
            >
              About
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            {/* The Dropdown Menu */}
            <div className="absolute left-0 mt-2 w-35 bg-white text-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              <div className="py-1">
                <Link
                  to="/About"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  SunnateIbrahim
                </Link>
                <Link
                  to="/AboutQurbani"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Qurbani
                </Link>
                <Link
                  to="/AboutSadaqah"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Sadaqah
                </Link>
                <Link
                  to="/AboutAqeeqah"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Aqeeqah
                </Link>
              </div>
            </div>
          </div>

          <div className="relative group">
            {/* The Trigger (Our Services) */}
            <Link
              to="#"
              className="flex items-center gap-1 hover:text-gray-300 py-2 whitespace-nowrap"
            >
              Our Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </Link>

            {/* The Dropdown Menu */}
            <div className="absolute left-0 mt-2 w-25 bg-white text-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
              <div className="py-1">
                <Link
                  to="/Qurbani"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Qurbani
                </Link>
                <Link
                  to="/Sadaqah"
                  className="block px-3 py-2 text-sm hover:bg-gray-100"
                >
                  Sadaqah
                </Link>
                <Link
                  to="/Aqeeqah"
                  className="block px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Aqeeqah
                </Link>
              </div>
            </div>
          </div>

          <Link to="/Testimonials" className="hover:text-gray-300">
            Testimonials
          </Link>
          <Link to="/TermsAndCondition" className="hover:text-gray-300">
            Terms&Condition
          </Link>
          <Link to="/contactus" className="hover:text-gray-300 whitespace-nowrap">
            Contact Us
          </Link>

          {token ? (
            <Link to="/accounts" className="hover:text-primary">
              {userName && userName.trim() !== ""
                ? ` ${userName}`
                : "Your Profile"}
            </Link>
          ) : (
            <Link to="/login" className="text-gray-200 hover:text-white">
              Login
            </Link>
          )}

          {/* CART */}
          <Link
            to="/cart"
            className="flex items-center gap-1 text-white hover:text-primary relative"
          >
            <div className="relative flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="white"
                strokeWidth="2"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l3 9h10l3-6H6"
                />
                <circle cx="10" cy="20" r="2" fill="white" />
                <circle cx="18" cy="20" r="2" fill="white" />
              </svg>

              <span className="absolute -top-3 left-3 text-orange-400 text-[15px] font-extrabold">
                {getCartItemCount()}
              </span>
            </div>

            <span className="text-sm font-semibold">Cart</span>
          </Link>
        </div>
      </div>

      {/* SIDEBAR */}
      <div
        className={`fixed top-16 left-0 h-full bg-white shadow-lg transition-transform transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } w-[25%] p-4`}
      >
        <button
          onClick={() => setSidebarOpen(false)}
          className="text-gray-700 text-lg font-bold mb-4"
        >
          ✖ Close
        </button>

        <h2 className="text-xl font-semibold mb-3">Item Departments</h2>
        <ul>
          {itemDept.map((dept) => (
            <li
              key={dept.id}
              onClick={() => handleDeptClick(dept.id)}
              className={`p-2 cursor-pointer hover:bg-gray-100 ${
                selectedDept === dept.id ? "font-bold" : ""
              }`}
            >
              {dept.itemdeptname}
            </li>
          ))}
        </ul>

        {selectedDept && (
          <div className="mt-4">
            <h2 className="text-lg font-semibold mb-2">Families</h2>
            <ul>
              {family.map((fam) => (
                <li
                  key={fam.id}
                  onClick={() => handleFamilyClick(fam.id)}
                  className={`p-2 cursor-pointer hover:bg-gray-200 ${
                    selectedFamily === fam.id ? "font-bold" : ""
                  }`}
                >
                  {fam.itemfamname}
                </li>
              ))}
            </ul>
          </div>
        )}

        {selectedFamily && (
          <div className="mt-4">
            <h2 className="text-lg font-semibold mb-2">Sub-Families</h2>
            <ul>
              {subFamily.length > 0 ? (
                subFamily.map((sub) => (
                  <li
                    key={sub.id}
                    onClick={() => navigate(`/itemlist/${sub.id}`)}
                    className="p-2 cursor-pointer hover:bg-gray-300"
                  >
                    {sub.itemsfamname}
                  </li>
                ))
              ) : (
                <p className="text-gray-500">No sub-families available.</p>
              )}
            </ul>
          </div>
        )}
      </div>

      {/* SEARCH RESULT DROPDOWN */}
      {searchQuery.trim() !== "" && searchResults.length > 0 && (
        <div className="absolute mt-16 w-[40%] bg-white shadow-lg rounded-lg z-[9999] max-h-80 overflow-y-auto">
          {searchResults.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                navigate(`/items/${item.id}`);
                setSearchQuery("");
                setSearchResults([]);
              }}
              className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100"
            >
              <img
                src={`${constantApi.imageUrl}/${item.item_image}`}
                alt={item.item_name}
                className="w-12 h-12 object-contain"
              />
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {item.item_name}
                </p>
                <p className="text-xs text-gray-500">₹{item.itemprice}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Nav;
