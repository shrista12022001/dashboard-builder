import axios from "axios";

const API =
  "http://localhost:5000/api/widgets";

export const getWidgetData = async (
  type: string
) => {
  const response =
    await axios.get(`${API}/${type}`);

  return response.data;
};