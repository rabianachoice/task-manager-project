"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import TaskModal from "./components/TaskModal";
import TaskCard from "./components/TaskCard";

type Task = {
    id: number;
    title: string;
    description?: string;
    status?: string;
    startDate?: string;
    dueDate?: string;
    priority?: string;
    completed: boolean;
};

type TaskForm = {
    title: string;
    description: string;
    status: string;
    startDate: string;
    dueDate: string;
    priority: string;
};

export default function Page() {
    const Map = dynamic(() => import("./components/Map"), { ssr: false });

    const [tasks, setTasks] = useState<Task[]>([]);
    const [form, setForm] = useState<TaskForm>({
        title: "",
        description: "",
        status: "Pending",
        startDate: "",
        dueDate: "",
        priority: "Medium",
    });

    const [showModal, setShowModal] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [errors, setErrors] = useState({ title: "" });

    // Fetch tasks on load
    useEffect(() => {
        fetch("/api/tasks")
            .then((res) => res.json())
            .then(setTasks);
    }, []);

    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (e.target.name === "title") setErrors({ title: "" });
    };

    const saveTask = async () => {
        if (!form.title.trim()) {
            setErrors({ title: "Title is required" });
            return;
        }

        const url = editingTask ? `/api/tasks/${editingTask.id}` : `/api/tasks`;
        const method = editingTask ? "PUT" : "POST";

        const res = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });

        const data = await res.json();

        if (editingTask) {
            setTasks(tasks.map((t) => (t.id === data.id ? data : t)));
        } else {
            setTasks([...tasks, data]);
        }

        resetForm();
    };

    const resetForm = () => {
        setForm({
            title: "",
            description: "",
            status: "Pending",
            startDate: "",
            dueDate: "",
            priority: "Medium",
        });
        setEditingTask(null);
        setShowModal(false);
    };

    const deleteTask = async (id: number) => {
        if (!confirm("Are you sure?")) return;

        await fetch(`/api/tasks/${id}`, { method: "DELETE" });
        setTasks(tasks.filter((t) => t.id !== id));
    };

    return (
        <div className="p-8 max-w-7xl mx-auto mt-10 bg-gray-100 rounded">
            <div className="flex justify-between mb-6">
                <h1 className="text-2xl font-bold">Task Manager</h1>

                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                    onClick={() => setShowModal(true)}
                >
                    Add Task
                </button>
            </div>

            <Map />

            {/* Task Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6">
                {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={() => {
                            setEditingTask(task);
                            setForm({
                                title: task.title,
                                description: task.description || "",
                                status: task.status || "Pending",
                                startDate: task.startDate || "",
                                dueDate: task.dueDate || "",
                                priority: task.priority || "Medium",
                            });
                            setShowModal(true);
                        }}
                        onDelete={() => deleteTask(task.id)}
                    />
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <TaskModal
                    form={form}
                    errors={errors}
                    onChange={handleChange}
                    onClose={resetForm}
                    onSave={saveTask}
                    isEditing={!!editingTask}
                />
            )}
        </div>
    );
}
