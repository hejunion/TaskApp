import axios from 'axios';

const API_URL = "/api/security/";

const getRandomString = () => Math.random().toString(36).substring(2, 10);

const getRequestURL = ( _url ) => {
    const newURL = `${_url}?r=${getRandomString()}`;
    return newURL;
}

const registerUser = async (userData) => {
    try {
        const response = await axios.post(getRequestURL ( API_URL+"register" ), userData);
        if (response.data) {
            // localStorage.setItem("user", JSON.stringify(response.data));
        }
        return response.data;
    } catch (error) {
       // Return a readable error message
        throw (
            error.response && error.response.data && error.response.data.message
                ? error.response.data.message
                : error.message || "Registration failed"
        );    }
}
const loginUser = async (userData) => {
    const response = await axios.post(getRequestURL ( API_URL+ "login"), userData);
    if (response.data) {
        localStorage.setItem("user", JSON.stringify(response.data));
    }
    return response.data;
}  
const logoutUser = () => {
    localStorage.removeItem("user");
}

const authService = {
    registerUser,
    loginUser,
    logoutUser,
};
export default authService;
