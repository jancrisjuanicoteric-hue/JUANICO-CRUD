import { Head, Link, router, usePage } from '@inertiajs/react';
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
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { 
    ArrowLeft, 
    Package, 
    User, 
    Calendar,
    ShoppingBag,
    DollarSign,
    FileText,
    Edit,
    Printer,
    TrendingUp,
    CheckCircle,
    Clock,
    XCircle,
    Truck,
    MapPin,
    Phone
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Orders', href: '/orders' },
    { title: 'Details', href: '#' },
];

interface OrderItem {
    id: number;
    product_name: string;
    quantity: number;
    price: number;
    subtotal: number;
}

interface Order {
    id: number;
    status: string;
    total_amount: number;
    created_at: string;
    user: {
        name: string;
        email?: string;
        phone?: string;
        address?: string;
    };
    items: OrderItem[];
}

interface PageProps {
    order: Order;
}

export default function Show() {
    const { order } = usePage<PageProps>().props;

    const cancelOrder = () => {
        router.put(`/orders/${order.id}`, {
            status: 'cancelled',
        });
    };

    const getStatusConfig = (status: string) => {
        switch (status) {
            case 'completed':
                return { 
                    bg: 'bg-emerald-100', 
                    text: 'text-emerald-700', 
                    icon: CheckCircle, 
                    label: 'Completed',
                    border: 'border-emerald-200',
                    gradient: 'from-emerald-500 to-teal-600'
                };
            case 'pending':
                return { 
                    bg: 'bg-amber-100', 
                    text: 'text-amber-700', 
                    icon: Clock, 
                    label: 'Pending',
                    border: 'border-amber-200',
                    gradient: 'from-amber-500 to-orange-600'
                };
            case 'cancelled':
                return { 
                    bg: 'bg-red-100', 
                    text: 'text-red-700', 
                    icon: XCircle, 
                    label: 'Cancelled',
                    border: 'border-red-200',
                    gradient: 'from-red-500 to-rose-600'
                };
            default:
                return { 
                    bg: 'bg-slate-100', 
                    text: 'text-slate-600', 
                    icon: Package, 
                    label: status,
                    border: 'border-slate-200',
                    gradient: 'from-slate-500 to-slate-600'
                };
        }
    };

    // Calculate subtotal for each item (quantity × price)
    const calculateItemSubtotal = (item: OrderItem) => {
        return item.quantity * item.price;
    };

    // Calculate grand total from all items
    const grandTotal = order.items.reduce((sum, item) => {
        return sum + (item.quantity * item.price);
    }, 0);

    const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0);
    const tax = grandTotal * 0.12; // 12% VAT
    const shippingCost = grandTotal > 1000 ? 0 : 50; // Free shipping over ₱1000
    const finalTotal = grandTotal + tax + shippingCost;
    
    const formattedDate = new Date(order.created_at).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });

    const statusConfig = getStatusConfig(order.status);
    const StatusIcon = statusConfig.icon;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Order #${order.id}`} />

            <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 min-h-screen">

                {/* HEADER - Redesigned */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-indigo-600">
                            <div className="h-1 w-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
                            <span className="text-sm font-semibold uppercase tracking-wide">Order Details</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                                <Package className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                                Order #{order.id}
                            </h1>
                        </div>
                        <p className="text-slate-500 text-lg">
                            Complete order information and details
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
                        <Link href={`/orders/${order.id}/edit`}>
                            <Button 
                                variant="outline"
                                className="gap-2 border-slate-300 hover:bg-amber-50 hover:border-amber-300 transition-all duration-200"
                            >
                                <Edit className="h-4 w-4" />
                                Edit Order
                            </Button>
                        </Link>
                        <a
                            href={`/orders/${order.id}/invoice`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <Button className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md hover:shadow-lg transition-all duration-200">
                                <FileText className="h-4 w-4" />
                                Invoice
                            </Button>
                        </a>
                    </div>
                </div>

                {/* STATUS BANNER */}
                <div className={`bg-gradient-to-r ${statusConfig.gradient} rounded-xl p-4 shadow-lg`}>
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                                <StatusIcon className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <p className="text-white font-semibold">Current Order Status</p>
                                <p className="text-white/80 text-sm">Order placed on {formattedDate}</p>
                            </div>
                        </div>
                        <Badge className="bg-white/20 text-white hover:bg-white/30 border-0 px-4 py-2 text-sm font-semibold">
                            {statusConfig.label}
                        </Badge>
                    </div>
                </div>

                {/* MAIN CONTENT - Two columns */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Left Column - Order Info & Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Information Card */}
                        <Card className="border-0 shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border-b">
                                <CardHeader>
                                    <CardTitle className="text-2xl font-bold text-slate-800">Order Information</CardTitle>
                                    <CardDescription>
                                        Customer and order details
                                    </CardDescription>
                                </CardHeader>
                            </div>

                            <CardContent className="pt-6">
                                <div className="grid gap-6 md:grid-cols-2">
                                    {/* Customer Info */}
                                    <div className="space-y-4">
                                        <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider flex items-center gap-2">
                                            <div className="h-px w-4 bg-indigo-300"></div>
                                            Customer Details
                                        </h3>
                                        
                                        <div className="bg-slate-50 rounded-xl p-5 space-y-4">
                                            <div className="flex items-start gap-3">
                                                <div className="p-2 bg-indigo-100 rounded-lg">
                                                    <User className="h-4 w-4 text-indigo-600" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500">Customer Name</p>
                                                    <p className="font-semibold text-slate-800">
                                                        {order.user?.name ?? 'N/A'}
                                                    </p>
                                                </div>
                                            </div>

                                            {order.user?.email && (
                                                <div className="flex items-start gap-3">
                                                    <div className="p-2 bg-indigo-100 rounded-lg">
                                                        <Package className="h-4 w-4 text-indigo-600" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-500">Email Address</p>
                                                        <p className="text-sm text-slate-700">
                                                            {order.user.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            {order.user?.phone && (
                                                <div className="flex items-start gap-3">
                                                    <div className="p-2 bg-indigo-100 rounded-lg">
                                                        <Phone className="h-4 w-4 text-indigo-600" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-500">Phone Number</p>
                                                        <p className="text-sm text-slate-700">
                                                            {order.user.phone}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex items-start gap-3">
                                                <div className="p-2 bg-indigo-100 rounded-lg">
                                                    <Calendar className="h-4 w-4 text-indigo-600" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500">Order Date</p>
                                                    <p className="text-sm text-slate-700">
                                                        {formattedDate}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Shipping Info */}
                                    <div className="space-y-4">
                                        <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider flex items-center gap-2">
                                            <div className="h-px w-4 bg-indigo-300"></div>
                                            Shipping Information
                                        </h3>
                                        
                                        <div className="bg-slate-50 rounded-xl p-5 space-y-4">
                                            <div className="flex items-start gap-3">
                                                <div className="p-2 bg-indigo-100 rounded-lg">
                                                    <Truck className="h-4 w-4 text-indigo-600" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500">Shipping Method</p>
                                                    <p className="font-semibold text-slate-800">
                                                        Standard Delivery
                                                    </p>
                                                </div>
                                            </div>

                                            {order.user?.address && (
                                                <div className="flex items-start gap-3">
                                                    <div className="p-2 bg-indigo-100 rounded-lg">
                                                        <MapPin className="h-4 w-4 text-indigo-600" />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs text-slate-500">Delivery Address</p>
                                                        <p className="text-sm text-slate-700">
                                                            {order.user.address}
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex items-start gap-3">
                                                <div className="p-2 bg-indigo-100 rounded-lg">
                                                    <Package className="h-4 w-4 text-indigo-600" />
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500">Tracking Number</p>
                                                    <p className="text-sm font-mono text-slate-700">
                                                        {order.status === 'completed' ? `TRK-${order.id}${Math.random().toString(36).substring(7).toUpperCase()}` : 'Not yet assigned'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Order Items Card */}
                        <Card className="border-0 shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <CardTitle className="text-2xl font-bold text-slate-800">Order Items</CardTitle>
                                            <CardDescription className="text-slate-500 mt-1">
                                                {totalItems} item{totalItems !== 1 ? 's' : ''} in this order
                                            </CardDescription>
                                        </div>
                                        <Badge variant="outline" className="gap-1">
                                            <ShoppingBag className="h-3 w-3" />
                                            {order.items.length} Products
                                        </Badge>
                                    </div>
                                </CardHeader>
                            </div>

                            <CardContent className="p-0">
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow className="bg-gradient-to-r from-slate-100 to-slate-50 border-b-2 border-slate-200">
                                                <TableHead className="font-semibold text-slate-700">Product</TableHead>
                                                <TableHead className="w-24 text-center font-semibold text-slate-700">Quantity</TableHead>
                                                <TableHead className="w-32 text-right font-semibold text-slate-700">Unit Price</TableHead>
                                                <TableHead className="w-32 text-right font-semibold text-slate-700">Subtotal</TableHead>
                                            </TableRow>
                                        </TableHeader>

                                        <TableBody>
                                            {order.items.length === 0 ? (
                                                <TableRow>
                                                    <TableCell colSpan={4} className="text-center py-12">
                                                        <div className="flex flex-col items-center gap-2 text-slate-500">
                                                            <Package className="h-12 w-12 opacity-50" />
                                                            <p className="text-lg font-medium">No items in this order</p>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ) : (
                                                order.items.map((item, index) => {
                                                    const subtotal = calculateItemSubtotal(item);
                                                    return (
                                                        <TableRow 
                                                            key={item.id}
                                                            className={`hover:bg-indigo-50/50 transition-all duration-200 group ${
                                                                index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'
                                                            }`}
                                                        >
                                                            <TableCell className="font-medium text-slate-800">
                                                                <div className="flex items-center gap-2">
                                                                    <div className="w-2 h-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full"></div>
                                                                    {item.product_name}
                                                                </div>
                                                            </TableCell>
                                                            <TableCell className="text-center">
                                                                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-indigo-100 text-indigo-700 font-semibold text-sm">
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
                                                        </TableRow>
                                                    );
                                                })
                                            )}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Right Column - Summary & Actions */}
                    <div className="space-y-6">
                        {/* Financial Summary Card */}
                        <Card className="border-0 shadow-xl overflow-hidden">
                            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-6">
                                <h3 className="text-white/90 text-sm font-semibold uppercase tracking-wider mb-4">
                                    Financial Summary
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center text-white">
                                        <span className="text-sm">Subtotal</span>
                                        <span className="text-xl font-semibold">₱{grandTotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-white/80">
                                        <span className="text-sm">Shipping Fee</span>
                                        <span className="text-sm">₱{shippingCost.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-white/80">
                                        <span className="text-sm">Tax (12% VAT)</span>
                                        <span className="text-sm">₱{tax.toLocaleString()}</span>
                                    </div>
                                    <div className="border-t border-white/20 my-2"></div>
                                    <div className="flex justify-between items-center text-white">
                                        <span className="text-lg font-bold">Total Amount</span>
                                        <span className="text-3xl font-bold">₱{finalTotal.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Order Statistics */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold text-slate-800">Order Statistics</CardTitle>
                                <CardDescription>Quick overview</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                    <span className="text-sm text-slate-600">Total Items</span>
                                    <span className="font-bold text-lg text-slate-800">{totalItems}</span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                    <span className="text-sm text-slate-600">Unique Products</span>
                                    <span className="font-bold text-lg text-slate-800">{order.items.length}</span>
                                </div>
                                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                    <span className="text-sm text-slate-600">Average Item Price</span>
                                    <span className="font-bold text-lg text-slate-800">
                                        ₱{(grandTotal / totalItems || 0).toLocaleString()}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-slate-600">Order Status</span>
                                    <Badge className={`${statusConfig.bg} ${statusConfig.text} border-0`}>
                                        {statusConfig.label}
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Actions Card */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-lg font-semibold text-slate-800">Actions</CardTitle>
                                <CardDescription>Manage this order</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <a
                                    href={`/orders/${order.id}/invoice`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full"
                                >
                                    <Button variant="outline" className="w-full gap-2 justify-start border-slate-300 hover:bg-emerald-50 hover:border-emerald-300 transition-all">
                                        <Printer className="h-4 w-4 text-emerald-600" />
                                        Print Invoice
                                    </Button>
                                </a>
                                
                                <Link href={`/orders/${order.id}/edit`} className="w-full">
                                    <Button variant="outline" className="w-full gap-2 justify-start border-slate-300 hover:bg-amber-50 hover:border-amber-300 transition-all">
                                        <Edit className="h-4 w-4 text-amber-600" />
                                        Edit Order
                                    </Button>
                                </Link>

                                {order.status === 'pending' && (
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button 
                                                variant="destructive" 
                                                className="w-full gap-2"
                                            >
                                                <XCircle className="h-4 w-4" />
                                                Cancel Order
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Cancel Order?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently cancel order #{order.id}
                                                    and adjust inventory accordingly.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Keep Order</AlertDialogCancel>
                                                <AlertDialogAction onClick={cancelOrder} className="bg-red-600 hover:bg-red-700">
                                                    Yes, Cancel Order
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>

            </div>
        </AppLayout>
    );
}