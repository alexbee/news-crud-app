import { ArrowLeft, Newspaper, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const Header = () => {
  const location = useLocation();
  const isMainPage = location.pathname === "/";

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {!isMainPage && (
              <Link
                to="/"
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </Link>
            )}
            <Link to="/" className="flex items-center space-x-2">
              <Newspaper className="w-6 h-6 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Новости</h1>
            </Link>
          </div>

          {isMainPage && (
            <Link
              to="/news/add"
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Добавить
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};
