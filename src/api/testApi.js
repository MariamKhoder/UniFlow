import api from "./axiosClient";

const testAPI = async () => {
    try {
        const response = await api.get("/courses");

        console.log(response.data);
    } catch (error) {
        console.error("API Error:", error.message);
    }
};

testAPI();