import './Styles/App.css';
import AnouncementBar from './Components/Header/AnouncementBar';
import Navbar from './Components/Header/Navbar';
import Footer from './Components/Footer/Footer';
import HomePages from './Views/HomePages';
import Plant from './Views/Plant';
import Dungcu from './Views/Dungcu';
import LoginSignup from './Views/LoginSignup';
import HocHoi from './Views/HocHoi';
import HocHoiDetail from './Views/HocHoiDetail';
import Gift from './Views/Gift';
import Giftcard from './Views/Giftcard';
import Gioithieu from './Views/Gioithieu';
import ProductDetail from './Views/ProductDetail'; // NHỚ IMPORT FILE CHI TIẾT
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

function App() {
  return (  
    <div className="App">
      <Router>
        <AnouncementBar />
        <Navbar />
        <Routes>
          <Route path='/' element={<HomePages />} />
          <Route path='/CT' element={<Plant />} />
          <Route path='/CT/72' element={<ProductDetail />} />
          <Route path='/DC' element={<Dungcu />} />
          <Route path='/DC/:id' element={<ProductDetail />} />
          <Route path='/HH' element={<HocHoi />} />
          <Route path='/HH/:id' element={<HocHoiDetail />} />
          <Route path='/QT' element={<Gift />} />
          <Route path='/TQT' element={<Giftcard />} />
          <Route path='/LoginSignup' element={<LoginSignup />} />
          <Route path='/GT' element={<Gioithieu />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
