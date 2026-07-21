import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
  withCredentials: false,
});

// Lazy store getter to avoid circular import at module load time
let _store = null;
export function setApiStore(store) {
  _store = store;
}

api.interceptors.request.use((config) => {
  const token = _store ? _store.getState().auth.token : localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (_store) {
        // Avoid circular import: dispatch logout action by string
        _store.dispatch({ type: 'auth/logout' });
      } else {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
