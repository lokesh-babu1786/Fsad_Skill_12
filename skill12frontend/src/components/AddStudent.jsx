import React, { useState } from 'react';

const AddStudent = ({ onAdd, initialData, isEditMode, onUpdateFinish }) => {
    const [student, setStudent] = useState(initialData || { name: '', email: '', course: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditMode) {
            onUpdateFinish(student.id, student);
        } else {
            onAdd(student);
            setStudent({ name: '', email: '', course: '' }); // Clear form
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
            <input type="text" placeholder="Name" value={student.name} onChange={e => setStudent({...student, name: e.target.value})} required />
            <input type="email" placeholder="Email" value={student.email} onChange={e => setStudent({...student, email: e.target.value})} required />
            <input type="text" placeholder="Course" value={student.course} onChange={e => setStudent({...student, course: e.target.value})} required />
            <button type="submit">{isEditMode ? "Update" : "Add Student"}</button>
        </form>
    );
};

export default AddStudent;