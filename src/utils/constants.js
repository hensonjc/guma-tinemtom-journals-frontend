const constants = {
    BACKEND_SERVER: import.meta.env.VITE_MODE === "development" ? "http://localhost:3000" : "https://journalsapi.gumatinemtom.com"
};

export default constants;