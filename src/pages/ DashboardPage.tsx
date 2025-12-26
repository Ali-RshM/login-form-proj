import { useTranslation } from "react-i18next";
import { useAuth } from "../shared/useAuth";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const { t } = useTranslation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center flex-col gap-6">
      <h1 className="text-3xl font-bold text-lime-600">
        {t("dashboard.welcome")}
      </h1>
      <button
        onClick={handleLogout}
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md cursor-pointer"
      >
        {t("dashboard.logout")}
      </button>
    </div>
  );
}
