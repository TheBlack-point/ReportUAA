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
        <Route path="/" element={<ReporterAccess/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/report/new" element={<ProtectedRoute roles={['reporter']}><NewReport/></ProtectedRoute>}/>
        <Route path="/area-manager" element={<ProtectedRoute roles={['areaManager']}><AreaManager/></ProtectedRoute>}/>
        <Route path="/technician" element={<ProtectedRoute roles={['technician']}><Technician/></ProtectedRoute>}/>
        <Route path="/admin" element={<ProtectedRoute roles={['admin']}><Admin/></ProtectedRoute>}/>
        <Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes>
    </BrowserRouter>

  );
}

export default App;
