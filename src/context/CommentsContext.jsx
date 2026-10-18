import { createContext, useState } from "react";
import useServices from "../utils/useServices";

const CommentsContext = createContext(null);
CommentsContext.displayName = "CommentsContext";

export default CommentsContext;

export const CommentsContextProvider = ({ children }) => {
  const {
    getMethod,
    postMethod,
    patchMethod,
    deleteMethod,
  } = useServices();

  const [comments, setComments] = useState({
    loading: false,
    data: [],
    status: 0,
    pagination: {
      page: 1,
      rows: 15,
      from: 0,
      to: 0,
      total: 0,
      lastPage: 1,
    },
  });

  const [commentStats, setCommentStats] = useState({
    loading: false,
    data: null,
    status: 0,
  });

  const [commentReplyLoading, setCommentReplyLoading] = useState(false);

  async function getComments(filters = {}) {
    setComments((prev) => ({ ...prev, loading: true }));

    try {
      const params = new URLSearchParams();

      if (filters?.page) {
        params.append("page", filters.page);
      }

      if (filters?.status) {
        params.append("status", filters.status);
      }

      if (filters?.account_id) {
        params.append("account_id", filters.account_id);
      }

      if (filters?.media_type) {
        params.append("media_type", filters.media_type);
      }

      if (filters?.search) {
        params.append("search", filters.search);
      }

      const query = params.toString();

      const response = await getMethod(
        `/comments${query ? `?${query}` : ""}`,
      );

      const data = await response?.data;
      const status = response?.status ?? 0;
      setComments((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setComments((prev) => ({
          ...prev,
          data: data?.data?.data ?? [],
          pagination: {
            ...prev.pagination,
            page: data?.data?.current_page ?? 1,
            from: data?.data?.from ?? 0,
            to: data?.data?.to ?? 0,
            total: data?.data?.total ?? 0,
            lastPage: data?.data?.last_page ?? 1,
          },
        }));
      }
    } catch (ex) {
      console.error("Failed to fetch comments", ex);
    } finally {
      setComments((prev) => ({ ...prev, loading: false }));
    }
  }

  async function getCommentStats() {
    setCommentStats((prev) => ({ ...prev, loading: true }));

    try {
      const response = await getMethod("/comments/stats");

      const data = await response?.data;
      const status = response?.status ?? 0;

      setCommentStats((prev) => ({ ...prev, status }));

      if (status >= 200 && status <= 206) {
        setCommentStats((prev) => ({
          ...prev,
          data: data?.data,
        }));
      }
    } catch (ex) {
      console.error("Failed to fetch comment stats", ex);
    } finally {
      setCommentStats((prev) => ({ ...prev, loading: false }));
    }
  }

  async function replyToComment(id, body) {
    setCommentReplyLoading(true);

    try {
      const response = await postMethod(`/comments/${id}/reply`, { body });

      const status = response?.status ?? 0;

      if (status >= 200 && status <= 206) {
        const updated = response?.data?.data;

        setComments((prev) => ({
          ...prev,
          data: prev.data.map((item) =>
            item?.id === updated?.id ? updated : item,
          ),
        }));

        getCommentStats();
      }

      return response;
    } finally {
      setCommentReplyLoading(false);
    }
  }

  async function aiReplyToComment(id) {
    const response = await postMethod(`/comments/${id}/ai-reply`);

    return response;
  }

  async function updateCommentStatus(id, statusValue) {
    const response = await patchMethod(`/comments/${id}/status`, {
      status: statusValue,
    });

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      const updated = response?.data?.data;

      setComments((prev) => ({
        ...prev,
        data: prev.data.map((item) =>
          item?.id === updated?.id ? updated : item,
        ),
      }));

      getCommentStats();
    }

    return response;
  }

  async function deleteComment(id) {
    const response = await deleteMethod(`/comments/${id}`);

    const status = response?.status ?? 0;

    if (status >= 200 && status <= 206) {
      setComments((prev) => ({
        ...prev,
        data: prev.data.filter((item) => item?.id !== id),
        pagination: {
          ...prev.pagination,
          total: Math.max(0, prev.pagination.total - 1),
        },
      }));

      getCommentStats();
    }

    return response;
  }

  const contextData = {
    comments,
    setComments,
    getComments,

    commentStats,
    getCommentStats,

    commentReplyLoading,
    replyToComment,
    aiReplyToComment,
    updateCommentStatus,
    deleteComment,
  };

  return (
    <CommentsContext.Provider value={contextData}>
      {children}
    </CommentsContext.Provider>
  );
};
