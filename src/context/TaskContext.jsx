import React, { createContext, useEffect, useState } from "react";

const TaskContext = createContext();

export function TaskProvider({ children }) {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/tasks')
        .then(r=>r.json())
        .then(data=>setTasks(data))
        
    }, []);    

    return (
        <TaskContext.Provider value={{ tasks, setTasks }}>
            {children}
        </TaskContext.Provider>
    );
}

// Exporting TaskContext and TaskProvider allows other components to consume the context and access the tasks state and setTasks function.  

export function useTasks() {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error("useTasks must be used within a TaskProvider");
    }
    return context;
}

export { TaskContext };