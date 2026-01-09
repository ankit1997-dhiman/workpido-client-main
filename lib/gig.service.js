import axios from "axios";
import Cookies from "js-cookie";
import { API_BASE_URL } from "./constants";

const authHeader = () => ({
  Authorization: `Bearer ${Cookies.get("token")}`,
});

export const GigService = {
  create(formData) {
    console.log("FormData contents:");
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    return axios.post(`${API_BASE_URL}/gigs`, formData, {
      headers: {
        ...authHeader(),
        // Let axios set Content-Type automatically for FormData
        // It will add the correct multipart/form-data with boundary
      },
    });
  },

  update(id, formData) {
    return axios.put(`${API_BASE_URL}/gigs/${id}`, formData, {
      headers: {
        ...authHeader(),
        // Let axios set Content-Type automatically for FormData
      },
    });
  },

  getById(id) {
    return axios.get(`${API_BASE_URL}/gigs/${id}`, {
      headers: authHeader(),
    });
  },

  delete(id) {
    return axios.delete(`${API_BASE_URL}/gigs/${id}`, {
      headers: authHeader(),
    });
  },
};
