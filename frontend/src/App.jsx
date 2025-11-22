
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Login from './pages/Login'
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import DashboardContent from './componants/DashboardContent';
import Header from './componants/Header';
import Sidebar from './componants/Sidebar';
import UserDetails from './user/UserDetails';
import NotesPage from './contents/Notepage';
import Post from './contents/Post';
import Tasks from './contents/Tasks';

function App() {

  return (
   <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/dashboardcontent' element={<DashboardContent/>}/>
        <Route path='/header'element ={<Header/>}/>
        <Route path='/sidebar' element ={<Sidebar/>}/>
        <Route path='/user-details' element={<UserDetails/>}/>
        <Route path='/note' element={<NotesPage/>}/>
        <Route path='/post' element={<Post/>}/>
        <Route path='/tasks' element={<Tasks/>}/>

      </Routes>
    </Router>

  )
}

export default App
