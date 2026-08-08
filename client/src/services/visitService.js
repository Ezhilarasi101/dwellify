import api from "./api";

const createVisit = async (visitData) => {
  const response = await api.post(
    "/visits",
    visitData
  );

  return response.data;
};

const getMyVisits = async () => {
  const response = await api.get(
    "/visits/my-visits"
  );

  return response.data;
};

const getSellerRequests = async () => {
  const response = await api.get(
    "/visits/seller/requests"
  );

  return response.data;
};

const updateVisitStatus = async (
  id,
  status
) => {
  const response = await api.patch(
    `/visits/${id}/status`,
    {
      status,
    }
  );

  return response.data;
};

const cancelVisit = async (id) => {
  const response = await api.patch(
    `/visits/${id}/cancel`
  );

  return response.data;
};

const visitService = {
  createVisit,
  getMyVisits,
  getSellerRequests,
  updateVisitStatus,
  cancelVisit,
};

export default visitService;