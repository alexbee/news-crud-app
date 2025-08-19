import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { Layout } from "@/components";
import { NewsAddPage, NewsEditPage, NewsListPage } from "@/pages";
import { store } from "@/store/store";

const baseUrl = import.meta.env.PROD ? "/news-crud-app" : "";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <NewsListPage />,
        },
        {
          path: "news/add",
          element: <NewsAddPage />,
        },
        {
          path: "news/edit/:id",
          element: <NewsEditPage />,
        },
      ],
    },
  ],
  {
    basename: baseUrl,
  },
);

export const App = () => {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-50">
        <RouterProvider router={router} />
      </div>
    </Provider>
  );
};
