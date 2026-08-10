import React from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';

import FunctionComponent from './components/FunctionComponent';
import ConditionalListNested from './components/ConditionalListNested';
import Counter from './components/Counter';
import UseStateRef from './components/UseStateRef';
import DigitalClock from './components/DigitalClock';
import ManualValidation from './components/ManualValidation';
import ThirdPartyValidation from './components/ThirdPartyValidation';
import EmployeeTable from './components/EmployeeTable';
import StudentList from './components/StudentList';

const App = () => {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2>React Tasks</h2>
        
        <nav className="d-flex flex-column gap-1">
          <a href="/q1.html" className="nav-link">
            Q1. CDN Approach
          </a>
          <NavLink to="/q2-1" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            1. Function Component
          </NavLink>
          <NavLink to="/q2-2" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            2. Conditional & Nested
          </NavLink>
          <NavLink to="/q2-3" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            3. Counter App
          </NavLink>
          <NavLink to="/q2-4" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            4. useState & useRef
          </NavLink>
          <NavLink to="/q2-5" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            5. Digital Clock
          </NavLink>
          <NavLink to="/q2-6" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            6. Manual Validation
          </NavLink>
          <NavLink to="/q2-7" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            7. 3rd Party Validation
          </NavLink>
          <NavLink to="/q2-8" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            8. Fetch Employees
          </NavLink>
          <NavLink to="/q2-9" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
            9. Student Directory
          </NavLink>
        </nav>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/q2-1" replace />} />
          <Route path="/q2-1" element={<FunctionComponent />} />
          <Route path="/q2-2" element={<ConditionalListNested />} />
          <Route path="/q2-3" element={<Counter />} />
          <Route path="/q2-4" element={<UseStateRef />} />
          <Route path="/q2-5" element={<DigitalClock />} />
          <Route path="/q2-6" element={<ManualValidation />} />
          <Route path="/q2-7" element={<ThirdPartyValidation />} />
          <Route path="/q2-8" element={<EmployeeTable />} />
          <Route path="/q2-9" element={<StudentList />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
