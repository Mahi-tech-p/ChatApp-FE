import axiosInstance from "./axios";

interface RegisterData {
    username: string;
    email: string;
    password: string;
}

export const registerUser = async(data: RegisterData) => {
    const response = await axiosInstance.post("/auth/register", data)
    return response.data
}

export const logoutUser =
  async () => {
    const response =
      await axiosInstance.post(
        "/auth/logout"
      );

    return response.data;
  };