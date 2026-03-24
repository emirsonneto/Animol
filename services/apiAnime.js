// services/apiAnime.js
import axios from 'axios';

const apiAnime = axios.create({
  baseURL: 'https://api.consumet.org',
  timeout: 15000,
});

export default apiAnime;