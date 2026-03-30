import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { UserProvider } from "./context/UserContext";
import Navbar from "./components/Navbar";
import UserList from "./pages/UserList";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <BrowserRouter
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <Navbar />
          <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/add" element={<AddUser />} />
            <Route path="/edit/:id" element={<EditUser />} />
          </Routes>
        </BrowserRouter>

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              fontFamily: "'Figtree', sans-serif",
              fontSize: "0.875rem",
              borderRadius: "10px",
            },
            success: {
              iconTheme: { primary: "#27ae60", secondary: "#fff" },
            },
            error: {
              iconTheme: { primary: "#c0392b", secondary: "#fff" },
            },
          }}
        />
      </UserProvider>
    </ThemeProvider>
  );
}
