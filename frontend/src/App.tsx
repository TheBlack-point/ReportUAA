import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NewReport from './pages/NewReport';
import Login from './pages/Login';
import AreaManager from './pages/AreaManager/AreaManager';

function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>}/>
        <Route path="/report/new" element={<NewReport/>}/>
        <Route path="/area-manager" element={<AreaManager/>}/>
      </Routes>
    </BrowserRouter>

  );
}

export default App;