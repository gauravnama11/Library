import axios from 'axios';

const API_URL = 'http://localhost:5000/mems';

export const getMember = () => axios.get(API_URL);
export const addMember = (member) => axios.post(API_URL, member);
export const updatMember = (id, status) => axios.put(`${API_URL}/${id}`, { status });
export const deleteMember= (id) => axios.delete(`${API_URL}/${id}`);