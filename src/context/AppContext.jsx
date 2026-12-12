
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import api from "../api/axiosClient";

const AppContext = createContext(null);

export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
    // States
    const [courses, setCourses] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Theme State
    const [theme, setTheme] = useState("light");

    // Apply theme to the whole application
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    // Fetch initial data (also reused by the Dashboard retry button).
    const reload = async () => {
            try {
                setLoading(true);
                setError(null);

                const [coursesRes, tasksRes, profileRes] =
                    await Promise.all([
                        api.get("/courses"),
                        api.get("/tasks"),
                        api.get("/profile"),
                    ]);

                setCourses(coursesRes.data);
                setTasks(tasksRes.data);
                setProfile(profileRes.data);

                setTheme(profileRes.data.theme || "light");
            } catch (err) {
                setError("Failed to load data");
                console.error(err);
            } finally {
                setLoading(false);
            }
    };

    useEffect(() => {
        reload();
        // Initial load only. reload is also exposed for manual retries.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Map resource names to their state setters
    const setters = {
        courses: setCourses,
        tasks: setTasks,
    };

    // Add Course or Task
    const addItem = async (resource, data) => {
        try {
            const response = await api.post(`/${resource}`, data);

            setters[resource]((prev) => [
                ...prev,
                response.data,
            ]);

            return response.data;
        } catch (err) {
            setError("Failed to add item");
            throw err;
        }
    };

    // Update Course or Task
    const updateItem = async (resource, id, data) => {
        try {
            const body =
                resource === "tasks"
                    ? {
                        ...data,
                        updatedAt: new Date().toISOString(),
                    }
                    : data;

            const response = await api.patch(
                `/${resource}/${id}`,
                body
            );

            setters[resource]((prev) =>
                prev.map((item) =>
                    item.id === id ? response.data : item
                )
            );

            return response.data;
        } catch (err) {
            setError("Failed to update item");
            throw err;
        }
    };

    // Delete Course or Task
    const removeItem = async (resource, id) => {
        try {
            if (resource === "courses") {
                const relatedTasks = tasks.filter(
                    (task) => task.courseId === id
                );

                await Promise.all(
                    relatedTasks.map((task) =>
                        api.delete(`/tasks/${task.id}`)
                    )
                );

                await api.delete(`/courses/${id}`);

                setTasks((prev) =>
                    prev.filter((task) => task.courseId !== id)
                );
            } else {
                await api.delete(`/${resource}/${id}`);
            }

            setters[resource]((prev) =>
                prev.filter((item) => item.id !== id)
            );
        } catch (err) {
            setError("Failed to delete item");
            throw err;
        }
    };

    // Update Profile
    const updateProfile = async (data) => {
        try {
            const response = await api.patch("/profile", data);

            setProfile(response.data);

            return response.data;
        } catch (err) {
            setError("Failed to update profile");
            throw err;
        }
    };

    // Toggle Theme
    const toggleTheme = async () => {
        if (!profile) return;

        const nextTheme =
            theme === "light" ? "dark" : "light";

        try {
            await updateProfile({
                ...profile,
                theme: nextTheme,
            });

            setTheme(nextTheme);
        } catch (err) {
            console.error("Failed to change theme:", err);
            throw err;
        }
    };

    return (
        <AppContext.Provider
            value={{
                courses,
                tasks,
                profile,
                loading,
                error,
                theme,
                toggleTheme,
                addItem,
                updateItem,
                removeItem,
                updateProfile,
                reload,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}
