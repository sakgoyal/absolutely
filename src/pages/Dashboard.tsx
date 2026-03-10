import { Fragment, useState } from 'react';
import { YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';

import { CashflowSankey } from '@/components/CashflowSankey';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { currency } from '@/lib/utils';
import data from '@/src/data';

const { netWorthData, outflowData } = data.dashboard;

export function Dashboard() {
	return (
		<div className="space-y-6">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				<BalanceSheet />
				<Outflows />
				<NetWorthChart />
				<Investments />
				<CashflowCard />
			</div>
		</div>
	);
}

function BalanceSheet() {
	return (
		<Card className="shadow-sm border-zinc-200/60">
			<CardHeader className="pb-2">
				<CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
					<span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
					Balance Sheet
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="space-y-6">
					<div>
						<div className="flex items-baseline gap-2 mb-2">
							<h3 className="text-xl font-semibold">Assets</h3>
							<span className="text-zinc-500 text-sm">· {currency(2256385)}</span>
						</div>
						<div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden flex mb-2">
							<div className="h-full bg-purple-500" style={{ width: '7%' }}></div>
							<div className="h-full bg-blue-500" style={{ width: '17%' }}></div>
							<div className="h-full bg-cyan-500" style={{ width: '1%' }}></div>
							<div className="h-full bg-teal-400" style={{ width: '75%' }}></div>
						</div>
						<div className="flex gap-4 text-xs text-zinc-500">
							<div className="flex items-center gap-1">
								<span className="w-2 h-2 rounded-full bg-purple-500"></span> Cash 7%
							</div>
							<div className="flex items-center gap-1">
								<span className="w-2 h-2 rounded-full bg-blue-500"></span> Investment 17%
							</div>
							<div className="flex items-center gap-1">
								<span className="w-2 h-2 rounded-full bg-cyan-500"></span> Crypto 0%
							</div>
							<div className="flex items-center gap-1">
								<span className="w-2 h-2 rounded-full bg-teal-400"></span> Property 75%
							</div>
						</div>
					</div>

					<div>
						<div className="flex items-baseline gap-2 mb-2">
							<h3 className="text-xl font-semibold">Liabilities</h3>
							<span className="text-zinc-500 text-sm">· {currency(248691)}</span>
						</div>
						<div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden flex mb-2">
							<div className="h-full bg-red-500" style={{ width: '1%' }}></div>
							<div className="h-full bg-fuchsia-500" style={{ width: '99%' }}></div>
						</div>
						<div className="flex gap-4 text-xs text-zinc-500">
							<div className="flex items-center gap-1">
								<span className="w-2 h-2 rounded-full bg-red-500"></span> Credit Card 1%
							</div>
							<div className="flex items-center gap-1">
								<span className="w-2 h-2 rounded-full bg-fuchsia-500"></span> Loan 99%
							</div>
						</div>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}

function Outflows() {
	return (
		<Card className="shadow-sm border-zinc-200/60">
			<CardHeader className="pb-2 flex flex-row items-center justify-between">
				<CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
					<span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
					Outflows
				</CardTitle>
				<Select defaultValue="mtd">
					<SelectTrigger className="w-20 h-8 text-xs">
						<SelectValue placeholder="Period" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="mtd">MTD</SelectItem>
						<SelectItem value="ytd">YTD</SelectItem>
					</SelectContent>
				</Select>
			</CardHeader>
			<CardContent>
				<div className="flex flex-col md:flex-row gap-6 items-center pt-4">
					<div className="relative w-48 h-48 shrink-0">
						<ResponsiveContainer width="100%" height="100%">
							<PieChart>
								<Pie data={outflowData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
									{outflowData.map((entry, index) => (
										<Cell key={`cell-${index}`} fill={entry.color} />
									))}
								</Pie>
							</PieChart>
						</ResponsiveContainer>
						<div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
							<span className="text-xs text-zinc-500">Total Outflows</span>
							<span className="text-xl font-semibold">{currency(11927.15)}</span>
						</div>
					</div>
					<div className="flex-1 w-full">
						<div className="flex items-center justify-between text-[10px] font-medium text-zinc-400 uppercase tracking-wider pb-2 border-b border-zinc-100 mb-2">
							<span>Categories · 10</span>
							<div className="flex gap-4 text-right">
								<span className="w-20">Value</span>
								<span className="w-12">Weight</span>
							</div>
						</div>
						<div className="space-y-2">
							{outflowData.slice(0, 5).map((item, i) => (
								<div key={i} className="flex items-center justify-between py-1">
									<div className="flex items-center gap-2">
										<span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></span>
										<span className="text-sm text-zinc-600">{item.name}</span>
									</div>
									<div className="flex gap-4 text-right text-sm">
										<span className="w-20 font-medium">{currency(item.value)}</span>
										<span className="w-12 text-zinc-500">{((item.value / 11927.15) * 100).toFixed(1)}%</span>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</CardContent>
		</Card>
	);
}

function CashflowCard() {
	return (
		<Card className="shadow-sm border-zinc-200/60">
			<CardHeader className="pb-2 flex flex-row items-center justify-between">
				<CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
					<span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
					Cashflow
				</CardTitle>
				<Select defaultValue="mtd">
					<SelectTrigger className="w-20 h-8 text-xs">
						<SelectValue placeholder="Period" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="mtd">MTD</SelectItem>
						<SelectItem value="ytd">YTD</SelectItem>
					</SelectContent>
				</Select>
			</CardHeader>
			<CardContent>
				<CashflowSankey />
			</CardContent>
		</Card>
	);
}

function Investments() {
	return (
		<Card className="shadow-sm border-zinc-200/60">
			<CardHeader className="pb-2">
				<CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
					<span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
					Investments
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="mb-4">
					<div className="text-2xl font-semibold">{currency(375569.81)}</div>
					<div className="text-sm text-zinc-500 mt-1">
						Total Return: <span className="text-red-500 font-medium">{currency(-82734.53)} (-34.8%)</span>
					</div>
				</div>

				<div className="space-y-3">
					<div className="flex items-center justify-between text-xs font-medium text-zinc-400 uppercase tracking-wider pb-2 border-b border-zinc-100">
						<span>Holding</span>
						<div className="flex gap-8 text-right">
							<span className="w-12">Weight</span>
							<span className="w-20">Value</span>
							<span className="w-16">Return</span>
						</div>
					</div>

					{[
						{ symbol: 'SOL-USD', name: 'Solana USD', weight: '39.3%', value: currency(76566.11), return: '-35.4%' },
						{ symbol: 'SOL-USD', name: 'Solana USD', weight: '64.8%', value: currency(67092.76), return: '-33.5%' },
						{ symbol: 'SOL-USD', name: 'Solana USD', weight: '60.2%', value: currency(11134.82), return: '-38.7%' },
					].map((item, i) => (
						<div key={i} className="flex items-center justify-between py-1">
							<div className="flex items-center gap-3">
								<div className="w-8 h-8 rounded-full bg-zinc-100 flex items-center justify-center text-[10px] font-medium text-zinc-500">SO</div>
								<div>
									<div className="text-sm font-medium">{item.symbol}</div>
									<div className="text-xs text-zinc-500">{item.name}</div>
								</div>
							</div>
							<div className="flex gap-8 text-right text-sm">
								<span className="w-12 text-zinc-500">{item.weight}</span>
								<span className="w-20 font-medium">{item.value}</span>
								<span className="w-16 text-red-500">{item.return}</span>
							</div>
						</div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}

function NetWorthChart() {
	const initialWorth = netWorthData[0].value;
	const [hoveredWorth, setHoveredWorth] = useState<number>(netWorthData.slice(-1)[0].value);

	const diff = hoveredWorth - initialWorth;
	const percentDiff = (diff / initialWorth) * 100;
	const isPositive = diff >= 0;

	return (
		<Card className="shadow-sm border-zinc-200/60">
			<CardHeader className="flex flex-row items-center justify-between">
				<CardTitle className="text-sm font-medium text-zinc-600 flex items-center gap-2">
					<span className="w-1.5 h-1.5 rounded-full bg-zinc-300"></span>
					Net Worth
				</CardTitle>
			</CardHeader>
			<CardContent>
				<div>
					<div className="text-3xl font-semibold">{currency(hoveredWorth)}</div>
					<div className={`text-sm ${isPositive ? 'text-emerald-600' : 'text-red-500'} font-medium mt-1`}>
						{isPositive ? '+' : ''}
						{currency(diff)} ({isPositive ? '↑' : '↓'} {Math.abs(percentDiff).toFixed(1)}%) <span className="text-zinc-500 font-normal"> YTD</span>
					</div>
				</div>
				<div className="h-50 w-full">
					<ResponsiveContainer width="100%" height="100%">
						<AreaChart
							onMouseMove={(e) => {
								if (e?.activePayload?.[0]?.payload) {
									const payload = e.activePayload[0].payload;
									setHoveredWorth(payload.value);
								}
							}}
							onMouseLeave={() => {
								setHoveredWorth(netWorthData.slice(-1)[0].value);
							}}
							data={netWorthData}>
							<YAxis domain={['dataMin', 'dataMax']} hide />
							<Tooltip content={<></>} cursor={{ strokeWidth: 2 }} />
							<defs>
								<linearGradient id="colorGradient" x1="0%" y1="0%" x2="100%" y2="0%">
									{netWorthData.map((entry, index, data) => {
										if (index === 0) return null;

										const isUp = entry.value >= data[index - 1].value;
										const color = isUp ? '#22c55e' : '#ef4444';

										const segmentWidth = 100 / (data.length - 1);
										const transition = segmentWidth * 0.15;

										const startOffset = ((index - 1) / (data.length - 1)) * 100;
										const endOffset = (index / (data.length - 1)) * 100;

										return (
											<Fragment key={index}>
												<stop offset={`${index === 1 ? 0 : startOffset + transition}%`} stopColor={color} />
												<stop offset={`${index === data.length - 1 ? 100 : endOffset - transition}%`} stopColor={color} />
											</Fragment>
										);
									})}
								</linearGradient>
							</defs>
							<Area type="monotone" dataKey="value" stroke="url(#colorGradient)" fill="url(#colorGradient)" fillOpacity={0.2} strokeWidth={2} dot={false} />
						</AreaChart>
					</ResponsiveContainer>
				</div>
				<div className="flex justify-between text-xs text-zinc-400 mt-2">
					<span>{netWorthData[0].date}</span>
					<span>{netWorthData[netWorthData.length - 1].date}</span>
				</div>
			</CardContent>
		</Card>
	);
}
