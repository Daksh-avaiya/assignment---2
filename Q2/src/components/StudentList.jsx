import React, { useState, useEffect } from 'react';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('all');

  useEffect(() => {
    fetch('/students.json')
      .then(res => res.json())
      .then(data => setStudents(data));
  }, []);

  const filteredStudents = students.filter(student => {
    const matchSearch = student.firstname.toLowerCase().includes(search.toLowerCase());
    const matchSem = semesterFilter === 'all' || student.semester.toString() === semesterFilter;
    return matchSearch && matchSem;
  });

  return (
    <div>
      <h2>9. Student Directory (Search & Filter)</h2>
      
      <div className="row my-3">
        <div className="col-md-6">
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search first name..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <select 
            className="form-control"
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
          >
            <option value="all">All Semesters</option>
            <option value="3">Semester 3</option>
            <option value="5">Semester 5</option>
            <option value="7">Semester 7</option>
          </select>
        </div>
      </div>

      <ul className="list-group">
        {filteredStudents.map(student => (
          <li key={student.id} className="list-group-item d-flex justify-content-between">
            <span>{student.firstname} {student.lastname}</span>
            <span>Sem: {student.semester} | Div: {student.div} | {student.gender}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentList;
