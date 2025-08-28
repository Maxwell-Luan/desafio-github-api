import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./routes/Header";
import Home from "./routes/Header/Home";
import SearchPage from "./routes/Header/SearchPage";
import Profile from "./routes/Header/SearchPage/Profile";
import NotFound from "./routes/Header/SearchPage/NotFound";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Header />}>
          <Route index element={<Home />} />
          <Route path="search-page" element={<SearchPage />}>
            <Route path="profile/:profileName" element={<Profile />} />
            <Route path="not-found" element={<NotFound />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
