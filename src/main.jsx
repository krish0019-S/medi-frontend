import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from "react-router";

import Signup from './MEDI/axios/Signup.jsx'
import Login from './MEDI/axios/Login.jsx'
import DonorProfile from './MEDI/profile/Donorprofile.jsx';
import AvailMedicineForm from './MEDI/profile/Avail.jsx'
import NeedyProfilePage from './MEDI/profile/Neddyprofile.jsx'
import MedManager from './MEDI/manger/MedManger.jsx'




import TopBar from './topbar/TopBar.jsx';
import SearchMedi from './MEDI/manger/Searchmedi.jsx';
import IndexPage from './MEDI/index/indexpage.jsx';
import DonorDash from './MEDI/components/donor/DonorDash.jsx';
import NeedyDash from './MEDI/components/needy/NeedyDash.jsx'


function PrivateRoute({ children }) {
  let token = localStorage.getItem('token');
  return token ? children : <Navigate to="/"></Navigate>;
}

const hideAppLoader = () => {
  const loader = document.getElementById('app-loader');
  if (!loader || loader.dataset.dismissed === 'true') return;

  loader.dataset.dismissed = 'true';
  loader.classList.add('app-loader--hidden');

  const removeLoader = () => {
    if (loader && loader.parentNode) {
      loader.parentNode.removeChild(loader);
    }
  };

  loader.addEventListener('transitionend', removeLoader, { once: true });
  setTimeout(removeLoader, 1000);
};

function AppShell() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      hideAppLoader();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <BrowserRouter>
      <Routes>

        <Route>
        {/* <Route path="/" element={<TopBar />}> */}
          <Route path='/' element={<IndexPage />}></Route>
          <Route path="/login" element={<Login></Login>}></Route>
          <Route path="/signup" element={<Signup />}></Route>
        </Route>

        <Route>
          <Route path="/donordash" element={<PrivateRoute><DonorDash /></PrivateRoute>} />
          <Route path="/Profile" element={<PrivateRoute><DonorProfile /></PrivateRoute>} />
          <Route path="/AvailMed" element={<PrivateRoute><AvailMedicineForm /></PrivateRoute>} />
          <Route path="/Manager" element={<PrivateRoute><MedManager /></PrivateRoute>} />
          <Route path="/Logout" element={<PrivateRoute><Login /></PrivateRoute>} />
        </Route>


        <Route path="/needydash" element={<NeedyDash />} />
        <Route path="/NeedyProfile" element={<NeedyProfilePage />} />
        <Route path="/SearchMedi" element={<SearchMedi />} />
        <Route path="/Login" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppShell />
  </StrictMode>,
)
