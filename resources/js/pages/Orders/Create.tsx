import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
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
    Plus, 
    Trash2, 
    ShoppingCart, 
    Package, 
    DollarSign,
    TrendingUp,
    AlertCircle,
    CheckCircle,
    XCircle
} from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Orders', href: '/orders' },
    { title: 'Create Order', href: '/orders/create' },
];

type Product = {
    id: number;
    name: string;
    price: number;
    stock: number;
};

type Item = {
    product_id: number;
    name: string;
    price: number;
    stock: number;
    quantity: number;
};

export default function Create() {
    const { products } = usePage<{ products: Product[] }>().props;

    const [items, setItems] = useState<Item[]>([]);

    const addItem = () => {
        setItems([
            ...items,
            {
                product_id: 0,
                name: '',
                price: 0,
                stock: 0,
                quantity: 1,
            },
        ]);
    };

    const updateItem = (index: number, field: string, value: any) => {
        const updated = [...items];

        if (field === 'product') {
            const product = products.find(p => p.id === Number(value));

            if (product) {
                updated[index] = {
                    product_id: product.id,
                    name: product.name,
                    price: product.price,
                    stock: product.stock,
                    quantity: 1,
                };
            }
        } else {
            (updated[index] as any)[field] = value;
        }

        setItems(updated);
    };

    const removeItem = (index: number) => {
        setItems(items.filter((_, i) => i !== index));
    };

    const grandTotal = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const hasStockError = items.some(
        item => item.product_id && item.quantity > item.stock
    );

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const uniqueProducts = items.length;

    const submit = () => {
        const payload = items.map(item => ({
            product_id: item.product_id,
            quantity: item.quantity,
        }));

        router.post('/orders', {
            items: payload,
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create Order" />

            <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 min-h-screen">

                {/* HEADER - Redesigned */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-emerald-600">
                            <div className="h-1 w-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"></div>
                            <span className="text-sm font-semibold uppercase tracking-wide">Order Management</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg">
                                <ShoppingCart className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                                Create New Order
                            </h1>
                        </div>
                        <p className="text-slate-500 text-lg">
                            Add products to build a new customer order
                        </p>
                    </div>
                    
                    <Link href="/orders">
                        <Button 
                            variant="outline" 
                            className="gap-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400 transition-all duration-200"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Orders
                        </Button>
                    </Link>
                </div>

                {/* STATISTICS CARDS - For order summary */}
                <div className="grid gap-5 md:grid-cols-3">
                    <Card className="border-0 bg-gradient-to-br from-white to-emerald-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Items in Cart</CardTitle>
                            <div className="p-2 bg-emerald-100 rounded-lg">
                                <Package className="h-5 w-5 text-emerald-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{totalItems}</div>
                            <p className="text-xs text-slate-500 mt-1">Total quantity</p>
                            <div className="mt-3 h-1 bg-emerald-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full" style={{ width: `${Math.min((totalItems / 50) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-blue-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Products Selected</CardTitle>
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <ShoppingCart className="h-5 w-5 text-blue-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{uniqueProducts}</div>
                            <p className="text-xs text-slate-500 mt-1">Unique products</p>
                            <div className="mt-3 h-1 bg-blue-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" style={{ width: `${Math.min((uniqueProducts / 20) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-purple-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Total Amount</CardTitle>
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <DollarSign className="h-5 w-5 text-purple-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">
                                ₱{grandTotal.toLocaleString()}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Before tax & shipping</p>
                            <div className="mt-3 h-1 bg-purple-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full" style={{ width: `${Math.min((grandTotal / 50000) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* ITEMS SECTION - Redesigned */}
                <Card className="border-0 shadow-xl overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div>
                                <CardTitle className="text-2xl font-bold text-slate-800">Order Items</CardTitle>
                                <CardDescription className="text-slate-500 mt-1">
                                    Add products to build your order
                                </CardDescription>
                            </div>
                            
                            <Button 
                                onClick={addItem}
                                className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md hover:shadow-lg transition-all duration-200"
                            >
                                <Plus className="h-4 w-4" />
                                Add Product
                            </Button>
                        </div>
                    </CardHeader>

                    <CardContent className="p-6">
                        {items.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="flex flex-col items-center gap-3 text-slate-500">
                                    <div className="p-4 bg-slate-100 rounded-full">
                                        <ShoppingCart className="h-12 w-12 text-slate-400" />
                                    </div>
                                    <p className="text-xl font-semibold text-slate-600">No items added yet</p>
                                    <p className="text-sm text-slate-400">Start by adding products to this order</p>
                                    <Button 
                                        onClick={addItem}
                                        className="mt-2 bg-emerald-600 hover:bg-emerald-700"
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Add First Product
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {/* Table Header - Desktop */}
                                <div className="hidden md:grid grid-cols-12 gap-3 px-4 py-3 bg-slate-100 rounded-lg text-sm font-semibold text-slate-700">
                                    <div className="col-span-5">Product</div>
                                    <div className="col-span-2">Quantity</div>
                                    <div className="col-span-2">Unit Price</div>
                                    <div className="col-span-2">Subtotal</div>
                                    <div className="col-span-1">Actions</div>
                                </div>

                                {/* Items List */}
                                {items.map((item, index) => (
                                    <div
                                        key={index}
                                        className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start md:items-end border-2 border-slate-100 rounded-xl p-4 hover:border-emerald-200 transition-all duration-200 bg-white shadow-sm"
                                    >
                                        {/* PRODUCT */}
                                        <div className="col-span-1 md:col-span-5">
                                            <label className="text-xs font-semibold text-slate-600 md:hidden block mb-2">
                                                Product
                                            </label>
                                            <Select
                                                onValueChange={(value) =>
                                                    updateItem(index, 'product', value)
                                                }
                                                value={item.product_id ? String(item.product_id) : undefined}
                                            >
                                                <SelectTrigger className="border-slate-200 focus:border-emerald-300">
                                                    <SelectValue placeholder="Select product" />
                                                </SelectTrigger>

                                                <SelectContent>
                                                    {products.map(p => (
                                                        <SelectItem
                                                            key={p.id}
                                                            value={String(p.id)}
                                                            disabled={p.stock === 0}
                                                            className="flex justify-between"
                                                        >
                                                            <div className="flex justify-between w-full">
                                                                <span>{p.name}</span>
                                                                <span className="text-xs text-slate-500 ml-2">
                                                                    ₱{p.price} | Stock: {p.stock}
                                                                </span>
                                                            </div>
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* QTY */}
                                        <div className="col-span-1 md:col-span-2">
                                            <label className="text-xs font-semibold text-slate-600 md:hidden block mb-2">
                                                Quantity
                                            </label>
                                            <Input
                                                type="number"
                                                min={1}
                                                value={item.quantity}
                                                onChange={(e) =>
                                                    updateItem(
                                                        index,
                                                        'quantity',
                                                        Number(e.target.value)
                                                    )
                                                }
                                                className="border-slate-200 focus:border-emerald-300"
                                            />
                                            {item.product_id && item.quantity > item.stock && (
                                                <div className="flex items-center gap-1 mt-1 text-red-500 text-xs">
                                                    <AlertCircle className="h-3 w-3" />
                                                    Not enough stock (Max: {item.stock})
                                                </div>
                                            )}
                                        </div>

                                        {/* PRICE */}
                                        <div className="col-span-1 md:col-span-2">
                                            <label className="text-xs font-semibold text-slate-600 md:hidden block mb-2">
                                                Unit Price
                                            </label>
                                            <div className="relative">
                                                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3 w-3 text-slate-400" />
                                                <Input 
                                                    value={item.price} 
                                                    disabled 
                                                    className="pl-7 bg-slate-50 border-slate-200"
                                                />
                                            </div>
                                        </div>

                                        {/* SUBTOTAL */}
                                        <div className="col-span-1 md:col-span-2">
                                            <label className="text-xs font-semibold text-slate-600 md:hidden block mb-2">
                                                Subtotal
                                            </label>
                                            <div className="relative">
                                                <TrendingUp className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3 w-3 text-emerald-500" />
                                                <Input
                                                    value={`₱${(item.price * item.quantity).toLocaleString()}`}
                                                    disabled
                                                    className="pl-7 bg-emerald-50 border-emerald-200 text-emerald-700 font-semibold"
                                                />
                                            </div>
                                        </div>

                                        {/* REMOVE */}
                                        <div className="col-span-1 md:col-span-1 flex justify-end md:justify-start mt-3 md:mt-0">
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </AlertDialogTrigger>
                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>Remove Item</AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            Are you sure you want to remove {item.name || 'this item'} from the order?
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>
                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction onClick={() => removeItem(index)}>
                                                            Remove
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* ORDER SUMMARY - Redesigned */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Notes Section */}
                    <Card className="lg:col-span-1 border-0 shadow-lg">
                        <CardHeader>
                            <CardTitle className="text-lg font-semibold text-slate-800">Order Notes</CardTitle>
                            <CardDescription>Add special instructions</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <textarea 
                                className="w-full h-32 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-300 focus:ring-1 focus:ring-emerald-300"
                                placeholder="Any special notes for this order..."
                            ></textarea>
                        </CardContent>
                    </Card>

                    {/* Total Card - Redesigned */}
                    <Card className="lg:col-span-2 border-0 shadow-xl overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6">
                            <h3 className="text-white/90 text-sm font-semibold uppercase tracking-wider mb-4">
                                Order Summary
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-white">
                                    <span className="text-sm">Subtotal</span>
                                    <span className="text-xl font-semibold">₱{grandTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-white/80">
                                    <span className="text-sm">Shipping Fee</span>
                                    <span className="text-sm">Calculated at checkout</span>
                                </div>
                                <div className="flex justify-between items-center text-white/80">
                                    <span className="text-sm">Tax (12% VAT)</span>
                                    <span className="text-sm">₱{(grandTotal * 0.12).toLocaleString()}</span>
                                </div>
                                <div className="border-t border-white/20 my-2"></div>
                                <div className="flex justify-between items-center text-white">
                                    <span className="text-lg font-bold">Total</span>
                                    <span className="text-3xl font-bold">₱{(grandTotal * 1.12).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                        
                        <CardContent className="pt-6">
                            {hasStockError && (
                                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 text-sm">
                                    <XCircle className="h-4 w-4" />
                                    Some items have insufficient stock. Please adjust quantities.
                                </div>
                            )}
                            
                            <Button
                                onClick={submit}
                                disabled={hasStockError || items.length === 0}
                                className="w-full gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md hover:shadow-lg transition-all duration-200 text-lg py-6"
                            >
                                <CheckCircle className="h-5 w-5" />
                                Create Order
                            </Button>
                            
                            <p className="text-xs text-slate-400 text-center mt-4">
                                By creating this order, you confirm that all items are available and prices are correct.
                            </p>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </AppLayout>
    );
}