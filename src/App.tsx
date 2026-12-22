import { Route, Routes } from "react-router";
import { Sidebar } from "./components/Sidebar/Sidebar";
import { Navigation } from "./components/Navigation/Navigation";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { RoomsPage } from "./pages/RoomsPage";
import { RoomsDetailPage } from "./pages/RoomsDetailPage";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.content}>
        <Navigation />
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:roomId" element={<RoomsDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
