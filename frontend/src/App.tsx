import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NewReport from './pages/NewReport';
import Login from './pages/Login';
import AreaManager from './pages/AreaManager/AreaManager';
import Technician from './pages/Technician/Technician';
import Admin from './pages/Admin/Admin';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/report/new" element={<NewReport/>}/>
        <Route path="/area-manager" element={<AreaManager/>}/>
        <Route path="/technician" element={<Technician/>}/>
        <Route path="/admin" element={<Admin/>}/>
      </Routes>
    </BrowserRouter>

  );
}

export default App;