import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Filter, Download, Plus, ArrowRightLeft } from 'lucide-react';

const transactions = [
  {
    date: 'APRIL 05, 2026',
    count: 2,
    total: -1776.00,
    items: [
      { id: 1, name: 'Sapphire Payment', account: 'Chase Premier Checking', category: 'Payment', amount: -808.00, type: 'payment', icon: 'S' },
      { id: 2, name: 'Amex Payment', account: 'Chase Premier Checking', category: 'Payment', amount: -968.00, type: 'payment', icon: 'A' },
    ]
  },
  {
    date: 'MARCH 24, 2026',
    count: 1,
    total: -38.00,
    items: [
      { id: 3, name: 'Delta Airlines', account: 'Chase Sapphire Reserve', category: 'Food & Dining', amount: -38.00, type: 'expense', icon: 'D' },
    ]
  },
  {
    date: 'MARCH 22, 2026',
    count: 1,
    total: -82.00,
    items: [
      { id: 4, name: 'Delta Airlines', account: 'Chase Sapphire Reserve', category: 'Entertainment', amount: -82.00, type: 'expense', icon: 'D' },
    ]
  },
  {
    date: 'MARCH 18, 2026',
    count: 1,
    total: -51.00,
    items: [
      { id: 5, name: 'Delta Airlines', account: 'Chase Sapphire Reserve', category: 'Transportation', amount: -51.00, type: 'expense', icon: 'D' },
    ]
  },
  {
    date: 'MARCH 17, 2026',
    count: 1,
    total: -33.00,
    items: [
      { id: 6, name: 'Delta Airlines', account: 'Chase Sapphire Reserve', category: 'Travel', amount: -33.00, type: 'expense', icon: 'D' },
    ]
  },
  {
    date: 'MARCH 16, 2026',
    count: 3,
    total: -122.00,
    items: [
      { id: 7, name: 'Delta Airlines', account: 'Chase Sapphire Reserve', category: 'Transportation', amount: -66.00, type: 'expense', icon: 'D' },
      { id: 8, name: 'Uber', account: 'Chase Sapphire Reserve', category: 'Transportation', amount: -24.00, type: 'expense', icon: 'U' },
      { id: 9, name: 'Starbucks', account: 'Chase Sapphire Reserve', category: 'Food & Dining', amount: -32.00, type: 'expense', icon: 'S' },
    ]
  }
];

export function Transactions() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Transactions</h1>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 text-zinc-600">
            <Download className="w-4 h-4" />
            Import
          </Button>
          <Button className="gap-2 bg-zinc-900 text-white hover:bg-zinc-800">
            <Plus className="w-4 h-4" />
            New transaction
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="p-6">
            <div className="text-sm font-medium text-zinc-500 mb-1">Total transactions</div>
            <div className="text-2xl font-semibold">6541</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="p-6">
            <div className="text-sm font-medium text-zinc-500 mb-1">Income</div>
            <div className="text-2xl font-semibold">$1,255,363.87</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-zinc-200/60">
          <CardContent className="p-6">
            <div className="text-sm font-medium text-zinc-500 mb-1">Expenses</div>
            <div className="text-2xl font-semibold">$1,341,944.88</div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-white rounded-xl border border-zinc-200/60 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-zinc-100 flex items-center justify-between">
          <Tabs defaultValue="transactions" className="w-[240px]">
            <TabsList className="h-9 w-full grid grid-cols-2 bg-zinc-100">
              <TabsTrigger value="transactions" className="text-xs data-[state=active]:bg-white data-[state=active]:shadow-sm">Transactions</TabsTrigger>
              <TabsTrigger value="upcoming" className="text-xs data-[state=active]:bg-white data-[state=active]:shadow-sm">Upcoming</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        
        <div className="p-4 border-b border-zinc-100 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <Input 
              placeholder="Search transactions..." 
              className="pl-9 bg-zinc-50/50 border-zinc-200"
            />
          </div>
          <Button variant="outline" className="gap-2 text-zinc-600">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>

        <div className="px-6 py-3 flex items-center justify-between text-xs font-medium text-zinc-400 uppercase tracking-wider border-b border-zinc-100 bg-zinc-50/50">
          <div className="w-[40%]">Transaction</div>
          <div className="w-[30%]">Category Label</div>
          <div className="w-[20%] text-right">Amount</div>
        </div>

        <div className="divide-y divide-zinc-100">
          {transactions.map((group, i) => (
            <div key={i}>
              <div className="px-6 py-2 bg-zinc-50/30 flex items-center justify-between text-xs font-medium text-zinc-500">
                <div className="flex items-center gap-2">
                  <span>{group.date}</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-300"></span>
                  <span>{group.count}</span>
                </div>
                <div className="text-zinc-900 font-semibold">
                  ${Math.abs(group.total).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
              
              <div className="divide-y divide-zinc-50">
                {group.items.map((item) => (
                  <div key={item.id} className="px-6 py-3 flex items-center justify-between hover:bg-zinc-50/50 transition-colors group cursor-pointer">
                    <div className="w-[40%] flex items-center gap-4">
                      <div className="w-4 h-4 rounded border border-zinc-200 flex-shrink-0 group-hover:border-zinc-300 transition-colors"></div>
                      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-sm font-medium text-zinc-500 flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-zinc-900 flex items-center gap-2">
                          {item.name}
                          {item.type === 'payment' && <ArrowRightLeft className="w-3 h-3 text-zinc-400" />}
                        </div>
                        <div className="text-xs text-zinc-500">{item.account}</div>
                      </div>
                    </div>
                    
                    <div className="w-[30%]">
                      <Badge variant="secondary" className="bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100 font-normal text-xs">
                        {item.category}
                      </Badge>
                    </div>
                    
                    <div className="w-[20%] text-right text-sm font-medium text-zinc-900">
                      -${Math.abs(item.amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
