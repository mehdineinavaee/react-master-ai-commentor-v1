import { useEffect, useState } from "react";
import { Box, Button, CircularProgress } from "@mui/material";
import { AddRounded, MessageRounded } from "@mui/icons-material";

import PageHeader from "../../../components/PageHeader";
import AutomaticMessageList from "./components/AutomaticMessageList";
import AutomaticMessagePreview from "./components/AutomaticMessagePreview";
import AutomaticMessageForm from "./components/AutomaticMessageForm";

import { mapAutomationsToMessages } from "./data/automaticMessagesData";

import useServices from "../../../utils/useServices";

const AutomaticMessages = () => {
  const { getMethod, postMethod, putMethod, patchMethod, deleteMethod } =
    useServices();

  const [messages, setMessages] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingMessage, setEditingMessage] = useState(null);

  const loadMessages = async () => {
    try {
      const response = await getMethod("/automations?type=direct");

      const automations =
        response?.data?.data?.data ?? response?.data?.data ?? [];

      const mappedMessages = mapAutomationsToMessages(automations);

      setMessages(mappedMessages);

      setSelectedId((currentId) => {
        if (
          currentId &&
          mappedMessages.some((message) => message.id === currentId)
        ) {
          return currentId;
        }

        return mappedMessages[0]?.id ?? null;
      });
    } catch (error) {
      setMessages([]);
      setSelectedId(null);
    }
  };

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);

      try {
        const response = await getMethod("/automations?type=direct");

        if (!mounted) {
          return;
        }

        const automations =
          response?.data?.data?.data ?? response?.data?.data ?? [];

        const mappedMessages = mapAutomationsToMessages(automations);

        setMessages(mappedMessages);
        setSelectedId(mappedMessages[0]?.id ?? null);
      } catch (error) {
        if (!mounted) {
          return;
        }

        setMessages([]);
        setSelectedId(null);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const selectedMessage =
    messages.find((message) => message.id === selectedId) ?? null;

  const handleToggle = async (id, checked) => {
    const previousMessages = messages;

    setMessages((current) =>
      current.map((message) =>
        message.id === id
          ? {
              ...message,
              active: checked,
            }
          : message,
      ),
    );

    try {
      const response = await patchMethod(`/automations/${id}/toggle`);

      const automation = response?.data?.data;

      if (!automation) {
        return;
      }

      setMessages((current) =>
        current.map((message) =>
          message.id === id
            ? {
                ...message,
                active: Boolean(automation.is_active),
              }
            : message,
        ),
      );
    } catch (error) {
      setMessages(previousMessages);
    }
  };

  const handleSelect = (id) => {
    setSelectedId(id);
  };

  const handleCreate = () => {
    setEditingMessage(null);
    setFormOpen(true);
  };

  const handleEdit = (id) => {
    const message = messages.find((item) => item.id === id);

    if (!message) {
      return;
    }

    setSelectedId(id);
    setEditingMessage(message);
    setFormOpen(true);
  };

  const handleDelete = async (id) => {
    const message = messages.find((item) => item.id === id);

    if (!message) {
      return;
    }

    const confirmed = window.confirm(
      `آیا از حذف «${message.title}» مطمئن هستید؟`,
    );

    if (!confirmed) {
      return;
    }

    setDeletingId(id);

    try {
      await deleteMethod("/automations", id);

      const remainingMessages = messages.filter((item) => item.id !== id);

      setMessages(remainingMessages);

      setSelectedId((currentId) => {
        if (currentId !== id) {
          return currentId;
        }

        return remainingMessages[0]?.id ?? null;
      });

      if (editingMessage?.id === id) {
        setFormOpen(false);
        setEditingMessage(null);
      }
    } catch (error) {
      // useServices handles request errors.
    } finally {
      setDeletingId(null);
    }
  };

  const handleCloseForm = () => {
    if (saving) {
      return;
    }

    setFormOpen(false);
    setEditingMessage(null);
  };

  const handleSubmit = async (data) => {
    setSaving(true);

    try {
      let response;

      if (editingMessage) {
        response = await putMethod(`/automations/${editingMessage.id}`, {
          ...data,
          type: "direct",
        });
      } else {
        response = await postMethod("/automations", {
          ...data,
          type: "direct",
        });
      }

      const automation = response?.data?.data;

      await loadMessages();

      if (automation?.id) {
        setSelectedId(automation.id);
      }

      setFormOpen(false);
      setEditingMessage(null);
    } catch (error) {
      // useServices handles request errors.
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box>
      <PageHeader
        title="پیام‌های خودکار"
        description="مدیریت پیام‌های خودکار"
        icon={MessageRounded}
        action={
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            onClick={handleCreate}
            sx={{
              borderRadius: 2.5,
              px: 2,
              py: 1,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            پیام جدید{" "}
          </Button>
        }
      />

      {loading ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            py: 8,
          }}
        >
          <CircularProgress />
        </Box>
      ) : (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 1fr) 340px",
            },
            gap: { xs: 3, lg: 5 },
            alignItems: "start",
          }}
        >
          <AutomaticMessageList
            messages={messages}
            selectedId={selectedId}
            onSelect={handleSelect}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
            deletingId={deletingId}
          />

          <AutomaticMessagePreview selectedMessage={selectedMessage} />
        </Box>
      )}

      <AutomaticMessageForm
        open={formOpen}
        message={editingMessage}
        loading={saving}
        onClose={handleCloseForm}
        onSubmit={handleSubmit}
      />
    </Box>
  );
};

export default AutomaticMessages;
