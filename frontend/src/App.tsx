import Home from "./screens/Home";
import Nav from './components/Nav';
import Upload from './screens/Upload';
import Chat from './screens/Chat';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className="pb-20">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </div>


    </BrowserRouter>
  );
}

export default App;
