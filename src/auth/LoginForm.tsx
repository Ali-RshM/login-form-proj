import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./login.schema";
import { useTranslation } from "react-i18next";
import { useAuth } from "../shared/useAuth";
import { useNavigate } from "react-router-dom";
import { loginApi } from "./auth.api";
import { useState } from "react";
import ErrorModal from "../shared/ErrorModal";
type LoginFormValues = {
  username: string;
  password: string;
};
function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const translateErrorMessage = (errorMessage: string): string => {
    if (errorMessage === "Invalid username or password") {
      return t("errors.invalidCredentials");
    }
    return errorMessage;
  };

  const onsubmit = async (data: LoginFormValues) => {
    try {
      setLoading(true);
      setErrorMessage("");

      const token = await loginApi(data);

      login(token);
      navigate("/dashboard");
    } catch (err) {
      const translatedMessage = translateErrorMessage((err as Error).message);
      setErrorMessage(translatedMessage);
      setShowErrorModal(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white">
            {t("login.title")}
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form onSubmit={handleSubmit(onsubmit)} className="space-y-6">
            <div>
              <label
                htmlFor="username"
                className="block text-sm/6 font-medium text-gray-100"
              >
                {t("login.username")}
              </label>
              <div className="mt-2">
                <input
                  {...register("username")}
                  id="username"
                  type="text"
                  autoComplete="username"
                  className={`
    block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white
    border
    placeholder:text-gray-500
    sm:text-sm/6
    ${
      errors.username
        ? "border-red-500 focus:ring-2 focus:ring-red-500/30"
        : "border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
    }
    focus:outline-none
  `}
                />
              </div>
              {errors.username && (
                <p className="mt-1 text-sm text-red-400">
                  {t(errors.username?.message as string)}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="block text-sm/6 font-medium text-gray-100"
                >
                  {t("login.password")}
                </label>
              </div>
              <div className="mt-2">
                <input
                  {...register("password")}
                  id="password"
                  type="password"
                  autoComplete="current-password"
                  className={`
    block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white
    border
    placeholder:text-gray-500
    sm:text-sm/6
    ${
      errors.password
        ? "border-red-500 focus:ring-2 focus:ring-red-500/30"
        : "border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
    }
    focus:outline-none
  `}
                />
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-400">
                  {t(errors.password?.message as string)}
                </p>
              )}
            </div>

            <div>
              <button
                type="submit"
                disabled={!isValid || loading}
                className={`
    flex w-full justify-center rounded-md px-3 py-1.5 text-sm font-semibold text-white
    transition
    ${
      !isValid || loading
        ? "bg-gray-600 cursor-not-allowed opacity-60"
        : "bg-indigo-500 hover:bg-indigo-400 cursor-pointer"
    }
  `}
              >
                {loading ? t("login.loading") : t("login.submit")}
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            {t("login.notMember")}{" "}
            <span className="font-semibold text-indigo-400 hover:text-indigo-300 inline cursor-pointer">
              {t("login.signUp")}
            </span>
          </p>
        </div>
      </div>

      <ErrorModal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        message={errorMessage}
      />
    </>
  );
}
export default LoginForm;
