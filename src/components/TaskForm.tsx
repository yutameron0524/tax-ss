import { useState } from "react";
import type { Task } from "../types"

type Props = {
    onAdd: (task: Task) => void;
};

export const TaskForm = ({ onAdd }: Props) => {
    const [client, setClient] = useState("");
    const [type, setType] = useState("");
    const [deadline, setDeadline] = useState("");

    const submit = () => {
        if (!client || !deadline) return;

        onAdd({
            id: Date.now(),
            client,
            type,
            deadline,
        });

        setClient("");
        setType("");
        setDeadline("");
    };

    return (
        <div className="bg-white p-4 rounded shadow mb-4">
            <h2 className="font-bold mb-2">案件登録</h2>
            <div className="grid grid-cols-3 gap-2">
                <input className="border p-2" placeholder="顧客名" value={client} onChange={e => setClient(e.target.value)} />
                <input className="border p-2" placeholder="種別(申告など)" value={type} onChange={e => setType(e.target.value)} />
                <input type="date" className="border p-2" value={deadline} onChange={e => setDeadline(e.target.value)} />
            </div>
            <button onClick={submit} className="mt-2 bg-green-600 text-white px-4 py-1 rounded">
                追加
            </button>
            </div>
    );
}; 