import { getTestResults } from '@/lib/data';
import { columns } from '@/components/dashboard/columns';
import { DataTable } from '@/components/dashboard/data-table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default async function DashboardPage() {
  const data = await getTestResults();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            TestERP Dashboard
          </h1>
        </div>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Test Results</CardTitle>
            <CardDescription>
              An overview of the latest management test results.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} data={data} />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
