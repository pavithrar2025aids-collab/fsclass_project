
import { useEffect, useState } from "react";
import API from "../components/api";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [editingId, setEditingId] = useState(null);

    const initialForm = {
        title: "",
        description: "",
        category: "Academic",
        priority: "Medium",
        status: "Pending",
        dueDate: ""
    };

    const [form, setForm] = useState(initialForm);

    // Get latest token whenever an API request is made
    const getHeaders = () => ({
        Authorization: `Bearer ${localStorage.getItem("token")}`
    });

    const fetchTasks = async () => {
        try {
            setLoading(true);

            const response = await API.get("/api/tasks", {
                headers: getHeaders()
            });

            setTasks(response.data.tasks || []);

        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message ||
                "Failed to load tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingId) {
                await API.put(
                    `/api/tasks/${editingId}`,
                    form,
                    { headers: getHeaders() }
                );

                alert("Task updated successfully");

            } else {
                await API.post(
                    "/api/tasks",
                    form,
                    { headers: getHeaders() }
                );

                alert("Task created successfully");
            }

            setForm(initialForm);
            setEditingId(null);
            await fetchTasks();

        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message ||
                "Task operation failed"
            );
        }
    };

    const handleEdit = (task) => {
        setEditingId(task._id);

        setForm({
            title: task.title || "",
            description: task.description || "",
            category: task.category || "Other",
            priority: task.priority || "Medium",
            status: task.status || "Pending",
            dueDate: task.dueDate
                ? new Date(task.dueDate)
                    .toISOString()
                    .split("T")[0]
                : ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            await API.delete(`/api/tasks/${id}`, {
                headers: getHeaders()
            });

            setTasks((previousTasks) =>
                previousTasks.filter(
                    (task) => task._id !== id
                )
            );

            alert("Task deleted successfully");

        } catch (error) {
            console.log(error);
            alert(
                error.response?.data?.message ||
                "Delete failed"
            );
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setForm(initialForm);
    };

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch =
            task.title
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesFilter =
            filter === "All" ||
            task.status === filter;

        return matchesSearch && matchesFilter;
    });

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.status === "Completed"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "Pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "In Progress"
    ).length;

    return (
        <div className="min-h-screen bg-slate-100 p-6">
            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-slate-800 mb-2">
                    Task Management
                </h1>

                <p className="text-slate-500 mb-8">
                    Organize and manage your daily tasks
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                    <SummaryCard
                        title="Total Tasks"
                        count={totalTasks}
                        color="bg-blue-100 text-blue-700"
                    />

                    <SummaryCard
                        title="Pending"
                        count={pendingTasks}
                        color="bg-yellow-100 text-yellow-700"
                    />

                    <SummaryCard
                        title="In Progress"
                        count={inProgressTasks}
                        color="bg-purple-100 text-purple-700"
                    />

                    <SummaryCard
                        title="Completed"
                        count={completedTasks}
                        color="bg-green-100 text-green-700"
                    />
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
                    <h2 className="text-xl font-bold text-slate-800 mb-5">
                        {editingId ? "Update Task" : "Create New Task"}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block font-medium text-slate-700 mb-1">
                                Task Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Enter task title"
                                minLength={3}
                                maxLength={100}
                                required
                                className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        <div>
                            <label className="block font-medium text-slate-700 mb-1">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Enter task description"
                                maxLength={500}
                                rows="3"
                                className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block font-medium text-slate-700 mb-1">
                                    Category
                                </label>

                                <select
                                    name="category"
                                    value={form.category}
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg p-3"
                                >
                                    <option value="Personal">Personal</option>
                                    <option value="Academic">Academic</option>
                                    <option value="Work">Work</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block font-medium text-slate-700 mb-1">
                                    Priority
                                </label>

                                <select
                                    name="priority"
                                    value={form.priority}
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg p-3"
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block font-medium text-slate-700 mb-1">
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={form.status}
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg p-3"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>

                            <div>
                                <label className="block font-medium text-slate-700 mb-1">
                                    Due Date
                                </label>

                                <input
                                    type="date"
                                    name="dueDate"
                                    value={form.dueDate}
                                    onChange={handleChange}
                                    className="w-full border border-slate-300 rounded-lg p-3"
                                />
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                            >
                                {editingId ? "Update Task" : "Create Task"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="bg-slate-500 text-white px-6 py-3 rounded-lg hover:bg-slate-600"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-5 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Search tasks by title..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border border-slate-300 rounded-lg p-3"
                        />

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="border border-slate-300 rounded-lg p-3"
                        >
                            <option value="All">All Tasks</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold text-slate-800 mb-5">
                        My Tasks
                    </h2>

                    {loading ? (
                        <p className="text-center text-slate-500">
                            Loading tasks...
                        </p>
                    ) : filteredTasks.length === 0 ? (
                        <div className="bg-white rounded-xl p-8 text-center text-slate-500">
                            No tasks found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {filteredTasks.map((task) => (
                                <div
                                    key={task._id}
                                    className="bg-white rounded-xl shadow-sm p-5"
                                >
                                    <div className="flex justify-between items-start gap-3">
                                        <h3 className="text-lg font-bold text-slate-800">
                                            {task.title}
                                        </h3>

                                        <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                                            {task.category}
                                        </span>
                                    </div>

                                    <p className="text-slate-600 mt-3">
                                        {task.description || "No description"}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-4">
                                        <span className="text-sm bg-slate-100 px-3 py-1 rounded-full">
                                            Priority: {task.priority}
                                        </span>

                                        <span className="text-sm bg-purple-100 text-purple-700 px-3 py-1 rounded-full">
                                            {task.status}
                                        </span>
                                    </div>

                                    <p className="text-sm text-slate-500 mt-4">
                                        Due Date: {
                                            task.dueDate
                                                ? new Date(task.dueDate).toLocaleDateString()
                                                : "Not set"
                                        }
                                    </p>

                                    <div className="flex gap-3 mt-5">
                                        <button
                                            onClick={() => handleEdit(task)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(task._id)}
                                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

function SummaryCard({ title, count, color }) {
    return (
        <div className="bg-white rounded-xl shadow-sm p-5">
            <p className="text-slate-500 text-sm">
                {title}
            </p>

            <h2 className={`text-3xl font-bold mt-2 ${color.split(" ")[1]}`}>
                {count}
            </h2>
        </div>
    );
}

export default Tasks;
