import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface Datapoint {
  scenario: string;
  year_analyzed: number;
  value: number;
}

interface LineChartObjectProps {
    data: Datapoint[]
    title: string
}

const sampleData: Datapoint[] = [
  {
    scenario: "Estimate",
    year_analyzed: 1980,
    value: 3000,
  },
  {
    scenario: "Estimate",
    year_analyzed: 1990,
    value: 3500,
  },
  {
    scenario: "Estimate",
    year_analyzed: 2000,
    value: 4000,
  },
  {
    scenario: "Medium",
    year_analyzed: 1990,
    value: 3300,
  },
  {
    scenario: "Medium",
    year_analyzed: 2000,
    value: 4200,
  },
];

function pivotData(data: Datapoint[]): Record<string, number>[] {
  const year_sort: Record<number, Record<string, number>> = {};
  for (const record of data) {
    if (!year_sort[record.year_analyzed])
      year_sort[record.year_analyzed] = { year_analyzed: record.year_analyzed };
    year_sort[record.year_analyzed][record.scenario] = record.value;
  }

  return Object.values(year_sort).sort(
    (a, b) => a.year_analyzed - b.year_analyzed,
  );
}

export default function LineChartObject({data, title}: LineChartObjectProps) {
  const formattedData = pivotData(data);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <span>{title}</span>
      <LineChart data={formattedData}>
        <XAxis dataKey="year_analyzed" />
        <YAxis width={80} />
        <CartesianGrid strokeDasharray="3 3"/>
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="Estimate" stroke="#000000" />
        <Line type="monotone" dataKey="Low" stroke="#00ff00" />
        <Line type="monotone" dataKey="Medium" stroke="#0000ff" />
        <Line type="monotone" dataKey="High" stroke="#ff0000" />
      </LineChart>
    </ResponsiveContainer>
  );
}
