const constants = {
    BACKEND_SERVER: import.meta.env.FRONTEND_ENV == "production" ? "https://journalsapi.gumatinemtom.com" : "http://localhost:3000"
};

export default constants;