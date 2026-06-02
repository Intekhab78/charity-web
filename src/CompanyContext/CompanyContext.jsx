import { createContext, useEffect, useState } from "react";
import {
  getCompanyDetails,
  getLocationDetails,
} from "../utils/company_location";

export const CompanyContext = createContext();

export const CompanyProvider = ({ children }) => {
  const [company, setCompany] = useState(null);

  useEffect(() => {
    const fetchCompany = async () => {
      const [{ data, error }, locations] = await Promise.all([
        getCompanyDetails(),
        getLocationDetails(),
      ]);

      const normalizedLocations = Array.isArray(locations) ? locations : [];
      const defaultLocation =
        normalizedLocations.find((location) => Number(location.id) === 30) ||
        normalizedLocations[0] ||
        null;

      setCompany({
        data: data
          ? {
              ...data,
              location: defaultLocation ? [defaultLocation] : [],
            }
          : null,
        error,
      });
    };

    fetchCompany();
  }, []);

  return (
    <CompanyContext.Provider value={{ company }}>
      {children}
    </CompanyContext.Provider>
  );
};
