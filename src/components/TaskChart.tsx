import type { Task } from "../types";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement);

type Props = { tasks: Task[] };

export const TaskChart = ({ tasks }: Props) => {
    const data = {
        labels: tasks.map(t => t.client),
        datasets: [
            {
                label: "期限件数",
                data: tasks.map(() => 1),
                backgroundColor: "#2563eb"
            },
        ],
    };

    return <Bar data={data} />;
};