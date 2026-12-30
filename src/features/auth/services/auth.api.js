import axios from "axios"


const authApiInstance = axios.create({
    baseURL:"/api",
    withCredentials:true

})

export async function signup({email,contact,password,fullName,isSeller}) {

    const response = await authApiInstance.post('/signup',{
        email,
        contact,
        password,
        fullName,
        isSeller

    })
    return response.data
}

export async function login({email,password}) {

    const response = await authApiInstance.post('/login',{
        email,
        password,
      

    })
    return response.data
}