import axios from 'axios';

export default axios.create({
    baseURL: process.env.NODE_ENV === 'production' ? 'http://directorio.procuraduria.local/si-backend/backend/public/api/' : `http://localhost/si-backend/public/api/`
});