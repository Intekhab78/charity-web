export const DEFAULT_COMPANY_ID = 26;
export const DEFAULT_LOCATION_ID = 30;

export const getActiveCompanyAndLocationIds = (company) => {
  const companyId = Number(company?.data?.id) || DEFAULT_COMPANY_ID;
  const locationId =
    Number(company?.data?.location?.[0]?.id) || DEFAULT_LOCATION_ID;

  return { companyId, locationId };
};
