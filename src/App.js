import './App.css';
import StudentList from './pages/StudentList';
import TodoItem from './components/TodoItem';
import TodoList from './components/TodoList';
import TodoPage from './pages/TodoPage';
import ThemeProvider from './hooks/theme/ThemeProvider';
import Header from './components/Header';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import User from './pages/User';
import AuthProvider from './hooks/auth/AuthProvider';
import Login from './pages/Login';
import PrivateRoute from './routers/private';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/home' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/contact' element={
            <PrivateRoute allowedRoles={['admin']}>
              <Contact />
            </PrivateRoute>
          } />
          <Route path='/users/:id' element={<User />} />
          <Route path='/dashboard' element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
