import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import ClassesPage from "./pages/ClassesPage.jsx";
import InstancesPage from "./pages/InstancesPage.jsx";
import MethodsPage from "./pages/MethodsPage.jsx";
import PropertiesPage from "./pages/PropertiesPage.jsx";
import CMFloatAd from "./cmFloatAd";


const PAGES = {
  home: Home,
  classes: ClassesPage,
  instances: InstancesPage,
  methods: MethodsPage,
  properties: PropertiesPage,
};

export default function App() {
  const [page, setPage] = useState("home");

  function navigate(id) {
    setPage(id);
    window.scrollTo(0, 0);
  }

  const PageComponent = PAGES[page] || Home;

  return (
    <>
      <Header page={page} onNavigate={navigate} />
      <main style={{ flex: 1 }}>
        <PageComponent onNavigate={navigate} />
      </main>
      <CMFloatAd />
      <Footer />
    </>
  );
}
