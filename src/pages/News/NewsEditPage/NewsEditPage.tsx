import { Navigate, useParams } from "react-router-dom";

import { NewsFormContainer } from "@/components";
import { useAppSelector } from "@/hooks/redux";

export const NewsEditPage = () => {
  const { id } = useParams<{ id: string }>();
  const { news } = useAppSelector((state) => state.news);

  const newsItem = news.find((item) => item.id === id);

  if (!newsItem) {
    return <Navigate to="/" replace />;
  }

  return <NewsFormContainer isEdit news={newsItem} />;
};
