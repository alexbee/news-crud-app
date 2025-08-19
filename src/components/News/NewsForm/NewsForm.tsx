import { Save, X } from "lucide-react";
import React from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import { Input, Textarea } from "@/components/ui";

type FormData = {
  title: string;
  content: string;
  author: string;
};

type NewsFormProps = {
  isEdit: boolean;
  error: string | null;
  register: UseFormRegister<FormData>;
  errors: FieldErrors<FormData>;
  isSubmitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
};

export const NewsForm = ({
  isEdit,
  error,
  register,
  errors,
  isSubmitting,
  onSubmit,
  onCancel,
}: NewsFormProps) => {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-900">
            {isEdit ? "Редактировать новость" : "Добавить новость"}
          </h2>
        </div>

        <form onSubmit={onSubmit} className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Заголовок
            </label>
            <Input
              id="title"
              type="text"
              {...register("title", {
                required: "Заголовок обязателен",
                minLength: {
                  value: 3,
                  message: "Заголовок должен содержать минимум 3 символов",
                },
                maxLength: {
                  value: 100,
                  message: "Заголовок не должен превышать 100 символов",
                },
              })}
              error={!!errors.title}
              placeholder="Введите заголовок новости"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="content"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Содержание
            </label>
            <Textarea
              id="content"
              rows={8}
              {...register("content", {
                required: "Содержание обязательно",
                minLength: {
                  value: 10,
                  message: "Содержание должно содержать минимум 10 символов",
                },
              })}
              error={!!errors.content}
              placeholder="Введите текст новости"
            />
            {errors.content && (
              <p className="mt-1 text-sm text-red-600">
                {errors.content.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="author"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Автор
            </label>
            <Input
              id="author"
              type="text"
              {...register("author", {
                required: "Автор обязателен",
                minLength: {
                  value: 2,
                  message: "Имя автора должно содержать минимум 2 символа",
                },
                maxLength: {
                  value: 50,
                  message: "Имя автора не должен превышать 50 символов",
                },
              })}
              error={!!errors.author}
              placeholder="Введите имя автора"
            />
            {errors.author && (
              <p className="mt-1 text-sm text-red-600">
                {errors.author.message}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>
                {isSubmitting
                  ? "Сохранение..."
                  : isEdit
                    ? "Обновить"
                    : "Создать"}
              </span>
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Отмена</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
