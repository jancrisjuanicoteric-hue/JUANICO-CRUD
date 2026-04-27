import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import productRoutes from '@/routes/products';
import type { BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2, Package, DollarSign, Layers, Search, TrendingUp, AlertCircle } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useState } from 'react';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: productRoutes.index().url,
    },
];

interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    stock: number;
}

interface PageProps {
    products: Product[];
}

export default function Index() {

    const { products } = usePage<PageProps>().props;

    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const { delete: destroy, processing } = useForm();

    const handleDelete = (product: Product) => {
        setSelectedProduct(product);
        setIsDeleteDialogOpen(true);
    };

    const confirmDelete = () => {
        if (!selectedProduct) return;

        destroy(productRoutes.destroy(selectedProduct.id).url, {
            preserveScroll: true,
            onSuccess: () => setIsDeleteDialogOpen(false),
        });
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Calculate statistics
    const totalProducts = filteredProducts.length;
    const totalValue = filteredProducts.reduce((sum, product) => sum + (product.price * product.stock), 0);
    const totalStock = filteredProducts.reduce((sum, product) => sum + product.stock, 0);
    const lowStockProducts = filteredProducts.filter(p => p.stock <= 5).length;
    const outOfStockProducts = filteredProducts.filter(p => p.stock === 0).length;
    const averagePrice = totalProducts > 0 ? totalValue / totalStock : 0;

    const getStockBadge = (stock: number) => {
        if (stock === 0) {
            return <Badge variant="destructive" className="gap-1">Out of Stock</Badge>;
        }
        if (stock <= 5) {
            return <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 gap-1">Low Stock ({stock})</Badge>;
        }
        return <Badge variant="secondary" className="gap-1 text-emerald-700 bg-emerald-100 hover:bg-emerald-100">In Stock ({stock})</Badge>;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />

            <div className="p-4 md:p-8 space-y-6 max-w-7xl mx-auto bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 min-h-screen">

                {/* HEADER - Redesigned */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-emerald-600">
                            <div className="h-1 w-8 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"></div>
                            <span className="text-sm font-semibold uppercase tracking-wide">Product Management</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg">
                                <Package className="h-6 w-6 text-white" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
                                Products
                            </h1>
                        </div>
                        <p className="text-slate-500 text-lg">
                            Manage your product inventory and pricing
                        </p>
                    </div>
                    
                    <Link href={productRoutes.create().url}>
                        <Button className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md hover:shadow-lg transition-all duration-200">
                            <PlusCircle className="h-4 w-4" />
                            New Product
                        </Button>
                    </Link>
                </div>

                {/* STATISTICS CARDS */}
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="border-0 bg-gradient-to-br from-white to-emerald-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Total Products</CardTitle>
                            <div className="p-2 bg-emerald-100 rounded-lg">
                                <Package className="h-5 w-5 text-emerald-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{totalProducts}</div>
                            <p className="text-xs text-slate-500 mt-1">Active products</p>
                            <div className="mt-3 h-1 bg-emerald-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full" style={{ width: `${Math.min((totalProducts / 100) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-blue-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Total Stock Value</CardTitle>
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <DollarSign className="h-5 w-5 text-blue-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">
                                ₱{totalValue.toLocaleString()}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Inventory value</p>
                            <div className="mt-3 h-1 bg-blue-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full" style={{ width: `${Math.min((totalValue / 1000000) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-amber-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Total Stock</CardTitle>
                            <div className="p-2 bg-amber-100 rounded-lg">
                                <Layers className="h-5 w-5 text-amber-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{totalStock.toLocaleString()}</div>
                            <p className="text-xs text-slate-500 mt-1">Units in inventory</p>
                            <div className="mt-3 h-1 bg-amber-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-amber-600 to-orange-600 rounded-full" style={{ width: `${Math.min((totalStock / 10000) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 bg-gradient-to-br from-white to-purple-50/50 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-semibold text-slate-600">Low Stock Alert</CardTitle>
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <AlertCircle className="h-5 w-5 text-purple-600" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-slate-900">{lowStockProducts + outOfStockProducts}</div>
                            <p className="text-xs text-slate-500 mt-1">Products need attention</p>
                            <div className="mt-3 h-1 bg-purple-100 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full" style={{ width: `${Math.min(((lowStockProducts + outOfStockProducts) / totalProducts) * 100, 100)}%` }}></div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* SEARCH BAR - Redesigned */}
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder="Search products by name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9 border-slate-200 focus:border-emerald-300 focus:ring-emerald-300"
                        />
                    </div>
                    <div className="text-sm text-slate-500">
                        Showing {filteredProducts.length} of {products.length} products
                    </div>
                </div>

                {/* PRODUCTS TABLE - Redesigned */}
                <Card className="border-0 shadow-xl overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-slate-50 to-white border-b border-slate-200">
                        <div>
                            <CardTitle className="text-2xl font-bold text-slate-800">Products List</CardTitle>
                            <CardDescription className="text-slate-500 mt-1">
                                Complete inventory of all products
                            </CardDescription>
                        </div>
                    </CardHeader>
                    
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-gradient-to-r from-slate-100 to-slate-50 border-b-2 border-slate-200">
                                        <TableHead className="font-semibold text-slate-700">Product Name</TableHead>
                                        <TableHead className="text-right font-semibold text-slate-700">Price</TableHead>
                                        <TableHead className="text-center font-semibold text-slate-700">Stock</TableHead>
                                        <TableHead className="font-semibold text-slate-700">Description</TableHead>
                                        <TableHead className="text-right font-semibold text-slate-700">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {filteredProducts.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={5} className="text-center py-16">
                                                <div className="flex flex-col items-center gap-3 text-slate-500">
                                                    <div className="p-4 bg-slate-100 rounded-full">
                                                        <Package className="h-12 w-12 text-slate-400" />
                                                    </div>
                                                    <p className="text-xl font-semibold text-slate-600">No products found</p>
                                                    <p className="text-sm text-slate-400">
                                                        {searchTerm ? 'Try adjusting your search' : 'Start by creating your first product'}
                                                    </p>
                                                    {!searchTerm && (
                                                        <Link href={productRoutes.create().url}>
                                                            <Button className="mt-2 bg-emerald-600 hover:bg-emerald-700">
                                                                <PlusCircle className="h-4 w-4 mr-2" />
                                                                Add New Product
                                                            </Button>
                                                        </Link>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        filteredProducts.map((product, index) => (
                                            <TableRow 
                                                key={product.id}
                                                className={`hover:bg-emerald-50/50 transition-all duration-200 group ${
                                                    index % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'
                                                }`}
                                            >
                                                {/* NAME */}
                                                <TableCell className="font-medium">
                                                    <Link
                                                        href={productRoutes.edit(product.id).url}
                                                        className="text-slate-800 hover:text-emerald-600 hover:underline flex items-center gap-2"
                                                    >
                                                        <div className="w-2 h-2 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"></div>
                                                        {product.name}
                                                    </Link>
                                                </TableCell>

                                                {/* PRICE */}
                                                <TableCell className="text-right">
                                                    <span className="font-bold text-emerald-600">
                                                        ₱{product.price.toLocaleString()}
                                                    </span>
                                                </TableCell>

                                                {/* STOCK */}
                                                <TableCell className="text-center">
                                                    {getStockBadge(product.stock)}
                                                </TableCell>

                                                {/* DESCRIPTION */}
                                                <TableCell className="max-w-md">
                                                    <p className="text-sm text-slate-600 line-clamp-2">
                                                        {product.description || '—'}
                                                    </p>
                                                </TableCell>

                                                {/* ACTIONS */}
                                                <TableCell className="text-right">
                                                    <div className="flex items-center justify-end gap-1">
                                                        <Link href={productRoutes.edit(product.id).url}>
                                                            <Button 
                                                                size="sm" 
                                                                variant="ghost"
                                                                className="h-8 w-8 p-0 hover:bg-amber-50 hover:text-amber-600 transition-all"
                                                                title="Edit Product"
                                                            >
                                                                <Edit className="h-4 w-4" />
                                                            </Button>
                                                        </Link>

                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            onClick={() => handleDelete(product)}
                                                            disabled={processing}
                                                            className="h-8 w-8 p-0 hover:bg-red-50 hover:text-red-600 transition-all"
                                                            title="Delete Product"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                        
                        {/* Footer summary */}
                        {filteredProducts.length > 0 && (
                            <div className="border-t border-slate-200 bg-slate-50/50 px-6 py-4">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-sm">
                                    <div className="text-slate-600">
                                        Showing <span className="font-semibold text-slate-800">{filteredProducts.length}</span> products
                                    </div>
                                    <div className="flex gap-6">
                                        <div>
                                            <span className="text-slate-500">Total Value:</span>
                                            <span className="ml-2 font-semibold text-emerald-600">₱{totalValue.toLocaleString()}</span>
                                        </div>
                                        <div>
                                            <span className="text-slate-500">Avg Price:</span>
                                            <span className="ml-2 font-semibold text-slate-800">₱{Math.round(averagePrice).toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* DELETE DIALOG - Styled */}
                <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                    <AlertDialogContent className="border-0 shadow-xl">
                        <AlertDialogHeader>
                            <AlertDialogTitle className="text-2xl font-bold text-slate-800">Delete Product</AlertDialogTitle>
                            <AlertDialogDescription className="text-slate-500">
                                Are you sure you want to delete "<span className="font-semibold text-slate-700">{selectedProduct?.name}</span>"?
                                <br />
                                This action cannot be undone and will remove the product from your inventory.
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        <AlertDialogFooter>
                            <AlertDialogCancel disabled={processing} className="border-slate-300 hover:bg-slate-100">
                                Cancel
                            </AlertDialogCancel>

                            <AlertDialogAction
                                onClick={confirmDelete}
                                className="bg-red-600 text-white hover:bg-red-700 focus:ring-red-600"
                                disabled={processing}
                            >
                                {processing ? 'Deleting...' : 'Delete Product'}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>

            </div>
        </AppLayout>
    );
}