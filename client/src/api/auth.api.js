import axiosInstance from "./axios";

export const loginUser = async (formData) => {
  try {
    const response = await axiosInstance.post("/auth", formData);

    return response.data;
  } catch (error) {
    throw error.response
  }
};

export const registerUser = async (formData) => {
  try {
    const response = await axiosInstance.post("/auth/register", formData);
    return response.data;
  } catch (error) {
    throw error.response
  }
};
