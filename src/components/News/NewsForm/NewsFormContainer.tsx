import { type FC, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { NewsForm } from "@/components/News/NewsForm";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { addNews, updateNews } from "@/store/news/slice";
import type { News } from "@/store/news/types";

type FormData = {
  title: string;
  content: string;
  author: string;
};

type NewsFormContainerProps = {
  news?: News;
  isEdit?: boolean;
};

export const NewsFormContainer: FC<NewsFormContainerProps> = ({
  news,
  isEdit = false,
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state) => state.news);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<FormData>({
    defaultValues: {
      title: "",
      content: "",
      author: "",
    },
  });

  useEffect(() => {
    if (isEdit && news) {
      setValue("title", news.title);
      setValue("content", news.content);
      setValue("author", news.author);
    }
  }, [isEdit, news, setValue]);

  const onSubmit = async (data: FormData) => {
    try {
      if (isEdit && news) {
        dispatch(
          updateNews({
            ...news,
            ...data,
          }),
        );
      } else {
        dispatch(addNews(data));
      }
      navigate("/");
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  const onCancel = () => {
    navigate("/");
  };

  return (
    <NewsForm
      isEdit={isEdit}
      error={error}
      register={register}
      errors={errors}
      isSubmitting={isSubmitting}
      onSubmit={handleSubmit(onSubmit)}
      onCancel={onCancel}
    />
  );
};
