import prisma from '@/lib/prisma';
import type { TestResult } from '@/components/dashboard/columns';

export async function getTestResults(): Promise<TestResult[]> {
  // Add a delay to simulate network latency
  // await new Promise(resolve => setTimeout(resolve, 1000));
  const testResults = await prisma.testResult.findMany({
    orderBy: {
      date: 'desc',
    },
  });
  return testResults;
}
