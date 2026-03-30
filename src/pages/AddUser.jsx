import { useUsers } from "../context/UserContext";
import UserForm from "../components/UserForm";

export default function AddUser() {
  const { addUser } = useUsers();

  return (
    <div className="page-content">
      <div className="page-wrapper">
        <div className="form-page">
          <h1 className="form-page-title">Add New User</h1>
          <p className="form-page-sub">
            Fill in the details below to create a new user account.
          </p>

          <div className="form-card">
            <UserForm
              onSubmit={addUser}
              submitLabel="✓ Create User"
              isEdit={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
