import { createContext, useContext, useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const BASE = "https://dummyjson.com/users";
const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);

  /* ── FETCH ALL (paginated) ── */
  const fetchUsers = useCallback(async (skip = 0, limit = 12, search = "") => {
    setLoading(true);
    try {
      const url = search
        ? `${BASE}/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
        : `${BASE}?limit=${limit}&skip=${skip}`;
      const { data } = await axios.get(url);
      setUsers(data.users);
      setTotal(data.total);
    } catch {
      toast.error("Failed to fetch users. Check your connection.");
    } finally {
      setLoading(false);
    }
  }, []);

  /* ── ADD USER ── */
  const addUser = useCallback(async (payload) => {
    const id = toast.loading("Creating user…");
    try {
      const { data } = await axios.post(`${BASE}/add`, payload);
      // DummyJSON returns the new user with id; prepend locally
      setUsers((prev) => [data, ...prev]);
      setTotal((t) => t + 1);
      toast.success(`${data.firstName} added successfully!`, { id });
      return data;
    } catch {
      toast.error("Failed to create user.", { id });
      return null;
    }
  }, []);

  /* ── UPDATE USER ── */
  const updateUser = useCallback(async (id, payload) => {
    const tid = toast.loading("Saving changes…");
    try {
      const { data } = await axios.put(`${BASE}/${id}`, payload);
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...data } : u)),
      );
      toast.success("User updated successfully!", { id: tid });
      return data;
    } catch {
      toast.error("Failed to update user.", { id: tid });
      return null;
    }
  }, []);

  /* ── DELETE USER ── */
  const deleteUser = useCallback(async (id) => {
    const tid = toast.loading("Deleting user…");
    try {
      await axios.delete(`${BASE}/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setTotal((t) => t - 1);
      toast.success("User deleted.", { id: tid });
    } catch {
      toast.error("Failed to delete user.", { id: tid });
    }
  }, []);

  return (
    <UserContext.Provider
      value={{
        users,
        loading,
        total,
        fetchUsers,
        addUser,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUsers = () => useContext(UserContext);
