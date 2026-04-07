import axios from 'axios';

// Backend URL (Spring Boot running on 8081)
const API_BASE_URL = "http://localhost:8081/students";

// GET all students
export const getStudents = () => axios.get(API_BASE_URL);

// ADD new student
export const addStudent = (studentData) => axios.post(API_BASE_URL, studentData);

// UPDATE student
export const updateStudent = (id, studentData) => 
    axios.put(`${API_BASE_URL}/${id}`, studentData);

// DELETE student
export const deleteStudent = (id) => 
    axios.delete(`${API_BASE_URL}/${id}`);