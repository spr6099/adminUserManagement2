import axiosInstance from "./axios";

export const getProfile = async () => {
  try {
    const response = await axiosInstance.get("/user");
    return response.data;
  } catch (error) {
    throw error.response;
  }
};

export const addProfile = async (formData) => {
  try {
    const response = await axiosInstance.post("/user", formData);
    return response.data;
  } catch (error) {
    throw error.response;
  }
};
