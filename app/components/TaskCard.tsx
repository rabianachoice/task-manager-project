import { Pencil, Trash } from "lucide-react";

export default function TaskCard({ task, onEdit, onDelete }: any) {
    return (
        <div className="bg-white shadow p-4 rounded-lg">
            <div className="flex justify-between text-sm text-gray-600">
        <span>
          <strong>Status:</strong> {task.status}
        </span>

                <div className="flex gap-2">
                    <button onClick={onEdit} className="bg-blue-600 p-1 rounded text-white">
                        <Pencil size={14} />
                    </button>
                    <button onClick={onDelete} className="bg-red-600 p-1 rounded text-white">
                        <Trash size={14} />
                    </button>
                </div>
            </div>

            <h3 className="text-lg font-semibold mt-3">{task.title}</h3>
            {task.description && <p className="text-gray-700 mt-1">{task.description}</p>}

            <div className="text-sm text-gray-500 mt-3">
                <p>
                    <strong>Priority:</strong> {task.priority}
                </p>
                <p>
                    <strong>Start:</strong> {task.startDate || "—"}
                </p>
                <p>
                    <strong>Due:</strong> {task.dueDate || "—"}
                </p>
            </div>
        </div>
    );
}
