import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import './styles/variables.css';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Home />} />
          <Route path="build" element={<div>Build placeholder</div>} />
          <Route path="collaborate" element={<div>Collaborate placeholder</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
