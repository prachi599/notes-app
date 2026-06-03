import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import MyNotes from "./pages/MyNotes";
import Categories from "./pages/Categories";
import NoteDetails from "./pages/NoteDetails";
import EditNote from "./pages/EditNote";
import Layout from "./components/Layout";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  return (
    <BrowserRouter>
      <Routes>

        {/* Public routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Private routes with Layout */}
        {isLoggedIn && (
          <Route element={<Layout />}>
            <Route path="/notes" element={<MyNotes />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/notes/:id" element={<NoteDetails />} />
            <Route path="/notes/:id/edit" element={<EditNote />} />
          </Route>
        )}

      </Routes>
    </BrowserRouter>
  );
}

export default App;