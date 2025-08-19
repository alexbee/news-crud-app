import { Calendar, Edit, Newspaper, Plus, Trash2, User } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

import { formatDate } from "@/lib/dates";
import type { News } from "@/store/news/types";

type NewsListProps = {
  news: News[];
  deleteConfirmId?: string | null;
  onDelete?: (id: string) => void;
  onCancelDelete?: () => void;
  onConfirmDelete?: (id: string) => void;
};

export const NewsList: React.FC<NewsListProps> = ({
  news = [],
  deleteConfirmId,
  onDelete,
  onCancelDelete,
  onConfirmDelete,
}) => {
  if (news.length === 0) {
    return (
      <div className="text-center py-12">
        <Newspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-gray-600 mb-2">
          Новостей пока нет
        </h2>
        <p className="text-gray-500 mb-6">
          Добавьте первую новость, чтобы начать
        </p>
        <Link
          to="/news/add"
          className="inline-flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Добавить новость</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">
          Все новости ({news.length})
        </h2>
      </div>

      <div className="grid gap-6">
        {news.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900 leading-tight pr-4">
                  {item.title}
                </h3>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <Link
                    to={`/news/edit/${item.id}`}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Редактировать"
                  >
                    <Edit className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => onConfirmDelete?.(item.id)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Удалить"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-gray-700 mb-4 line-clamp-3">{item.content}</p>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-gray-500 space-y-2 sm:space-y-0">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <User className="w-4 h-4" />
                    <span>{item.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(item.createdAt)}</span>
                  </div>
                </div>
                {item.updatedAt !== item.createdAt && (
                  <div className="text-xs text-gray-400">
                    Обновлено: {formatDate(item.updatedAt)}
                  </div>
                )}
              </div>
            </div>

            {deleteConfirmId === item.id && (
              <div className="border-t bg-gray-50 px-6 py-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">
                    Удалить эту новость?
                  </span>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={onCancelDelete}
                      className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1 rounded transition-colors"
                    >
                      Отмена
                    </button>
                    <button
                      onClick={() => onDelete?.(item.id)}
                      className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition-colors"
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
