import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = {
    // Collection Points
    getPoints: () => axios.get(`${API_URL}/points`),
    addPoint: (point) => axios.post(`${API_URL}/points`, point),
    deletePoint: (id) => axios.delete(`${API_URL}/points/${id}`),

    // Vehicles
    getVehicles: () => axios.get(`${API_URL}/vehicles`),
    addVehicle: (vehicle) => axios.post(`${API_URL}/vehicles`, vehicle),

    // Employees
    getEmployees: () => axios.get(`${API_URL}/employees`),
    addEmployee: (employee) => axios.post(`${API_URL}/employees`, employee),

    // Tours
    getTours: () => axios.get(`${API_URL}/tours`),
    optimizeTour: () => axios.post(`${API_URL}/tours/optimize`),
};

export default api;
