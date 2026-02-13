import { useState, useEffect } from "react";
import { useAuth } from "../context/authContext";
import { Button } from "@/components/ui/button";
import { Mail, CheckCircle, Eye } from "lucide-react";
import { getAllMessages, ContactMessage } from "../api/contact.api";

interface Message {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: "unseen" | "answered" | "old";
  createdAt: string;
  adminReply?: string;
}

const MessagesPage = () => {
  const { admin } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [filtered, setFiltered] = useState<Message[]>([]);
  const [filter, setFilter] = useState<"unseen" | "answered" | "all">("unseen");
  const [loading, setLoading] = useState(true);

  // Redirect non-admins
  useEffect(() => {
    if (!admin) {
      window.location.href = "/";
    }
  }, [admin]);

  // Fetch messages from API
  useEffect(() => {
    const fetchMessages = async () => {
      setLoading(true);
      try {
        const data: ContactMessage[] = await getAllMessages();
        const mapped: Message[] = data.map((msg) => ({
          id: msg._id,
          name: msg.name,
          email: msg.email,
          subject: msg.subject || "No Subject",
          message: msg.message,
          status: msg.status,
          createdAt: msg.createdAt,
          adminReply: msg.adminReply,
        }));

        // Sort by date descending
        const sorted = mapped.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        setMessages(sorted);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  // Filter messages whenever messages or filter changes
  useEffect(() => {
    if (filter === "all") {
      setFiltered(messages);
    } else {
      setFiltered(messages.filter((msg) => msg.status === filter));
    }
  }, [filter, messages]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg text-primary-foreground">
        Loading messages...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark text-primary-foreground p-4 md:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Admin Messages Panel
      </h1>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Button
          onClick={() => setFilter("unseen")}
          className={`${filter === "unseen" ? "bg-gray-800 text-white" : ""}`}
        >
          <Eye className="w-4 h-4 mr-2" /> Unseen
        </Button>
        <Button
          onClick={() => setFilter("answered")}
          className={`${filter === "answered" ? "bg-blue-500 text-white" : ""}`}
        >
          <CheckCircle className="w-4 h-4 mr-2" /> Answered
        </Button>
        <Button
          onClick={() => setFilter("all")}
          className={`${filter === "all" ? "bg-gray-500 text-white" : ""}`}
        >
          <Mail className="w-4 h-4 mr-2" /> All
        </Button>
      </div>

      {/* Messages List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.length === 0 ? (
          <p className="col-span-full text-center text-primary-foreground/70">
            No messages to display.
          </p>
        ) : (
          filtered.map((msg) => (
            <div
              key={msg.id}
              className={`bg-card p-4 rounded-xl shadow-md flex flex-col justify-between
                hover:shadow-xl transition-shadow border-l-4 ${
                  msg.status === "unseen"
                    ? "border-gray-800"
                    : msg.status === "answered"
                      ? "border-blue-500"
                      : "border-gray-400"
                }`}
            >
              <div className="mb-4">
                {/* Message Header */}
                <div className="bg-white/90 p-3 rounded-t-lg border-b border-gray-200 shadow-sm">
                  <h2 className="text-lg font-semibold text-gray-900 mb-1">
                    {msg.subject}
                  </h2>
                  <div className="text-sm text-gray-600 mb-1">
                    <span className="font-medium">From:</span> {msg.name} (
                    {msg.email})
                  </div>
                  <div className="text-xs text-gray-500">
                    <span className="font-medium">Sent:</span>{" "}
                    {new Date(msg.createdAt).toLocaleString()}
                  </div>
                </div>

                {/* Message Body */}
                <div className="bg-gray-50 p-4 rounded-b-lg text-gray-800 mb-2 shadow-inner">
                  {msg.message}
                </div>

                {/* Admin Reply */}
                {msg.adminReply && (
                  <div className="bg-blue-100 p-4 rounded-lg text-blue-800 border-l-4 border-blue-400 mb-2 shadow-sm">
                    <strong className="text-blue-700">Reply:</strong>{" "}
                    {msg.adminReply}
                  </div>
                )}

                {/* Status Button */}
                <Button
                  size="sm"
                  className={`mt-2 self-start font-medium ${
                    msg.status === "unseen"
                      ? "bg-yellow-200 text-yellow-800 hover:bg-yellow-300"
                      : msg.status === "answered"
                        ? "bg-green-200 text-green-800 hover:bg-green-300"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                   Reply
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MessagesPage;
