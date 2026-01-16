import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import Lista from "../pages/Lista";
import Item from "../pages/Item";
import { PrivateRoute } from "./PrivateRoute";
import ProtectedLayout from "../components/ProtectedLayout";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLICA */}
        <Route path="/login" element={<Login />} />

        {/* HOME */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <ProtectedLayout>
                <Home />
              </ProtectedLayout>
            </PrivateRoute>
          }
        />

        {/* LISTAS */}
        <Route
          path="/listas/:genero"
          element={
            <PrivateRoute>
              <ProtectedLayout>
                <ListaWrapper />
              </ProtectedLayout>
            </PrivateRoute>
          }
        />

        {/* ITEM */}
        <Route
          path="/items/:id"
          element={
            <PrivateRoute>
              <ProtectedLayout>
                <ItemWrapper />
              </ProtectedLayout>
            </PrivateRoute>
          }
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

function ListaWrapper() {
  const { genero } = useParams();
  if (!genero) return null;
  return <Lista genero={genero} />;
}

function ItemWrapper() {
  const { id } = useParams();
  if (!id) return null;
  return <Item id={Number(id)} />;
}
