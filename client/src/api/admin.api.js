import axiosInstance from "./axios";

export const getUsers = async () => {
  try {
    const users = await axiosInstance.get("/admin/users");
    return users.data;
  } catch (error) {
    throw error.response;
  }
};
export const changeStatus = async (id) => {
  try {
    const users = await axiosInstance.patch(`/admin/users/${id}/status`);
    return users.data;
  } catch (error) {
    throw error.response;
  }
};
export const deleteUser = async (id) => {
  try {
    console.log(id)
    const users = await axiosInstance.delete(`/admin/users/${id}/delete`);
    return users.data;
  } catch (error) {
    throw error.response;
  }
};
