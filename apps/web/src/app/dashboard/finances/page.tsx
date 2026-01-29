import { createClient } from "@/lib/supabase/server";
import { CareerEarningsChart } from "@/features/athlete/components/career-earnings-chart";
import { EarningsData } from "@/features/athlete/components/career-earnings-chart";
import { FinancesView } from "./finances-view";

export default async function FinancesPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return <div>Unauthorized</div>;

    const { data: rawEarnings } = await supabase
        .from('earnings')
        .select('*')
        .eq('athlete_id', user.id)
        .order('date', { ascending: false }); // Latest first

    // Process earnings
    // Sort chronologically for calculation
    const sortedEarnings = [...(rawEarnings || [])].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    const earningsByYear = sortedEarnings.reduce((acc: any, curr: any) => {
        const year = new Date(curr.date).getFullYear();
        if (!acc[year]) acc[year] = { year, salary: 0, sponsorship: 0, content: 0 };
        if (curr.category === 'salary') acc[year].salary += curr.amount;
        if (curr.category === 'sponsorship') acc[year].sponsorship += curr.amount;
        if (curr.category === 'content') acc[year].content += curr.amount;
        return acc;
    }, {});

    const earningsData: EarningsData[] = Object.values(earningsByYear);

    return (
        <FinancesView earningsData={earningsData} rawEarnings={rawEarnings || []} />
    );
}
