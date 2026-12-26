function Logout() {
  const handleLogout = () => {
    // Remove login details
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to login page
    window.location.href = "/login";
  };

  return (
    <button
      onClick={handleLogout}
      className="rounded-lg cursor-pointer bg-blue-500 m-2 px-2 font-semibold text-white hover:bg-blue-500"
    >
      Logout
    </button>
  );
}

export default Logout;
