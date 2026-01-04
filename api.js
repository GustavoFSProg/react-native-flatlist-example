import axios from 'axios'

const api =   axios.create({
    baseURL: "https://crud-produtos-api.vercel.app/"
})

export default api