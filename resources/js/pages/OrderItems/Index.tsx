import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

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
import { 
    ArrowLeft, 
    Package, 
    TrendingUp, 
    ShoppingBag,
    Download,
    Filter,
    Calendar,
    DollarSign,
    Boxes
} from 'lucide-react';

interface Item {
    id: number;
    order_id: number;
    product_name: string;
    quantity: number;
    price: number;
    subtotal: number;
    created_at: string;
}

interface Props {
    items: Item[];
}

export default function Index({ items }: Props) {
    // Calculate summary statistics
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalRevenue = items.reduce((sum, item) => sum + item.subtotal, 0);
    const uniqueOrders = new Set(items.map(item => item.order_id)).size;
    const averageOrderValue = uniqueOrders > 0 ? totalRevenue / uniqueOrders : 0;
    
    // Calculate subtotal for each item (ensure it's quantity × price)
    const getItemSubtotal = (item: Item) => {
        return item.subtotal || (item.quantity * item.price);
    };

    return (
        <AppLayout>
            <Head title="Order Items" />

            <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto bg-gradient-to-br from-slate-50 via-white to-blue-50/30 min-h-screen">
                {/* HEADER SECTION - Redesigned */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-blue-600">
                            <div className="h-1 w-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
                            <span className="text-sm font-semibold uppercase tracking-wide">Inventory Overview</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                            Order Items
                        </h1>
                        <p className="text-slate-500 text-lg">
                            Track and manage all items from your customer orders
                        </p>
                    </div>
                    
                    <div className="flex gap-3">
                        <Link href="/orders">
                            <Button 
                                variant="outline" 
                                className="gap-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400 transition-all duration-200"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Orders
                            </Button>
                        </Link>
                        <Button 
                            variant="default" 
                            className="gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md hover:shadow-lg transition-all duration-200"
                        >
                            <Download className="h-4 w-4" />
                            Export Data
                        </Button>
                    </div>
                </div>

                {/* STATISTICS CARDS - Modern Glassmorphic Design */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-0 bg-gradient-to-br from-white to-blue-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Total Items Sold</CardTitle>
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <ShoppingBag className="h-5 w-5 text-blue-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{totalItems.toLocaleString()}</div>
                            <p className="text-xs text-slate-500 mt-1">Across all orders</p>
                            <div className="mt-3 h-1 bg-blue-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" style={{ width: `${Math.min((totalItems / (totalItems + 100)) * 100, 100)}%` }}></div>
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
                            <p className="text-xs text-slate-500 mt-1">From all items</p>
                            <div className="mt-3 h-1 bg-emerald-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full" style={{ width: `${Math.min((totalRevenue / 100000) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-purple-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Unique Orders</CardTitle>
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <Package className="h-5 w-5 text-purple-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{uniqueOrders}</div>
                            <p className="text-xs text-slate-500 mt-1">Orders with items</p>
                            <div className="mt-3 h-1 bg-purple-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full" style={{ width: `${Math.min((uniqueOrders / 100) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-orange-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Avg Order Value</CardTitle>
                            <div className="p-2 bg-orange-100 rounded-lg">
                                <TrendingUp className="h-5 w-5 text-orange-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">
                                ₱{averageOrderValue.toLocaleString()}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Per order average</p>
                            <div className="mt-3 h-1 bg-orange-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-orange-600 to-red-600 rounded-full" style={{ width: '65%' }}></div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* TABLE SECTION - Redesigned with better controls */}
                <Card className="border-0 shadow-xl overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                                <CardTitle className="text-2xl font-bold text-slate-800">Order Items List</CardTitle>
                                <CardDescription className="text-slate-500 mt-1">
                                    Detailed breakdown of all items from your orders
                                </CardDescription>
                            </div>
                            
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" className="gap-2 border-slate-300">
                                    <Filter className="h-3.5 w-3.5" />
                                    Filter
                                </Button>
                                <Button variant="outline" size="sm" className="gap-2 border-slate-300">
                                    <Calendar className="h-3.5 w-3.5" />
                                    Date Range
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-gradient-to-r from-slate-100 to-slate-50 border-b-2 border-slate-200">
                                        <TableHead className="w-24 font-semibold text-slate-700">Order #</TableHead>
                                        <TableHead className="font-semibold text-slate-700">Product Name</TableHead>
                                        <TableHead className="w-20 text-center font-semibold text-slate-700">Quantity</TableHead>
                                        <TableHead className="w-32 text-right font-semibold text-slate-700">Unit Price</TableHead>
                                        <TableHead className="w-32 text-right font-semibold text-slate-700">Subtotal</TableHead>
                                        <TableHead className="w-40 font-semibold text-slate-700">Date</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {items.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={6} className="text-center py-16">
                                                <div className="flex flex-col items-center gap-3 text-slate-500">
                                                    <div className="p-4 bg-slate-100 rounded-full">
                                                        <Boxes className="h-12 w-12 text-slate-400" />
                                                    </div>
                                                    <p className="text-xl font-semibold text-slate-600">No order items found</p>
                                                    <p className="text-sm text-slate-400">Start by creating your first order</p>
                                                    <Link href="/orders/create">
                                                        <Button className="mt-2 bg-blue-600 hover:bg-blue-700">
                                                            Create Order
                                                        </Button>
                                                    </Link>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        items.map((item, index) => {
                                            const subtotal = getItemSubtotal(item);
                                            return (
                                                <TableRow 
                                                    key={item.id}
                                                    className={`hover:bg-blue-50/50 transition-all duration-200 group ${
                                                        index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'
                                                    }`}
                                                >
                                                    <TableCell className="font-mono font-semibold">
                                                        <Link 
                                                            href={`/orders/${item.order_id}`}
                                                            className="text-blue-600 hover:text-blue-800 hover:underline inline-flex items-center gap-1"
                                                        >
                                                            #{item.order_id}
                                                            <ArrowLeft className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                                        </Link>
                                                    </TableCell>

                                                    <TableCell className="font-medium text-slate-700">
                                                        <div className="flex items-center gap-2">
                                                            <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
                                                            {item.product_name}
                                                        </div>
                                                    </TableCell>

                                                    <TableCell className="text-center">
                                                        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-blue-100 text-blue-700 font-semibold text-sm">
                                                            {item.quantity}
                                                        </span>
                                                    </TableCell>

                                                    <TableCell className="text-right text-slate-600">
                                                        ₱{Number(item.price).toLocaleString()}
                                                    </TableCell>

                                                    <TableCell className="text-right">
                                                        <span className="font-bold text-emerald-600">
                                                            ₱{subtotal.toLocaleString()}
                                                        </span>
                                                    </TableCell>

                                                    <TableCell className="text-slate-500 text-sm">
                                                        <div className="flex items-center gap-1">
                                                            <Calendar className="h-3 w-3" />
                                                            {new Date(item.created_at).toLocaleDateString('en-US', {
                                                                year: 'numeric',
                                                                month: 'short',
                                                                day: 'numeric',
                                                            })}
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
                        {items.length > 0 && (
                            <div className="border-t border-slate-200 bg-slate-50/50 px-6 py-4">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-sm">
                                    <div className="text-slate-600">
                                        Showing <span className="font-semibold text-slate-800">{items.length}</span> items
                                    </div>
                                    <div className="flex gap-6">
                                        <div>
                                            <span className="text-slate-500">Total Items:</span>
                                            <span className="ml-2 font-semibold text-slate-800">{totalItems}</span>
                                        </div>
                                        <div>
                                            <span className="text-slate-500">Total Revenue:</span>
                                            <span className="ml-2 font-semibold text-emerald-600">₱{totalRevenue.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}