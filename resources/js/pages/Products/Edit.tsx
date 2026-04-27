import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import productRoutes from '@/routes/products';
import type { BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
    ArrowLeft, 
    Package, 
    DollarSign, 
    Tag, 
    FileText, 
    Layers,
    Save,
    XCircle,
    AlertCircle
} from 'lucide-react';

interface Product {
    id: number;
    name: string;
    price: number;
    description: string;
    stock: number;
    created_at?: string;
    updated_at?: string;
}

interface Props {
    product: Product;
}

export default function Edit({ product }: Props) {

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Products',
            href: productRoutes.index().url,
        },
        {
            title: 'Edit Product',
            href: productRoutes.edit(product.id).url,
        },
    ];

    const { data, setData, put, processing, errors } = useForm({
        name: product.name || '',
        price: product.price || 0,
        description: product.description || '',
        stock: product.stock || 0,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(productRoutes.update(product.id).url);
    };

    const getStockStatus = (stock: number) => {
        if (stock === 0) return { label: 'Out of Stock', color: 'bg-red-100 text-red-700', icon: AlertCircle };
        if (stock < 10) return { label: 'Low Stock', color: 'bg-amber-100 text-amber-700', icon: AlertCircle };
        return { label: 'In Stock', color: 'bg-emerald-100 text-emerald-700', icon: Package };
    };

    const stockStatus = getStockStatus(data.stock);
    const StockIcon = stockStatus.icon;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Edit ${product.name}`} />

            <div className="p-4 md:p-8 space-y-6 max-w-4xl mx-auto bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 min-h-screen">
                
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
                                Edit Product
                            </h1>
                        </div>
                        <p className="text-slate-500 text-lg">
                            Update product #{product.id} details and information
                        </p>
                    </div>
                    
                    <Button 
                        type="button"
                        variant="outline"
                        onClick={() => window.history.back()}
                        className="gap-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400 transition-all duration-200"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Products
                    </Button>
                </div>

                {/* Product Info Banner */}
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-200">
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                <Package className="h-5 w-5 text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-xs text-slate-500">Currently Editing</p>
                                <p className="font-semibold text-slate-800">{product.name}</p>
                            </div>
                        </div>
                        <Badge className={`${stockStatus.color} border-0 px-4 py-2 text-sm font-semibold`}>
                            <StockIcon className="h-3 w-3 mr-1" />
                            Current Stock: {product.stock} units
                        </Badge>
                    </div>
                </div>

                {/* Main Form Card */}
                <Card className="border-0 shadow-xl overflow-hidden">
                    <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-b">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold text-slate-800">Product Information</CardTitle>
                            <CardDescription className="text-slate-500">
                                Update the product details below
                            </CardDescription>
                        </CardHeader>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <CardContent className="pt-6 space-y-6">
                            
                            {/* Product Name */}
                            <div className="space-y-2">
                                <Label htmlFor="name" className="text-slate-700 font-semibold flex items-center gap-2">
                                    <Tag className="h-4 w-4 text-emerald-600" />
                                    Product Name
                                </Label>
                                <Input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Enter product name"
                                    className="border-slate-200 focus:border-emerald-300 focus:ring-emerald-300 transition-all"
                                    required
                                />
                                {errors.name && (
                                    <p className="text-sm text-red-600 mt-1">{errors.name}</p>
                                )}
                            </div>

                            {/* Two-column layout for Price and Stock */}
                            <div className="grid gap-6 md:grid-cols-2">
                                {/* Price */}
                                <div className="space-y-2">
                                    <Label htmlFor="price" className="text-slate-700 font-semibold flex items-center gap-2">
                                        <DollarSign className="h-4 w-4 text-emerald-600" />
                                        Price (PHP)
                                    </Label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500">₱</span>
                                        <Input
                                            id="price"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data.price}
                                            onChange={(e) => setData('price', Number(e.target.value))}
                                            placeholder="0.00"
                                            className="pl-8 border-slate-200 focus:border-emerald-300 focus:ring-emerald-300 transition-all"
                                            required
                                        />
                                    </div>
                                    {errors.price && (
                                        <p className="text-sm text-red-600 mt-1">{errors.price}</p>
                                    )}
                                </div>

                                {/* Stock Quantity */}
                                <div className="space-y-2">
                                    <Label htmlFor="stock" className="text-slate-700 font-semibold flex items-center gap-2">
                                        <Layers className="h-4 w-4 text-emerald-600" />
                                        Stock Quantity
                                    </Label>
                                    <Input
                                        id="stock"
                                        type="number"
                                        min="0"
                                        value={data.stock}
                                        onChange={(e) => setData('stock', Number(e.target.value))}
                                        placeholder="Enter stock quantity"
                                        className="border-slate-200 focus:border-emerald-300 focus:ring-emerald-300 transition-all"
                                        required
                                    />
                                    {errors.stock && (
                                        <p className="text-sm text-red-600 mt-1">{errors.stock}</p>
                                    )}
                                    {data.stock < 10 && data.stock > 0 && (
                                        <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                                            <AlertCircle className="h-3 w-3" />
                                            Low stock warning: Only {data.stock} units remaining
                                        </p>
                                    )}
                                    {data.stock === 0 && (
                                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                                            <AlertCircle className="h-3 w-3" />
                                            Product is out of stock
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label htmlFor="description" className="text-slate-700 font-semibold flex items-center gap-2">
                                    <FileText className="h-4 w-4 text-emerald-600" />
                                    Description
                                </Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Enter product description..."
                                    rows={5}
                                    className="border-slate-200 focus:border-emerald-300 focus:ring-emerald-300 transition-all resize-none"
                                />
                                {errors.description && (
                                    <p className="text-sm text-red-600 mt-1">{errors.description}</p>
                                )}
                                <p className="text-xs text-slate-400">
                                    {data.description.length} characters (recommended: 100-500 characters)
                                </p>
                            </div>

                            {/* Preview Section */}
                            <div className="mt-6 p-4 bg-gradient-to-r from-slate-50 to-white rounded-lg border border-slate-200">
                                <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                                    <Package className="h-4 w-4 text-emerald-600" />
                                    Live Preview
                                </h3>
                                <div className="space-y-2">
                                    <div>
                                        <span className="text-xs text-slate-500">Name:</span>
                                        <p className="text-sm font-medium text-slate-800">{data.name || 'Not set'}</p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-slate-500">Price:</span>
                                        <p className="text-sm font-bold text-emerald-600">
                                            ₱{Number(data.price).toLocaleString() || '0'}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-xs text-slate-500">Stock:</span>
                                        <p className="text-sm font-semibold text-slate-700">
                                            {Number(data.stock).toLocaleString()} units
                                            {data.stock !== product.stock && (
                                                <span className="ml-2 text-xs text-amber-600">
                                                    (was {product.stock} units)
                                                </span>
                                            )}
                                        </p>
                                    </div>
                                    {data.description && (
                                        <div>
                                            <span className="text-xs text-slate-500">Description:</span>
                                            <p className="text-sm text-slate-600 line-clamp-2">{data.description}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Change Summary */}
                            {(data.name !== product.name || 
                              data.price !== product.price || 
                              data.stock !== product.stock || 
                              data.description !== product.description) && (
                                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                                    <h4 className="text-xs font-semibold text-amber-800 mb-2 flex items-center gap-1">
                                        <AlertCircle className="h-3 w-3" />
                                        Unsaved Changes
                                    </h4>
                                    <ul className="text-xs text-amber-700 space-y-1">
                                        {data.name !== product.name && <li>• Product name has been modified</li>}
                                        {data.price !== product.price && <li>• Price has been changed</li>}
                                        {data.stock !== product.stock && (
                                            <li>• Stock level updated: {product.stock} → {data.stock} units</li>
                                        )}
                                        {data.description !== product.description && <li>• Description has been updated</li>}
                                    </ul>
                                </div>
                            )}

                        </CardContent>

                        <CardFooter className="flex justify-end gap-3 border-t border-slate-200 bg-slate-50/50 pt-6">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => window.history.back()}
                                className="gap-2 border-slate-300 hover:bg-slate-100 hover:border-slate-400 transition-all"
                            >
                                <XCircle className="h-4 w-4" />
                                Cancel
                            </Button>

                            <Button 
                                type="submit" 
                                disabled={processing}
                                className="gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md hover:shadow-lg transition-all duration-200"
                            >
                                <Save className="h-4 w-4" />
                                {processing ? 'Saving...' : 'Save Changes'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>

                {/* Help Card */}
                <Card className="border-0 shadow-lg bg-gradient-to-r from-blue-50 to-indigo-50">
                    <CardContent className="pt-6">
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <Package className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-800 mb-1">Editing Tips</h4>
                                <ul className="text-sm text-slate-600 space-y-1">
                                    <li>• Update stock levels regularly to maintain accuracy</li>
                                    <li>• Adjust prices based on market trends and costs</li>
                                    <li>• Keep descriptions up-to-date with product features</li>
                                    <li>• Review changes in the preview section before saving</li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </AppLayout>
    );
}