import api from "./api";

const createEnquiry = async (
  enquiryData
) => {
  const response = await api.post(
    "/enquiries",
    enquiryData
  );

  return response.data;
};

const getSellerEnquiries = async () => {
  const response = await api.get(
    "/enquiries/seller"
  );

  return response.data;
};

const getMyEnquiries = async () => {
  const response = await api.get(
    "/enquiries/my-enquiries"
  );

  return response.data;
};

const updateEnquiryStatus = async (
  id,
  status
) => {
  const response = await api.patch(
    `/enquiries/${id}/status`,
    {
      status,
    }
  );

  return response.data;
};

const deleteEnquiry = async (id) => {
  const response = await api.delete(
    `/enquiries/${id}`
  );

  return response.data;
};

const enquiryService = {
  createEnquiry,
  getSellerEnquiries,
  getMyEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
};

export default enquiryService;