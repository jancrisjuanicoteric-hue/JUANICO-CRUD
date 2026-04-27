import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { 
    ShoppingCart, 
    Plus, 
    Eye, 
    Edit as EditIcon,  // Changed from Edit to EditIcon
    FileText, 
    MoreVertical,
    Package,
    TrendingUp,
    DollarSign,
    CheckCircle,
    Clock,
    XCircle
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Orders', href: '/orders' },
];

interface Order {
    id: number;
    status: string;
    total_amount: number;
    created_at: string;
    user: {
        name: string;
        email?: string;
    };
}

interface Props {
    orders: {
        data: Order[];
        links: any[];
    };
}

export default function Index({ orders }: Props) {

    const getStatusConfig = (status: string) => {
        switch (status) {
            case 'completed':
                return { 
                    bg: 'bg-emerald-100', 
                    text: 'text-emerald-700', 
                    icon: CheckCircle, 
                    label: 'Completed',
                    border: 'border-emerald-200'
                };
            case 'pending':
                return { 
                    bg: 'bg-amber-100', 
                    text: 'text-amber-700', 
                    icon: Clock, 
                    label: 'Pending',
                    border: 'border-amber-200'
                };
            case 'cancelled':
                return { 
                    bg: 'bg-red-100', 
                    text: 'text-red-700', 
                    icon: XCircle, 
                    label: 'Cancelled',
                    border: 'border-red-200'
                };
            default:
                return { 
                    bg: 'bg-slate-100', 
                    text: 'text-slate-600', 
                    icon: Package, 
                    label: status,
                    border: 'border-slate-200'
                };
        }
    };

    // Calculate statistics
    const totalOrders = orders.data.length;
    const totalRevenue = orders.data.reduce((sum, order) => sum + order.total_amount, 0);
    const completedOrders = orders.data.filter(o => o.status === 'completed').length;
    const pendingOrders = orders.data.filter(o => o.status === 'pending').length;
    const cancelledOrders = orders.data.filter(o => o.status === 'cancelled').length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Format date nicely
    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Orders" />

            <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 min-h-screen">

                {/* HEADER - Redesigned */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-indigo-600">
                            <div className="h-1 w-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
                            <span className="text-sm font-semibold uppercase tracking-wide">Order Management</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                                <ShoppingCart className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                                Orders
                            </h1>
                        </div>
                        <p className="text-slate-500 text-lg">
                            Manage and track all customer orders
                        </p>
                    </div>
                    
                    <Link href="/orders/create">
                        <Button className="gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all duration-200">
                            <Plus className="h-4 w-4" />
                            Create Order
                        </Button>
                    </Link>
                </div>

                {/* STATISTICS CARDS - Modern Design */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-0 bg-gradient-to-br from-white to-indigo-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Total Orders</CardTitle>
                            <div className="p-2 bg-indigo-100 rounded-lg">
                                <ShoppingCart className="h-5 w-5 text-indigo-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{totalOrders}</div>
                            <p className="text-xs text-slate-500 mt-1">All time orders</p>
                            <div className="mt-3 h-1 bg-indigo-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full" style={{ width: `${Math.min((totalOrders / 1000) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-emerald-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Total Revenue</CardTitle>
                            <div className="p-2 bg-emerald-100 rounded-lg">
                                <DollarSign className="h-5 w-5 text-emerald-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">
                                ₱{totalRevenue.toLocaleString()}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">From all orders</p>
                            <div className="mt-3 h-1 bg-emerald-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full" style={{ width: `${Math.min((totalRevenue / 1000000) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-amber-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Average Order</CardTitle>
                            <div className="p-2 bg-amber-100 rounded-lg">
                                <TrendingUp className="h-5 w-5 text-amber-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">
                                ₱{averageOrderValue.toLocaleString()}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Per order average</p>
                            <div className="mt-3 h-1 bg-amber-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-amber-600 to-orange-600 rounded-full" style={{ width: '65%' }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-blue-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Completion Rate</CardTitle>
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <CheckCircle className="h-5 w-5 text-blue-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">
                                {totalOrders > 0 ? Math.round((completedOrders / totalOrders) * 100) : 0}%
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Orders completed</p>
                            <div className="mt-3 h-1 bg-blue-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full" style={{ width: `${totalOrders > 0 ? (completedOrders / totalOrders) * 100 : 0}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* STATUS BREAKDOWN - Quick Stats */}
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/50 rounded-lg p-4 border border-emerald-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-emerald-600 font-semibold">Completed</p>
                                <p className="text-2xl font-bold text-emerald-700">{completedOrders}</p>
                            </div>
                            <CheckCircle className="h-8 w-8 text-emerald-500 opacity-50" />
                        </div>
                    </div>
                    <div className="bg-gradient-to-r from-amber-50 to-amber-100/50 rounded-lg p-4 border border-amber-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-amber-600 font-semibold">Pending</p>
                                <p className="text-2xl font-bold text-amber-700">{pendingOrders}</p>
                            </div>
                            <Clock className="h-8 w-8 text-amber-500 opacity-50" />
                        </div>
                    </div>
                    <div className="bg-gradient-to-r from-red-50 to-red-100/50 rounded-lg p-4 border border-red-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-red-600 font-semibold">Cancelled</p>
                                <p className="text-2xl font-bold text-red-700">{cancelledOrders}</p>
                            </div>
                            <XCircle className="h-8 w-8 text-red-500 opacity-50" />
                        </div>
                    </div>
                </div>

                {/* TABLE SECTION - Redesigned */}
                <Card className="border-0 shadow-xl overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
                        <div>
                            <CardTitle className="text-2xl font-bold text-slate-800">Orders List</CardTitle>
                            <CardDescription className="text-slate-500 mt-1">
                                Complete list of all customer orders
                            </CardDescription>
                        </div>
                    </CardHeader>
                    
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-gradient-to-r from-slate-100 to-slate-50 border-b-2 border-slate-200">
                                        <TableHead className="w-20 font-semibold text-slate-700">Order #</TableHead>
                                        <TableHead className="font-semibold text-slate-700">Customer</TableHead>
                                        <TableHead className="font-semibold text-slate-700">Status</TableHead>
                                        <TableHead className="text-right font-semibold text-slate-700">Total Amount</TableHead>
                                        <TableHead className="font-semibold text-slate-700">Date</TableHead>
                                        <TableHead className="text-right font-semibold text-slate-700">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {orders.data.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center py-16">
                                                <div className="flex flex-col items-center gap-3 text-slate-500">
                                                    <div className="p-4 bg-slate-100 rounded-full">
                                                        <ShoppingCart className="h-12 w-12 text-slate-400" />
                                                    </div>
                                                    <p className="text-xl font-semibold text-slate-600">No orders found</p>
                                                    <p className="text-sm text-slate-400">Start by creating your first order</p>
                                                    <Link href="/orders/create">
                                                        <Button className="mt-2 bg-indigo-600 hover:bg-indigo-700">
                                                            <Plus className="h-4 w-4 mr-2" />
                                                            Create Order
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        orders.data.map((order, index) => {
                                            const statusConfig = getStatusConfig(order.status);
                                            const StatusIcon = statusConfig.icon;
                                            
                                            return (
                                                <TableRow 
                                                    key={order.id}
                                                    className={`hover:bg-indigo-50/50 transition-all duration-200 group ${
                                                        index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'
                                                    }`}
                                                >
                                                    <TableCell className="font-mono font-semibold text-slate-800">
                                                        #{order.id}
                                                    </TableCell>

                                                    <TableCell>
                                                        <div>
                                                            <p className="font-medium text-slate-800">
                                                                {order.user?.name ?? 'N/A'}
                                                            </p>
                                                            {order.user?.email && (
                                                                <p className="text-xs text-slate-500">
                                                                    {order.user.email}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </TableCell>

                                                    <TableCell>
                                                        <Badge className={`${statusConfig.bg} ${statusConfig.text} border-0 gap-1 px-3 py-1`}>
                                                            <StatusIcon className="h-3 w-3" />
                                                            {statusConfig.label}
                                                        </Badge>
                                                    </TableCell>

                                                    <TableCell className="text-right">
                                                        <span className="font-bold text-emerald-600">
                                                            ₱{Number(order.total_amount).toLocaleString()}
                                                        </span>
                                                    </TableCell>

                                                    <TableCell className="text-slate-500 text-sm">
                                                        {formatDate(order.created_at)}
                                                    </TableCell>

                                                    <TableCell className="text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            {/* VIEW */}
                                                            <Link href={`/orders/${order.id}`}>
                                                                <Button 
                                                                    size="sm" 
                                                                    variant="outline"
                                                                    className="h-8 w-8 p-0 border-slate-300 hover:bg-indigo-50 hover:border-indigo-300 transition-all"
                                                                    title="View Order"
                                                                >
                                                                    <Eye className="h-3.5 w-3.5" />
                                                                </Button>
                                                            </Link>

                                                            {/* EDIT - Using EditIcon instead of Edit */}
                                                            <Link href={`/orders/${order.id}/edit`}>
                                                                <Button 
                                                                    size="sm" 
                                                                    variant="outline"
                                                                    className="h-8 w-8 p-0 border-slate-300 hover:bg-amber-50 hover:border-amber-300 transition-all"
                                                                    title="Edit Order"
                                                                >
                                                                    <EditIcon className="h-3.5 w-3.5" />
                                                                </Button>
                                                            </Link>

                                                            {/* INVOICE */}
                                                            <a
                                                                href={`/orders/${order.id}/invoice`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                            >
                                                                <Button 
                                                                    size="sm"
                                                                    className="h-8 gap-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700"
                                                                    title="Download Invoice"
                                                                >
                                                                    <FileText className="h-3.5 w-3.5" />
                                                                    <span className="hidden sm:inline">Invoice</span>
                                                                </Button>
                                                            </a>

                                                            {/* Dropdown for more actions */}
                                                            <DropdownMenu>
                                                                <DropdownMenuTrigger asChild>
                                                                    <Button 
                                                                        size="sm" 
                                                                        variant="ghost"
                                                                        className="h-8 w-8 p-0"
                                                                    >
                                                                        <MoreVertical className="h-4 w-4" />
                                                                    </Button>
                                                                </DropdownMenuTrigger>
                                                                <DropdownMenuContent align="end" className="w-48">
                                                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                                    <DropdownMenuSeparator />
                                                                    <DropdownMenuItem asChild>
                                                                        <Link href={`/orders/${order.id}`} className="cursor-pointer">
                                                                            <Eye className="mr-2 h-4 w-4" />
                                                                            View Details
                                                                        </Link>
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem asChild>
                                                                        <Link href={`/orders/${order.id}/edit`} className="cursor-pointer">
                                                                            <EditIcon className="mr-2 h-4 w-4" />
                                                                            Edit Order
                                                                        </Link>
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem asChild>
                                                                        <a href={`/orders/${order.id}/invoice`} target="_blank" rel="noopener noreferrer" className="cursor-pointer">
                                                                            <FileText className="mr-2 h-4 w-4" />
                                                                            Download Invoice
                                                                        </a>
                                                                    </DropdownMenuItem>
                                                                </DropdownMenuContent>
                                                            </DropdownMenu>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            );
                                        })
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                        
                        {/* Footer summary */}
                        {orders.data.length > 0 && (
                            <div className="border-t border-slate-200 bg-slate-50/50 px-6 py-4">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-sm">
                                    <div className="text-slate-600">
                                        Showing <span className="font-semibold text-slate-800">{orders.data.length}</span> orders
                                    </div>
                                    <div className="flex gap-6">
                                        <div>
                                            <span className="text-slate-500">Total Revenue:</span>
                                            <span className="ml-2 font-semibold text-emerald-600">₱{totalRevenue.toLocaleString()}</span>
                                        </div>
                                        <div>
                                            <span className="text-slate-500">Completion Rate:</span>
                                            <span className="ml-2 font-semibold text-slate-800">
                                                {totalOrders > 0 ? Math.round((completedOrders / totalOrders) * 100) : 0}%
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* PAGINATION - Redesigned */}
                {orders.links && orders.links.length > 0 && (
                    <div className="flex justify-center gap-2 flex-wrap">
                        {orders.links.map((link, i) => {
                            const isActive = link.active;
                            const isDisabled = !link.url;
                            
                            return (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                                        isActive
                                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-md'
                                            : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:border-slate-400'
                                    } ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            );
                        })}
                    </div>
                )}

            </div>
        </AppLayout>
    );
}