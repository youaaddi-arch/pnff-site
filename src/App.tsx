import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Formations from "./pages/Formations";
import FormationDetail from "./pages/FormationDetail";
import Candidature from "./pages/Candidature";
import Alternance from "./pages/Alternance";
import JeRecrute from "./pages/JeRecrute";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/formations" element={<Formations />} />
          <Route path="/formations/:slug" element={<FormationDetail />} />
          <Route path="/candidature" element={<Candidature />} />
          <Route path="/alternance" element={<Alternance />} />
          <Route path="/je-recrute" element={<JeRecrute />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  );
}
