import { TestResult } from '@/components/dashboard/columns';

const names = ["Alpha Test", "Beta Test", "Gamma Test", "Delta Test", "Epsilon Test", "Zeta Test", "Eta Test", "Theta Test", "Iota Test", "Kappa Test"];
const statuses = ["Pass", "Fail", "Pending"];

const testResultsData: TestResult[] = Array.from({ length: 50 }, (_, i) => ({
  id: `${i + 1}`,
  name: `${names[Math.floor(Math.random() * names.length)]} #${i + 1}`,
  date: new Date(new Date().setDate(new Date().getDate() - Math.floor(Math.random() * 365))),
  result: Math.floor(Math.random() * 101),
  status: statuses[Math.floor(Math.random() * statuses.length)],
}));

export async function getTestResults(): Promise<TestResult[]> {
  // Simulate network latency
  // await new Promise(resolve => setTimeout(resolve, 1000));
  return testResultsData.sort((a, b) => b.date.getTime() - a.date.getTime());
}
