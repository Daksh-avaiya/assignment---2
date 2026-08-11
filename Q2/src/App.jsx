import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';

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
    <div className="container mt-4">
      <h1 className="text-center mb-4">React Assignment Q2</h1>
      
      {/* Bootstrap Navigation */}
      <nav className="mb-4 p-3 bg-light border rounded">
        <ul className="nav nav-pills flex-column flex-sm-row gap-2">
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-1">1. Function Component</Link></li>
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-2">2. Conditional & Nested</Link></li>
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-3">3. Counter</Link></li>
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-4">4. useState & useRef</Link></li>
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-5">5. Digital Clock</Link></li>
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-6">6. Manual Validation</Link></li>
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-7">7. 3rd Party Validation</Link></li>
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-8">8. Fetch Employees</Link></li>
          <li className="nav-item"><Link className="nav-link bg-white border" to="/q2-9">9. Student Directory</Link></li>
        </ul>
      </nav>

      {/* Routes */}
      <div className="card p-4 shadow-sm">
        <Routes>
          <Route path="/" element={<h4>Please select a component from above.</h4>} />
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
      </div>
    </div>
  );
};

export default App;
