import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import '../src/self_2.scss'

import Slide from './comp/Slide';
import Profile from './comp/Profile';
import SignUp from './comp/SignUp';




function App() {
  return (
    <Router>
      <div className='bg'>
      
      <header>
        <p>UI/UX Desgin</p>
        <span>
          <nav><NavLink to="/slide">Slide</NavLink></nav>
          <nav><NavLink to="/profile">Profile</NavLink></nav>
          <nav><NavLink to="/sign up">Sign up</NavLink></nav>
          <nav><NavLink to="/contact">Contact</NavLink></nav>
        </span>
      </header>

      <Routes>
        <Route path='/slide' element={<Slide />}></Route>
      </Routes>
      <Routes>
        <Route path='/profile' element={<Profile />}></Route>
      </Routes>
      <Routes>
        <Route path='/sign up' element={<SignUp />}></Route>
      </Routes>
    </div>
    </Router>
  );
}

export default App;

