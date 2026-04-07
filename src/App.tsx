import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Build from './pages/Build';
import Collaborate from './pages/Collaborate';
import './styles/variables.css';
import './styles/global.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Home />} />
          <Route path="build" element={<Build />} />
          <Route path="collaborate" element={<Collaborate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
