import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Home from "./pages/home";
import Form from "./pages/form";
import Detail from "./pages/detail";
import Footer from "./components/footer/footer";

const App = () => {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Form />} />
        <Route path="/movie/:id" element={<Detail />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
