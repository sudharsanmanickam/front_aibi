import axios from "axios";

export const sendQuery = (query) => {
  return axios.post("http://localhost:8080/api/query", { query });
};