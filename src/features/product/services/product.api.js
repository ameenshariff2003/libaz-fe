import axios from "axios"

const apiProductInstance = axios.create({
    baseURL:"/api/product",
    withCredentials:true,
})

export async function createProduct(formData){

        const response = await apiProductInstance.post("/",formData)

        return response.data

}

export async function getSellerProduct(){
   const response =await apiProductInstance.get("/seller")

   return response.data
}
