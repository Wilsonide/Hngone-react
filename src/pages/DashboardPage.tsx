import React, { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface Ticket {
  id?: string;
  title?: string;
  description?: string;
  status: "open" | "in_progress" | "closed";
}

interface User {
  name?: string;
  email: string;
}

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [, setTickets] = useState<Ticket[]>([]);
  const [openCount, setOpenCount] = useState(0);
  const [progressCount, setProgressCount] = useState(0);
  const [closedCount, setClosedCount] = useState(0);

  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      toast.error("Please log in to access the dashboard");
      navigate("/auth/login");
      return;
    }

    const userData = JSON.parse(session);
    setUser(userData);

    const storedTickets: Ticket[] = JSON.parse(
      localStorage.getItem("ticketapp_tickets") || "[]"
    );
    setTickets(storedTickets);

    // Count by status
    setOpenCount(storedTickets.filter((t) => t.status === "open").length);
    setProgressCount(
      storedTickets.filter((t) => t.status === "in_progress").length
    );
    setClosedCount(storedTickets.filter((t) => t.status === "closed").length);
  }, [navigate]);

  return (
    <Layout>
      <section className="py-20 px-6 flex flex-col items-center justify-center max-w-[1440px] mx-auto">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-700 mb-8 text-center">
          Welcome Back, {user?.name || "User"} 👋
        </h1>

        <p className="text-gray-600 text-center max-w-2xl mb-12">
          Here’s an overview of your current tickets and progress.
        </p>

        {/* ✅ Ticket Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {/* Open Tickets */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-blue-100 flex flex-col items-center justify-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              Open Tickets
            </h3>
            <p className="text-4xl font-bold text-gray-800">{openCount}</p>
          </div>

          {/* In Progress Tickets */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-amber-100 flex flex-col items-center justify-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-amber-600 mb-2">
              In Progress
            </h3>
            <p className="text-4xl font-bold text-gray-800">{progressCount}</p>
          </div>

          {/* Closed Tickets */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 flex flex-col items-center justify-center hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Closed</h3>
            <p className="text-4xl font-bold text-gray-800">{closedCount}</p>
          </div>
        </div>

        <div className="mt-12">
          <button
            onClick={() => navigate("/tickets")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-md transition"
          >
            Manage Tickets
          </button>
        </div>
      </section>
    </Layout>
  );
};

export default DashboardPage;
