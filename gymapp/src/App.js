import './App.css';
import About from './components/About';
import Home from './components/Home';
import Navbar from './components/Navbar';
import { Route,Routes } from 'react-router-dom';
import Schedule from './components/Schedule';
import Classes from './components/Classes';
import Membership from './components/Membership';
import Registration from './components/Registration';
import Payment from './components/Payment';
import Help from './components/Help';
import Login from './components/Login'
import Signup from './components/Signup';
import Aminities from './components/Aminities';
import Profile from './components/Profile';
import Bookings from './components/Bookings';

function App() {
  return (
    <div className="App">
      <Navbar>
      </Navbar>
      <Routes>
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/schedule' element={<Schedule></Schedule>}></Route>
        <Route path='/classes' element={<Classes></Classes>}></Route>
        <Route path='/membership' element={<Membership></Membership>}></Route>
        <Route path='/registration' element={<Registration></Registration>}></Route>
        <Route path='/payment' element={<Payment></Payment>}></Route>
        <Route path='/help' element={<Help></Help>}></Route>
        <Route path='/login' element={<Login></Login>}></Route>
        <Route path='/signup' element={<Signup></Signup>}></Route>
        <Route path='/aminities' element={<Aminities></Aminities>}></Route>
        <Route path='/profile' element={<Profile></Profile>}></Route>
        <Route path='/bookings' element={<Bookings></Bookings>}></Route>
        
      </Routes>
    </div>
  );
}

export default App;