import axios from "axios";
import { baseUrl } from "./constant";

const userAxios = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json"
  }
});
export default userAxios;