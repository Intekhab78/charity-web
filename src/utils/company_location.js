import axios from "axios";
import constantApi from "../constantApi";

export const getCompanyDetails1 = async () => {
  try {
    const response = await axios.post(`${constantApi.baseUrl}/company/list`);

    if (response?.data?.status) {
      const records = response?.data?.data?.records || [];

      // Return ONLY the company with id = 26 and compdesc = "Charity"
      const specificCompany = records.find((item) => Number(item.id) === 26);
      //   console.log("specificCompany", specificCompany);

      return specificCompany || null;
    } else {
      alert(response?.data?.message || "Failed to fetch company details");

      return null;
    }
  } catch (error) {
    alert("Something went wrong while fetching company details");
    console.error("Error fetching company details:", error);
    return null;
  }
};
export const getCompanyDetails = async () => {
  try {
    const response = await axios.post(`${constantApi.baseUrl}/company/list`);

    if (response?.data?.success) {
      const records = response?.data?.data || [];

      const specificCompany = records.find((item) => Number(item.id) === 26);

      const selectedCompany = specificCompany || records[0] || null;
      const error = specificCompany
        ? null
        : records.length > 0
          ? "Default company selected"
          : "No active company found";

      return { data: selectedCompany, error };
    } else {
      return {
        data: null,
        error: response?.data?.message || "Failed to fetch company details",
      };
    }
  } catch (error) {
    console.error("Error fetching company details:", error);
    return {
      data: null,
      error: "Something went wrong while fetching company details",
    };
  }
};

export const getLocationDetails = async () => {
  try {
    const response = await axios.post(`${constantApi.baseUrl}/location/list`);

    if (response?.data?.success) {
      return response?.data?.data || [];
    } else {
      alert(response?.data?.message || "Failed to fetch location details");
      return [];
    }
  } catch (error) {
    alert("Something went wrong while fetching location details");
    console.error("Error fetching location details:", error);
    return [];
  }
};
