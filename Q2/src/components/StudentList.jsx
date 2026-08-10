import React, { useState, useEffect } from 'react';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [search, setSearch] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');

  useEffect(() => {
    fetch('/students.json')
      .then(res => res.json())
      .then(data => {
        setStudents(data);
        setLoading(false);
      });
  }, []);

  const filteredStudents = students.filter(student => {
    const matchSearch = student.firstname.toLowerCase().includes(search.toLowerCase());
    const matchSem = semesterFilter === 'all' || student.semester.toString() === semesterFilter;
    const matchGender = genderFilter === 'all' || student.gender === genderFilter;
    
    return matchSearch && matchSem && matchGender;
  });

  return (
    <div className="premium-card">
      <h2 className="mb-4">9. Student Directory (Search & Filter)</h2>
      
      <div className="row mb-4">
        <div className="col-md-6 mb-3">
          <input 
            type="text" 
            className="form-control-custom m-0" 
            placeholder="Search by first name..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3 mb-3">
          <select 
            className="form-control-custom m-0"
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
          >
            <option value="all">All Semesters</option>
            <option value="3">Semester 3</option>
            <option value="5">Semester 5</option>
            <option value="7">Semester 7</option>
          </select>
        </div>
        <div className="col-md-3 mb-3">
          <select 
            className="form-control-custom m-0"
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
          >
            <option value="all">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center p-4">Loading...</div>
      ) : (
        <div className="row g-4">
          {filteredStudents.length > 0 ? (
            filteredStudents.map(student => (
              <div className="col-md-4" key={student.id}>
                <div className="p-3 rounded border border-secondary text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
                  <div className="mb-2">
                    <span className="fs-1">{student.gender === 'Male' ? '👨‍🎓' : '👩‍🎓'}</span>
                  </div>
                  <h4 className="mb-1">{student.firstname} {student.lastname}</h4>
                  <p className="text-muted mb-2 text-sm">Sem {student.semester} | Div {student.div}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center text-muted">No students found.</div>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentList;
