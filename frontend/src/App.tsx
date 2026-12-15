import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NewReport from './pages/NewReport';
import Login from './pages/Login';
import ReporterAccess from './pages/ReporterAccess';
import AreaManager from './pages/AreaManager/AreaManager';
import Technician from './pages/Technician/Technician';
import Admin from './pages/Admin/Admin';
import ProtectedRoute from './components/ProtectedRoute';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<Navigate to="/reportuaa" replace/>}/>
        <Route path="/ad-reportuaa" element={<Navigate to="/ad-reportuaa/login" replace/>}/>
        <Route path="/reportuaa" element={<ReporterAccess/>}/>
        <Route path="/ad-reportuaa/login" element={<Login/>}/>
        <Route path="/reportuaa/report/new" element={<ProtectedRoute roles={['reporter']}><NewReport/></ProtectedRoute>}/>
        <Route path="/ad-reportuaa/area-manager" element={<ProtectedRoute roles={['areaManager']}><AreaManager/></ProtectedRoute>}/>
        <Route path="/ad-reportuaa/technician" element={<ProtectedRoute roles={['technician']}><Technician/></ProtectedRoute>}/>
        <Route path="/ad-reportuaa/admin" element={<ProtectedRoute roles={['admin']}><Admin/></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>

  );
}

export default App;
