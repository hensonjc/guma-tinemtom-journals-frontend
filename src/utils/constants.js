const constants = {
    BACKEND_SERVER: import.meta.env.ENV == "production" ? "https://your-production-url.com" : "http://localhost:3000"
};

export default constants;