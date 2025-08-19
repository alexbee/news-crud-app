import { useState } from "react";

import { NewsList } from "@/components";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { deleteNews } from "@/store/news/slice";

export const NewsListPage = () => {
  const { news } = useAppSelector((state) => state.news);
  const dispatch = useAppDispatch();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    dispatch(deleteNews(id));
    setDeleteConfirm(null);
  };

  const handleCancelDelete = () => {
    setDeleteConfirm(null);
  };

  return (
    <NewsList
      news={news}
      deleteConfirmId={deleteConfirm}
      onDelete={handleDelete}
      onCancelDelete={handleCancelDelete}
      onConfirmDelete={(id) => setDeleteConfirm(id)}
    />
  );
};
