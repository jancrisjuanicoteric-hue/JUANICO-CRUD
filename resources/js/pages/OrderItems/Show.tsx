import { Head, Link, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
    ArrowLeft, 
    Package, 
    ShoppingBag, 
    Hash, 
    Calendar,
    DollarSign,
    TrendingUp,
    Download,
    Edit,
    Printer,
    Truck,
    CheckCircle,
    Clock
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

interface PageProps {
    item: Item;
}

export default function Show() {
    const { item } = usePage<PageProps>().props;

    // Format date nicely
    const formattedDate = new Date(item.created_at).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    // Calculate additional metrics
    const tax = item.subtotal * 0.12; // 12% VAT example
    const grandTotal = item.subtotal + tax;

    return (
        <AppLayout>
            <Head title={`Order Item #${item.id}`} />

            <div className="p-4 md:p-8 space-y-6 max-w-6xl mx-auto bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 min-h-screen">
                
                {/* HEADER SECTION - Redesigned */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-indigo-600">
                            <div className="h-1 w-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
                            <span className="text-sm font-semibold uppercase tracking-wide">Item Details</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                                <Package className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                                Order Item #{item.id}
                            </h1>
                        </div>
                        <p className="text-slate-500 text-lg">
                            Complete breakdown and management for this order item
                        </p>
                    </div>
                    
                    <div className="flex gap-3">
                        <Link href="/order-items">
                            <Button 
                                variant="outline" 
                                className="gap-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400 transition-all duration-200"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Items
                            </Button>
                        </Link>
                        <Button 
                            variant="default" 
                            className="gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all duration-200"
                        >
                            <Edit className="h-4 w-4" />
                            Edit Item
                        </Button>
                    </div>
                </div>

                {/* STATUS BANNER */}
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-4 shadow-lg">
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                                <CheckCircle className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <p className="text-white font-semibold">Order Item Status</p>
                                <p className="text-white/80 text-sm">This item is active and confirmed</p>
                            </div>
                        </div>
                        <Badge className="bg-white/20 text-white hover:bg-white/30 border-0 px-4 py-2">
                            <Clock className="h-3 w-3 mr-1" />
                            Processed
                        </Badge>
                    </div>
                </div>

                {/* MAIN DETAIL CARD - Redesigned with split layout */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Column - Main Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className="border-0 shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border-b">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-slate-800">Item Details</CardTitle>
                                    <CardDescription className="text-slate-500">
                                        Complete information for this order item
                                    </CardDescription>
                                </CardHeader>
                            </div>

                            <CardContent className="pt-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    
                                    {/* Order Information */}
                                    <div className="space-y-4">
                                        <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider flex items-center gap-2">
                                            <div className="h-px w-4 bg-indigo-300"></div>
                                            Order Information
                                        </h3>
                                        
                                        <div className="bg-slate-50 rounded-xl p-5 space-y-4">
                                            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                                                <div className="flex items-center gap-2">
                                                    <Hash className="h-4 w-4 text-indigo-500" />
                                                    <span className="text-sm text-slate-600">Order ID</span>
                                                </div>
                                                <Link 
                                                    href={`/orders/${item.order_id}`}
                                                    className="font-mono font-semibold text-indigo-600 hover:text-indigo-800 hover:underline transition-colors"
                                                >
                                                    #{item.order_id}
                                                </Link>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="h-4 w-4 text-indigo-500" />
                                                    <span className="text-sm text-slate-600">Date Created</span>
                                                </div>
                                                <span className="text-sm font-medium text-slate-700">
                                                    {formattedDate}
                                                </span>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <Truck className="h-4 w-4 text-indigo-500" />
                                                    <span className="text-sm text-slate-600">Delivery Status</span>
                                                </div>
                                                <Badge variant="outline" className="border-emerald-200 text-emerald-700 bg-emerald-50">
                                                    In Transit
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Product Information */}
                                    <div className="space-y-4">
                                        <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider flex items-center gap-2">
                                            <div className="h-px w-4 bg-indigo-300"></div>
                                            Product Information
                                        </h3>
                                        
                                        <div className="bg-slate-50 rounded-xl p-5 space-y-4">
                                            <div>
                                                <span className="text-xs text-slate-500 uppercase tracking-wide">Product Name</span>
                                                <p className="font-bold text-xl text-slate-800 mt-1">{item.product_name}</p>
                                            </div>

                                            <div className="flex items-center justify-between pt-2">
                                                <span className="text-sm text-slate-600">SKU</span>
                                                <code className="px-2 py-1 bg-slate-200 rounded text-xs font-mono">
                                                    PRD-{String(item.id).padStart(6, '0')}
                                                </code>
                                            </div>

                                            <div className="flex items-center justify-between">
                                                <span className="text-sm text-slate-600">Category</span>
                                                <Badge variant="secondary" className="gap-1 bg-indigo-100 text-indigo-700">
                                                    <Package className="h-3 w-3" />
                                                    Electronics
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Additional Notes Card */}
                        <Card className="border-0 shadow-lg bg-gradient-to-r from-slate-50 to-white">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold text-slate-800">Additional Information</CardTitle>
                                <CardDescription>Notes and special instructions</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                                    <p className="text-sm text-amber-800">
                                        <span className="font-semibold">Note:</span> This item is part of a bulk order. Please ensure proper handling and packaging.
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Financial & Actions */}
                    <div className="space-y-6">
                        {/* Financial Summary Card */}
                        <Card className="border-0 shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6">
                                <h3 className="text-white/90 text-sm font-semibold uppercase tracking-wider mb-4">
                                    Financial Summary
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-white">
                                        <span className="text-sm">Quantity</span>
                                        <span className="text-2xl font-bold">{item.quantity} units</span>
                                    </div>
                                    <div className="flex justify-between items-center text-white/90">
                                        <span className="text-sm">Unit Price</span>
                                        <span className="text-xl font-semibold">₱{Number(item.price).toLocaleString()}</span>
                                    </div>
                                    <div className="border-t border-white/20 my-2"></div>
                                    <div className="flex justify-between items-center text-white">
                                        <span className="text-sm font-semibold">Subtotal</span>
                                        <span className="text-2xl font-bold">₱{Number(item.subtotal).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">Tax (12% VAT)</span>
                                    <span className="font-semibold text-slate-700">₱{tax.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                                    <span className="text-base font-bold text-slate-800">Grand Total</span>
                                    <span className="text-2xl font-bold text-emerald-600">₱{grandTotal.toLocaleString()}</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold text-slate-800">Quick Actions</CardTitle>
                                <CardDescription>Manage this order item</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <Link href={`/orders/${item.order_id}`}>
                                    <Button variant="outline" className="w-full gap-2 justify-start border-slate-300 hover:bg-indigo-50 hover:border-indigo-300 transition-all">
                                        <ShoppingBag className="h-4 w-4 text-indigo-600" />
                                        View Full Order
                                    </Button>
                                </Link>
                                
                                <Button variant="outline" className="w-full gap-2 justify-start border-slate-300 hover:bg-emerald-50 hover:border-emerald-300 transition-all">
                                    <Printer className="h-4 w-4 text-emerald-600" />
                                    Print Invoice
                                </Button>

                                <Button variant="outline" className="w-full gap-2 justify-start border-slate-300 hover:bg-blue-50 hover:border-blue-300 transition-all">
                                    <Download className="h-4 w-4 text-blue-600" />
                                    Download Receipt
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Order Timeline */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold text-slate-800">Order Timeline</CardTitle>
                                <CardDescription>Item journey status</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex gap-3">
                                        <div className="flex flex-col items-center">
                                            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                                            <div className="w-px h-12 bg-emerald-200 mt-1"></div>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-slate-800">Order Placed</p>
                                            <p className="text-xs text-slate-500">{formattedDate}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="flex flex-col items-center">
                                            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                                            <div className="w-px h-12 bg-emerald-200 mt-1"></div>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-sm text-slate-800">Order Confirmed</p>
                                            <p className="text-xs text-slate-500">Processing your item</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
                                        <div>
                                            <p className="font-semibold text-sm text-slate-500">Shipped</p>
                                            <p className="text-xs text-slate-400">Pending</p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* SUMMARY STATS BAR */}
                <Card className="border-0 shadow-lg bg-gradient-to-r from-indigo-600 to-purple-600 overflow-hidden">
                    <CardContent className="py-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="text-center text-white">
                                <p className="text-3xl font-bold">{item.quantity}</p>
                                <p className="text-sm text-white/80 mt-1">Units Ordered</p>
                            </div>
                            <div className="text-center text-white">
                                <p className="text-3xl font-bold">₱{Number(item.price).toLocaleString()}</p>
                                <p className="text-sm text-white/80 mt-1">Unit Price</p>
                            </div>
                            <div className="text-center text-white">
                                <p className="text-3xl font-bold">₱{Number(item.subtotal).toLocaleString()}</p>
                                <p className="text-sm text-white/80 mt-1">Subtotal</p>
                            </div>
                            <div className="text-center text-white">
                                <p className="text-3xl font-bold">#{item.order_id}</p>
                                <p className="text-sm text-white/80 mt-1">Order Reference</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </AppLayout>
    );
}