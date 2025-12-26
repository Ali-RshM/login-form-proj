import LoginForm from "./LoginForm";
import LanguageSwitcher from "./languageSelector";
export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <LoginForm />
      <LanguageSwitcher />
    </div>
  );
}
