import axios from "axios";
import { baseUrl } from "./constant";

const sellerAxios = axios.create({
  baseURL: baseUrl,
  headers: {
    "Content-Type": "application/json"
  }
});
export default sellerAxios;