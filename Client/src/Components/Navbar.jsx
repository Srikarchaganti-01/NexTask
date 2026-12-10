import { logout } from "../API/Api";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout_get = async () => {
    try {
      await logout();
    } catch (err) {
      console.log(err.message);
    }
    window.location.href = "/Login";
  };

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-3 py-3 sm:px-6 sm:py-4">
      <h1 className="text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
        NexTask
      </h1>

      <div className="flex flex-wrap items-center justify-end gap-2 text-xs font-medium text-zinc-500 sm:gap-6 sm:text-sm">
        <button
          onClick={() => navigate("/tasks")}
          className="rounded-lg px-2 py-2 transition hover:text-black sm:px-3"
        >
          Tasks
        </button>

        <button
          onClick={() => navigate("/addtask")}
          className="rounded-lg px-2 py-2 transition hover:text-black sm:px-3"
        >
          Add
        </button>

        <button
          onClick={() => navigate("/groupchat")}
          className="rounded-lg px-2 py-2 transition hover:text-black sm:px-3"
        >
          Group Chat
        </button>

        <button
          onClick={logout_get}
          className="cursor-pointer rounded-full border-b-2 border-black/90 bg-black/95 px-3 py-2 text-white transition hover:bg-white hover:text-black sm:px-4"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
