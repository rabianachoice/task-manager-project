export default function TaskModal({
                                      form,
                                      errors,
                                      onChange,
                                      onClose,
                                      onSave,
                                      isEditing,
                                  }: any) {
    return (
        <div className="fixed inset-0 bg-gray flex items-center justify-center z-[9999]">
            <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg z-[10000]">
                <h2 className="text-xl font-semibold mb-4">
                    {isEditing ? "Update Task" : "Add Task"}
                </h2>

                <div className="grid grid-cols-2 gap-4">
                    {/* Title */}
                    <div>
                        <label>Title *</label>
                        <input
                            name="title"
                            value={form.title}
                            onChange={onChange}
                            className={`w-full p-2 border rounded ${
                                errors.title ? "border-red-500" : "border-gray-300"
                            }`}
                        />
                        {errors.title && <p className="text-red-500 text-sm">{errors.title}</p>}
                    </div>

                    {/* Status */}
                    <div>
                        <label>Status</label>
                        <select
                            name="status"
                            value={form.status}
                            onChange={onChange}
                            className="w-full p-2 border rounded"
                        >
                            <option>Pending</option>
                            <option>In Progress</option>
                            <option>Completed</option>
                            <option>On Hold</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div className="col-span-2">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={onChange}
                            className="w-full p-2 border rounded"
                            rows={3}
                        />
                    </div>

                    {/* Priority */}
                    <div>
                        <label>Priority</label>
                        <select
                            name="priority"
                            value={form.priority}
                            onChange={onChange}
                            className="w-full p-2 border rounded"
                        >
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                            <option>Urgent</option>
                        </select>
                    </div>

                    {/* Dates */}
                    <div>
                        <label>Start Date</label>
                        <input
                            type="date"
                            name="startDate"
                            value={form.startDate}
                            onChange={onChange}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <div>
                        <label>Due Date</label>
                        <input
                            type="date"
                            name="dueDate"
                            value={form.dueDate}
                            onChange={onChange}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                </div>

                {/* Buttons */}
                <div className="text-right mt-4">
                    <button className="px-4 py-2 border rounded mr-2" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={onSave}>
                        {isEditing ? "Update" : "Save"}
                    </button>
                </div>
            </div>
        </div>
    );
}
