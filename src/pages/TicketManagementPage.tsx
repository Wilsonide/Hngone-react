import React, { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import Layout from "@/components/Layout";
import { toast } from "sonner";
import TicketForm from "@/components/TicketForm";
import { type Ticket } from "@/types/ticket";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X } from "lucide-react";

const TicketManagementPage: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [editing, setEditing] = useState<Ticket | null>(null);

  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) {
      toast.error("Please log in to access ticket management");
      window.location.href = "/auth/login";
      return;
    }

    const stored = JSON.parse(
      localStorage.getItem("ticketapp_tickets") || "[]"
    );
    setTickets(stored);
  }, []);

  const saveTickets = (newTickets: Ticket[]) => {
    setTickets(newTickets);
    localStorage.setItem("ticketapp_tickets", JSON.stringify(newTickets));
  };

  const handleCreate = (data: Ticket) => {
    const newTicket = { ...data, id: nanoid() };
    const updated = [...tickets, newTicket];
    saveTickets(updated);
    toast.success("New ticket created");
  };

  const handleUpdate = (data: Ticket) => {
    if (!editing) return;
    const updated = tickets.map((t) =>
      t.id === editing.id ? { ...editing, ...data } : t
    );
    saveTickets(updated);
    toast.success("Ticket updated");
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this ticket?")) {
      const updated = tickets.filter((t) => t.id !== id);
      saveTickets(updated);
      toast.success("Ticket deleted");
    }
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "open":
        return "text-green-600 bg-green-100";
      case "in_progress":
        return "text-amber-600 bg-amber-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <Layout>
      <section className="py-16 max-w-[1440px] mx-auto px-4 relative">
        <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">
          Ticket Management
        </h1>

        {/* ✅ Create Ticket Form */}
        <div className="">
          <TicketForm onSubmit={handleCreate} />
        </div>

        {/* ✅ Ticket List */}
        <div>
          {tickets.length === 0 ? (
            <p className="text-gray-500 text-center mt-10">
              No tickets available.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tickets.map((ticket) => (
                <Card
                  key={ticket.id}
                  className="shadow-md border border-gray-100 rounded-2xl hover:shadow-lg transition"
                >
                  <CardContent className="p-5 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-lg text-gray-800">
                        {ticket.title}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(
                          ticket.status
                        )}`}
                      >
                        {ticket.status.replace("_", " ")}
                      </span>
                    </div>

                    {ticket.description && (
                      <p className="text-gray-600">{ticket.description}</p>
                    )}

                    <div className="flex justify-end gap-2 mt-3">
                      <Button
                        variant="outline"
                        onClick={() => setEditing(ticket)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => handleDelete(ticket.id!)}
                      >
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* ✅ Centered Edit Modal Overlay */}
        {editing && (
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-md mx-4 p-6 rounded-2xl shadow-2xl border border-blue-100 relative animate-fadeIn">
              <button
                onClick={() => setEditing(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-red-500 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">
                Edit Ticket
              </h2>

              <TicketForm onSubmit={handleUpdate} initialData={editing} />

              <div className="mt-5 flex justify-end">
                <Button
                  variant="outline"
                  className="text-gray-600 hover:bg-gray-100"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}
      </section>
    </Layout>
  );
};

export default TicketManagementPage;
