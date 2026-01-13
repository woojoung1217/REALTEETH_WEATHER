import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryProvider } from "./QueryProvider";
import { HomePage, DetailPage } from "@/pages";

function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/detail/:id" element={<DetailPage />} />
        </Routes>
      </BrowserRouter>
    </QueryProvider>
  );
}

export default App;
