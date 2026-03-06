import { useState } from "react";
import api from "../api/axios"; // El archivo que creamos antes
import { Lock, User, Beaker, Loader2 } from "lucide-react";

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await api.post("/auth/login", credentials);
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data));
      window.location.href = "/dashboard";
    } catch (err) {
      setError("Credenciales incorrectas. Intente de nuevo.");
      console.error(err);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-md shadow-xl p-8 border border-gray-300">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-blue-800 p-3 rounded-full mb-4">
            <Beaker className="text-white w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-slate-800">
            Laboratorio Clínico
          </h1>
          <p className="text-slate-500 text-sm">
            Ingrese sus credenciales para continuar
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm text-center font-medium">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Usuario
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Ej: bionalista_01"
                onChange={(e) =>
                  setCredentials({ ...credentials, username: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="password"
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="••••••••"
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="cursor-pointer w-full bg-blue-800 hover:bg-blue-900 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-lg ${isLoading 
                ? 'bg-blue-600 cursor-not-allowed' 
                : 'bg-blue-700 hover:bg-blue-800 shadow-blue-200 text-white'}`}"
          >
            {isLoading ? (
              <>
                {/* Ubicamos el loader en el centro del botón */}
                <Loader2 className="inline-block content-center mr-2 h-5 w-5 animate-spin" />
              </>
            ) : (
              "Iniciar Sesión"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
