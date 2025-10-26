import React, { useEffect } from "react";
import { toast } from "sonner";
import { ticketSchema, type Ticket } from "@/types/ticket";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Input } from "./ui/input";

interface TicketFormProps {
  onSubmit: (data: Ticket) => void;
  initialData?: Ticket | null;
}

const TicketForm: React.FC<TicketFormProps> = ({ onSubmit, initialData }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Ticket>({
    resolver: zodResolver(ticketSchema),
    defaultValues: initialData || {
      title: "",
      description: "",
      status: "open",
    },
  });

  // Reset form when editing data changes
  useEffect(() => {
    reset(initialData || { title: "", description: "", status: "open" });
  }, [initialData, reset]);

  // Handle form submission
  const onFormSubmit = (data: Ticket) => {
    onSubmit(data);
    toast.success(`Ticket ${initialData ? "updated" : "created"} successfully`);
    if (!initialData) reset({ title: "", description: "", status: "open" });
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-blue-100 max-w-2xl mx-auto mb-10">
      <h2 className="text-xl font-semibold mb-4 text-gray-700 text-center">
        {initialData ? "Edit Ticket" : "Create New Ticket"}
      </h2>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        {/* Title */}
        <div>
          <Input
            {...register("title")}
            placeholder="Ticket title"
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <textarea
            {...register("description")}
            placeholder="Description (optional)"
            rows={3}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Status */}
        <div>
          <select
            {...register("status")}
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
          >
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
          {errors.status && (
            <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
        >
          {initialData ? "Update Ticket" : "Create Ticket"}
        </button>
      </form>
    </div>
  );
};

export default TicketForm;
