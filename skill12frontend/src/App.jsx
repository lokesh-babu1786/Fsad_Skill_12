import React, { useState, useEffect } from 'react';
import { getStudents, addStudent, deleteStudent, updateStudent } from './services/api';
import AddStudent from './components/AddStudent';
import './App.css'; // Assuming you have App.css

const App = () => {
    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null); // For edit mode state

    useEffect(() => {
        refreshList();
    }, []);

    const refreshList = () => {
        getStudents().then(res => setStudents(res.data));
    };

    const handleAdd = (studentData) => {
        addStudent(studentData).then(() => refreshList());
    };

    const handleEdit = (student) => {
        setEditingStudent(student); // Activate edit mode with student data
    };

    const handleUpdateFinish = (id, studentData) => {
        updateStudent(id, studentData).then(() => {
            setEditingStudent(null); // Exit edit mode
            refreshList();
        });
    };

    const handleDelete = (id) => {
        deleteStudent(id).then(() => refreshList());
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Student Management System</h1>
            
            <AddStudent 
                onAdd={handleAdd} 
                isEditMode={!!editingStudent} 
                initialData={editingStudent}
                onUpdateFinish={handleUpdateFinish} 
            />

            <hr />

            <table border="1" style={{ width: '100%', marginTop: '20px' }}>
                <thead>
                    <tr><th>Name</th><th>Email</th><th>Course</th><th>Actions</th></tr>
                </thead>
                <tbody>
                    {students.map(s => (
                        <tr key={s.id}>
                            <td>{s.name}</td><td>{s.email}</td><td>{s.course}</td>
                            <td>
                                <button onClick={() => handleEdit(s)}>Update</button>
                                <button onClick={() => handleDelete(s.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default App;