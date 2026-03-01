import type { Task } from "../types";

type Props = { tasks: Task[] };

export const TaskList = ({ tasks }: Props) => {
    return (
        <table className="w-full bg-white shadow rounded">
            <thead className="bg-gray-100">
                <tr>
                    <th className="p-2">顧客</th>
                    <th>種別</th>
                    <th>期限</th>
                </tr>
            </thead>
            <tbody>
                {tasks.map(task => (
                    <tr key={task.id} className="border-t">
                        <td className="p-2">{task.client}</td>
                        <td>{task.type}</td>
                        <td>{task.deadline}</td>
                    </tr>
                ))}
            </tbody>
            </table>
            );
            };