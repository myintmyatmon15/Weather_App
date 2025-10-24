import axios from "axios"
export const api=axios.create({
    baseURL : "https://api.openweathermap.org/data/2.5"
})
export const api_key='6ecc69a270824116ed56c0a6a6f17f35'