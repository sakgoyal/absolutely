'use client';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import * as React from 'react';
import { ChevronRight, Plus, Settings } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { NavUser } from '@/components/NavUser';
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

import Data from '@/src/data';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

type Accounts = (typeof Data.accounts)[keyof typeof Data.accounts];

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
	let location = useLocation();
	console.log(location.pathname);
	return (
		<Sidebar collapsible="icon" className="overflow-hidden *:data-[sidebar=sidebar]:flex-row" {...props}>
			<FirstSidebar />
			<SecondSidebar />
		</Sidebar>
	);
}

export function TopTabs() {
	// TODO: Filter accounts shown based on these tabs
	return (
		<Tabs defaultValue="all" className="w-full">
			<TabsList className="w-full p-0.5 bg-zinc-300/50">
				<TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
					All
				</TabsTrigger>
				<TabsTrigger value="assets" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
					Assets
				</TabsTrigger>
				<TabsTrigger value="debts" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
					Debts
				</TabsTrigger>
			</TabsList>
		</Tabs>
	);
}
function FirstSidebar() {
	return (
		<Sidebar
			collapsible="none"
			// className="w-fit border-r"
			className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
		>
			{/* <SidebarHeader>
        				<SidebarMenu>
        				  <SidebarMenuItem>
        				    <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
        				      <a href="#">
        				        <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        				          Ably // Product Title Here
        				        </div>
        				      </a>
        				    </SidebarMenuButton>
        				  </SidebarMenuItem>
        				</SidebarMenu>
        				</SidebarHeader>
				*/}
			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupContent>
						{Data.nav.map((item) => (
							<SidebarMenuItem key={item.title}>
								<SidebarMenuButton tooltip={{ children: item.title, hidden: false }}>
									<NavLink key={item.path} to={item.path} className={({ isActive }) => cn(isActive ? 'bg-zinc-300/60 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900')}>
										<item.icon className="w-4 h-4" />
									</NavLink>
								</SidebarMenuButton>
							</SidebarMenuItem>
						))}
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>
			<SidebarFooter>
				<NavLink to={'/settings'} className={({ isActive }) => cn(isActive ? 'bg-zinc-300/60 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900')}>
					<Settings className="w-5 h-5" />
				</NavLink>
				<NavUser user={Data.user} />
			</SidebarFooter>
		</Sidebar>
	);
}

function SecondSidebar() {
	return (
		<Sidebar collapsible="none" className="hidden flex-1 md:flex">
			<SidebarHeader className="gap-3.5 border-b p-4 w-full">
				<TopTabs />
			</SidebarHeader>
			<SidebarContent>
				<SidebarGroup>
					<SidebarMenu>
						<Button variant="outline" size="lg">
							<Plus className="w-4 h-4" />
							New account
						</Button>
						<AccountList />
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>
		</Sidebar>
	);
}

function AccountList() {
	return (
		<>
			{Object.entries(Data.accounts).map(([category, accounts]) => (
				<Collapsible key={category} asChild defaultOpen={false} className="group/collapsible">
					<SidebarMenuItem>
						<CategoryHeader category={category} accounts={accounts} />

						<CollapsibleContent>
							<SidebarMenuSub className="pr-0 mr-1">
								{accounts.map((account) => (
									<AccountItem key={account.id} account={account} />
								))}
							</SidebarMenuSub>
						</CollapsibleContent>
					</SidebarMenuItem>
				</Collapsible>
			))}
		</>
	);
}

function CategoryHeader({ category, accounts }: { category: string; accounts: Accounts }) {
	return (
		<>
			<CollapsibleTrigger asChild>
				<div key={category} className="flex items-center justify-between px-2 py-1.5 hover:bg-zinc-200 cursor-pointer group group-data-[state=open]/collapsible:bg-zinc-200/70 rounded-md">
					<div className="flex items-center gap-2 text-sm text-zinc-700 font-medium">
						<ChevronRight className="transition-transform duration-0 group-data-[state=open]/collapsible:rotate-90" />
						{category}
					</div>
					<div className="text-right">
						<div className="text-sm font-medium text-zinc-900">${accounts.reduce((acc, account) => acc + account.balance, 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
						<div className={'text-[0.7em] text-emerald-600'}>{`+5%`}</div>
					</div>
				</div>
			</CollapsibleTrigger>
		</>
	);
}

function AccountItem({ account }: { account: Accounts[number] }) {
	return (
		<SidebarMenuSubItem key={account.id}>
			<SidebarMenuSubButton asChild>
				<div className="justify-between py-1.5 hover:bg-zinc-100">
					<span>{account.name}</span>
					<div className="text-sm text-zinc-900">${account.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
				</div>
			</SidebarMenuSubButton>
		</SidebarMenuSubItem>
	);
}
