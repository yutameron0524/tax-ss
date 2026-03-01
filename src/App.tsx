import { useState } from 'react';
import type { Task } from "./types";
import { Login } from "./components/Login";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";
import { TaskChart } from "./components/TaskChart";

function App() {
    const [loggedIn , setLoggedIn] = useState(false);
    const [tasks, setTasks] = useState<Task[]>([]);

    if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

    return (
        <div className='min-h-screen bg-gray-100 p-6'>
            <h1 className='text-2xl font-bold mb-4'>期限・案件SaaS</h1>
            
            <TaskForm onAdd={(task) => setTasks([...tasks, task])} />
            <TaskList tasks={tasks} />
            
            <div className='mt-6 bg-white p-4 rounded shadow'>
                <TaskChart tasks={tasks} />
        </div>
        </div>
    );
}

export default App;
