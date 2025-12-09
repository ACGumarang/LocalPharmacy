import axios from "axios";

const api = axios.create({
    baseURL: "http://webdb.chocostiko-lobby.com:82/pharmacyecom/api",
    headers: {
        "Content-Type": "application/json" }
})
export default api;