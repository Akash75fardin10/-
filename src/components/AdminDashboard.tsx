import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  Edit,
  LogOut,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShoppingCart,
  Store,
  Trash2,
  X,
} from 'lucide-react';
import { CategoryId, Language, OrderRecord, OrderStatus, Product } from '../types';
import { formatBDT } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface AdminDashboardProps {
  lang: Language;
  products: Product[];
  orders: OrderRecord[];
  onLanguageChange: (lang: Language) => void;
  onLogout: () => void;
  onUpdateProductStock: (productId: number, inStock: boolean) => void;
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: number) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

type AdminTab = 'overview' | 'products' | 'orders' | 'customers';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  lang,
  products,
  orders,
  onLanguageChange,
  onLogout,
  onUpdateProductStock,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Edit Product Form state
  const [editNameBn, setEditNameBn] = useState('');
  const [editNameEn, setEditNameEn] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editOldPrice, setEditOldPrice] = useState('');
  const [editBrand, setEditBrand] = useState('');
  const [editCategory, setEditCategory] = useState<Exclude<CategoryId, 'all'>>('laptops');
  const [editShortSpec, setEditShortSpec] = useState('');
  const [editDesc, setEditDesc] = useState('');

  // New Product Form State
  const [newProductNameBn, setNewProductNameBn] = useState('');
  const [newProductNameEn, setNewProductNameEn] = useState('');
  const [newProductCategory, setNewProductCategory] = useState<Exclude<CategoryId, 'all'>>('laptops');
  const [newProductBrand, setNewProductBrand] = useState('Apple');
  const [newProductPrice, setNewProductPrice] = useState('45000');
  const [newProductOldPrice, setNewProductOldPrice] = useState('50000');
  const [newProductSpec, setNewProductSpec] = useState('8GB RAM · 256GB SSD');
  const [newProductDesc, setNewProductDesc] = useState('High performance authentic tech product with warranty.');

  const totalRevenue = orders.reduce((sum, o) => sum + (o.status !== 'cancelled' ? o.total : 0), 0);
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter((o) => o.status === 'pending').length;
  const activeProductsCount = products.filter((p) => p.inStock).length;

  const filteredProducts = products.filter((p) => {
    const q = searchQuery.toLowerCase();
    if (!q) return true;
    return (
      p.bn.name.toLowerCase().includes(q) ||
      p.en.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q)
    );
  });

  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
    const q = searchQuery.toLowerCase();
    if (!q) return true;
    return (
      o.orderId.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.phone.toLowerCase().includes(q)
    );
  });

  const exportOrdersCSV = () => {
    const headers = ['OrderId,CustomerName,Phone,Address,DeliveryZone,PaymentMethod,Subtotal,Total,Status,Date'];
    const rows = orders.map((o) =>
      `"${o.orderId}","${o.customerName}","${o.phone}","${o.address.replace(/"/g, '""')}",${o.deliveryZone},"${o.paymentMethod}",${o.subtotal},${o.total},"${o.status}","${o.createdAt}"`
    );
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `voltbazar_orders_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportStoreJSON = () => {
    const data = { products, orders, exportedAt: new Date().toISOString() };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `voltbazar_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setEditNameBn(p.bn.name);
    setEditNameEn(p.en.name);
    setEditPrice(String(p.price));
    setEditOldPrice(String(p.oldPrice));
    setEditBrand(p.brand);
    setEditCategory(p.category);
    setEditShortSpec(p.bn.shortSpec);
    setEditDesc(p.bn.desc);
  };

  const handleSaveProductEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const priceNum = Number(editPrice);
    const oldPriceNum = Number(editOldPrice);
    if (isNaN(priceNum) || priceNum <= 0) return;

    const updated: Product = {
      ...editingProduct,
      brand: editBrand,
      category: editCategory,
      price: priceNum,
      oldPrice: isNaN(oldPriceNum) ? priceNum + 5000 : oldPriceNum,
      bn: {
        ...editingProduct.bn,
        name: editNameBn,
        shortSpec: editShortSpec,
        desc: editDesc,
      },
      en: {
        ...editingProduct.en,
        name: editNameEn || editNameBn,
        shortSpec: editShortSpec,
        desc: editDesc,
      },
    };

    onUpdateProduct(updated);
    setEditingProduct(null);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = Number(newProductPrice);
    const oldPriceNum = Number(newProductOldPrice);
    if (isNaN(priceNum) || priceNum <= 0) return;

    const newId = Math.max(...products.map((p) => p.id), 0) + 1;
    const newProduct: Product = {
      id: newId,
      skuBase: 'VB-' + newId,
      category: newProductCategory,
      brand: newProductBrand,
      price: priceNum,
      oldPrice: isNaN(oldPriceNum) ? priceNum + 5000 : oldPriceNum,
      inStock: true,
      rating: '4.8',
      img: products[0].img,
      bn: {
        name: newProductNameBn || 'নতুন গ্যাজেট পণ্য',
        shortSpec: newProductSpec,
        desc: newProductDesc,
        specs: ['অফিশিয়াল ওয়ারেন্টি', '১০০% আসল পণ্য'],
        warranty: '১ বছর অফিশিয়াল ওয়ারেন্টি',
      },
      en: {
        name: newProductNameEn || newProductNameBn || 'New Tech Gadget',
        shortSpec: newProductSpec,
        desc: newProductDesc,
        specs: ['Official Warranty', '100% Authentic'],
        warranty: '1 Year Official Warranty',
      },
      colors: [
        { id: 'black', bn: 'ব্ল্যাক', en: 'Black', code: 'BK', swatch: '#1F2022' },
        { id: 'silver', bn: 'সিলভার', en: 'Silver', code: 'SL', swatch: '#D6D4CE' },
      ],
      configs: [
        { id: 'std', label: 'Standard', price: priceNum, oldPrice: isNaN(oldPriceNum) ? priceNum + 5000 : oldPriceNum, sku: 'STD' },
      ],
    };

    onAddProduct(newProduct);
    setShowAddModal(false);
    setNewProductNameBn('');
    setNewProductNameEn('');
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'delivered':
        return (
          <span className="px-2.5 py-1 rounded-full bg-light-surface-variant text-light-primary font-body text-[12px] font-semibold inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'ডেলিভার্ড' : 'Delivered'}
          </span>
        );
      case 'processing':
        return (
          <span className="px-2.5 py-1 rounded-full bg-light-secondary-container/30 text-light-secondary font-body text-[12px] font-semibold inline-flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'প্রসেসিং' : 'Processing'}
          </span>
        );
      case 'cancelled':
        return (
          <span className="px-2.5 py-1 rounded-full bg-light-error-container text-light-on-error-container font-body text-[12px] font-semibold inline-flex items-center gap-1">
            <X className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'বাতিল' : 'Cancelled'}
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface font-body text-[12px] font-semibold inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {lang === 'bn' ? 'পেন্ডিং' : 'Pending'}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* Admin Top Navigation */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-[8px] bg-light-primary text-light-on-primary inline-flex items-center justify-center shadow-sm">
              <Store className="w-5 h-5" strokeWidth={2.2} />
            </span>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-[18px] text-light-on-surface leading-tight">
                {lang === 'bn' ? 'ভোল্টবাজার অ্যাডমিন কন্ট্রোল' : 'VoltBazar Admin Control'}
              </span>
              <span className="font-mono text-[11px] text-light-on-surface-variant">
                gavbzhhsbkajol@gmail.com
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Export Action Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={exportOrdersCSV}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary font-body text-[12px] font-semibold cursor-pointer"
                title="Export Orders CSV"
              >
                <Download className="w-3.5 h-3.5 text-light-primary" />
                <span>{lang === 'bn' ? 'অর্ডার CSV এক্সপোর্ট' : 'Export Orders CSV'}</span>
              </button>

              <button
                type="button"
                onClick={exportStoreJSON}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-[6px] border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary font-body text-[12px] font-semibold cursor-pointer"
                title="Export Store JSON Backup"
              >
                <Download className="w-3.5 h-3.5 text-light-primary" />
                <span>{lang === 'bn' ? 'ব্যাকআপ JSON' : 'Export JSON Backup'}</span>
              </button>
            </div>

            <div className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low p-1">
              <button
                type="button"
                onClick={() => onLanguageChange('bn')}
                className={`px-3 py-1 rounded-full font-body text-[12px] font-semibold cursor-pointer ${
                  lang === 'bn'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 rounded-full font-body text-[12px] font-semibold cursor-pointer ${
                  lang === 'en'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-error hover:text-light-error font-body text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" strokeWidth={2} />
              <span className="hidden sm:inline">{lang === 'bn' ? 'লগআউট' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Workspace */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-3 gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-[6px] font-body text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {lang === 'bn' ? '📊 ড্যাশবোর্ড ওভারভিউ' : '📊 Dashboard Overview'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-[6px] font-body text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'products'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {lang === 'bn' ? '📦 পণ্য ইনভেন্টরি ও এডিট' : '📦 Product Inventory & Edit'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-[6px] font-body text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'orders'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {lang === 'bn' ? `🛍️ অর্ডার ম্যানেজমেন্ট (${orders.length})` : `🛍️ Order Management (${orders.length})`}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('customers')}
              className={`px-4 py-2 rounded-[6px] font-body text-[14px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'customers'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {lang === 'bn' ? '👥 কাস্টমার লিডস' : '👥 Customer Leads'}
            </button>
          </div>

          {/* Mobile Export Buttons */}
          <div className="flex sm:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={exportOrdersCSV}
              className="px-2.5 py-1.5 rounded-[6px] border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-[11px] font-semibold inline-flex items-center gap-1"
            >
              <Download className="w-3 h-3 text-light-primary" />
              <span>CSV</span>
            </button>
            <button
              type="button"
              onClick={exportStoreJSON}
              className="px-2.5 py-1.5 rounded-[6px] border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-[11px] font-semibold inline-flex items-center gap-1"
            >
              <Download className="w-3 h-3 text-light-primary" />
              <span>JSON</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'bn' ? 'মোট বিক্রয় (রেভিনিউ)' : 'Total Revenue'}
                  </span>
                  <span className="font-mono font-bold text-[24px] text-light-primary tabular-nums">
                    {formatBDT(totalRevenue)}
                  </span>
                </div>
                <span className="w-12 h-12 rounded-[8px] bg-light-surface-variant text-light-primary inline-flex items-center justify-center">
                  <DollarSign className="w-6 h-6" strokeWidth={2.2} />
                </span>
              </div>

              <div className="rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'bn' ? 'মোট অর্ডার সংখ্যা' : 'Total Orders'}
                  </span>
                  <span className="font-mono font-bold text-[24px] text-light-on-surface tabular-nums">
                    {totalOrdersCount}
                  </span>
                </div>
                <span className="w-12 h-12 rounded-[8px] bg-light-surface-container text-light-on-surface inline-flex items-center justify-center">
                  <ShoppingCart className="w-6 h-6" strokeWidth={2} />
                </span>
              </div>

              <div className="rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'bn' ? 'পেন্ডিং অর্ডার' : 'Pending Orders'}
                  </span>
                  <span className="font-mono font-bold text-[24px] text-light-secondary tabular-nums">
                    {pendingOrdersCount}
                  </span>
                </div>
                <span className="w-12 h-12 rounded-[8px] bg-light-secondary-container/30 text-light-secondary inline-flex items-center justify-center">
                  <Clock className="w-6 h-6" strokeWidth={2} />
                </span>
              </div>

              <div className="rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest p-5 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="font-body text-[13px] text-light-on-surface-variant">
                    {lang === 'bn' ? 'স্টকে থাকা পণ্য' : 'Active Products'}
                  </span>
                  <span className="font-mono font-bold text-[24px] text-light-success tabular-nums">
                    {activeProductsCount} / {products.length}
                  </span>
                </div>
                <span className="w-12 h-12 rounded-[8px] bg-light-surface-variant text-light-success inline-flex items-center justify-center">
                  <Package className="w-6 h-6" strokeWidth={2} />
                </span>
              </div>
            </div>

            <div className="rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col">
              <div className="px-6 py-4 border-b border-light-outline-variant flex items-center justify-between">
                <h3 className="font-headline font-semibold text-[16px] text-light-on-surface">
                  {lang === 'bn' ? 'সাম্প্রতিক অর্ডারসমূহ' : 'Recent Orders Summary'}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="font-body text-[13px] font-semibold text-light-primary hover:underline cursor-pointer"
                >
                  {lang === 'bn' ? 'সব দেখুন →' : 'View All →'}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-body text-[12px] text-light-on-surface-variant">
                      <th className="p-3.5 pl-6">{lang === 'bn' ? 'অর্ডার আইডি' : 'Order ID'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'গ্রাহক নাম' : 'Customer'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'ফোন' : 'Phone'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'সর্বমোট' : 'Total'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'স্ট্যাটাস' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant/60 font-body text-[13px]">
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.orderId} className="hover:bg-light-surface transition-colors">
                        <td className="p-3.5 pl-6 font-mono font-bold text-light-on-surface">
                          {o.orderId}
                        </td>
                        <td className="p-3.5 font-semibold text-light-on-surface">{o.customerName}</td>
                        <td className="p-3.5 font-mono text-light-on-surface-variant">{o.phone}</td>
                        <td className="p-3.5 font-mono font-bold text-light-primary tabular-nums">
                          {formatBDT(o.total)}
                        </td>
                        <td className="p-3.5">{getStatusBadge(o.status)}</td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-light-on-surface-variant">
                          {lang === 'bn' ? 'কোনো অর্ডার পাওয়া যায়নি।' : 'No orders found.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Product Inventory & Edit */}
        {activeTab === 'products' && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative w-full flex items-center">
                  <Search className="absolute left-3 w-4 h-4 text-light-on-surface-variant" strokeWidth={1.8} />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === 'bn' ? 'পণ্য খুঁজুন...' : 'Search products...'}
                    className="w-full pl-9 pr-3 py-2 rounded-[6px] border border-light-outline-variant bg-light-surface font-body text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2.2} />
                <span>{lang === 'bn' ? '+ নতুন পণ্য যোগ করুন' : '+ Add New Product'}</span>
              </button>
            </div>

            <div className="rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-body text-[12px] text-light-on-surface-variant">
                      <th className="p-3.5 pl-6">{lang === 'bn' ? 'ছবি' : 'Image'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'পণ্যের নাম' : 'Product Name'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'ব্র্যান্ড' : 'Brand'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'মূল্য (BDT)' : 'Price (BDT)'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'স্ট্যাটাস' : 'Stock Status'}</th>
                      <th className="p-3.5 pr-6 text-right">{lang === 'bn' ? 'অ্যাকশন' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant/60 font-body text-[13px]">
                    {filteredProducts.map((p) => {
                      const info = p[lang];
                      return (
                        <tr key={p.id} className="hover:bg-light-surface transition-colors">
                          <td className="p-3.5 pl-6">
                            <div className="w-12 h-12 rounded-[6px] bg-light-surface-container-low p-1 border border-light-outline-variant flex items-center justify-center">
                              <ProductImage src={p.img} fallbackSrc={p.fallbackImg} alt={info.name} className="w-full h-full object-contain" />
                            </div>
                          </td>
                          <td className="p-3.5 font-semibold text-light-on-surface">{info.name}</td>
                          <td className="p-3.5 font-mono text-light-on-surface-variant uppercase">{p.brand}</td>
                          <td className="p-3.5 font-mono font-bold text-light-primary tabular-nums">
                            {formatBDT(p.price)}
                          </td>
                          <td className="p-3.5">
                            <button
                              type="button"
                              onClick={() => onUpdateProductStock(p.id, !p.inStock)}
                              className={`px-3 py-1 rounded-full font-body text-[12px] font-semibold transition-colors cursor-pointer ${
                                p.inStock
                                  ? 'bg-light-surface-variant text-light-primary'
                                  : 'bg-light-error-container text-light-on-error-container'
                              }`}
                            >
                              {p.inStock ? (lang === 'bn' ? 'ইন স্টক' : 'In Stock') : (lang === 'bn' ? 'স্টক আউট' : 'Out of Stock')}
                            </button>
                          </td>
                          <td className="p-3.5 pr-6 text-right flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEdit(p)}
                              className="px-3 py-1.5 rounded-[6px] border border-light-outline-variant bg-light-surface hover:border-light-primary font-body text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              <span>{lang === 'bn' ? 'সম্পাদনা' : 'Edit'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteProduct(p.id)}
                              aria-label="Delete product"
                              className="p-1.5 rounded-[6px] border border-light-outline-variant text-light-on-surface-variant hover:text-light-error hover:border-light-error transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Order Management */}
        {activeTab === 'orders' && (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="font-body text-[13px] font-semibold text-light-on-surface-variant">
                  {lang === 'bn' ? 'ফিল্টার স্ট্যাটাস:' : 'Filter Status:'}
                </span>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-1.5 font-body text-[13px] text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  <option value="all">{lang === 'bn' ? 'সব অর্ডার' : 'All Orders'}</option>
                  <option value="pending">{lang === 'bn' ? 'পেন্ডিং' : 'Pending'}</option>
                  <option value="processing">{lang === 'bn' ? 'প্রসেসিং' : 'Processing'}</option>
                  <option value="delivered">{lang === 'bn' ? 'ডেলিভার্ড' : 'Delivered'}</option>
                  <option value="cancelled">{lang === 'bn' ? 'বাতিল' : 'Cancelled'}</option>
                </select>
              </div>

              <span className="font-mono text-[13px] text-light-on-surface-variant">
                {lang === 'bn' ? `মোট ${filteredOrders.length}টি অর্ডার` : `${filteredOrders.length} orders found`}
              </span>
            </div>

            <div className="rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-body text-[12px] text-light-on-surface-variant">
                      <th className="p-3.5 pl-6">{lang === 'bn' ? 'অর্ডার আইডি' : 'Order ID'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'গ্রাহক ও ফোন' : 'Customer & Phone'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'ডেলিভারি ঠিকানা' : 'Address'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'মূল্য ও মাধ্যম' : 'Total & Payment'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'স্ট্যাটাস আপডেট' : 'Update Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant/60 font-body text-[13px]">
                    {filteredOrders.map((o) => (
                      <tr key={o.orderId} className="hover:bg-light-surface transition-colors">
                        <td className="p-3.5 pl-6 font-mono font-bold text-light-on-surface">
                          {o.orderId}
                          <div className="font-body text-[11px] text-light-on-surface-variant font-normal">
                            {new Date(o.createdAt).toLocaleString()}
                          </div>
                        </td>
                        <td className="p-3.5">
                          <div className="font-semibold text-light-on-surface">{o.customerName}</div>
                          <div className="font-mono text-[12px] text-light-on-surface-variant">{o.phone}</div>
                        </td>
                        <td className="p-3.5 max-w-xs text-light-on-surface-variant truncate">
                          {o.address} (Zone: ৳{o.deliveryZone})
                        </td>
                        <td className="p-3.5">
                          <div className="font-mono font-bold text-light-primary">{formatBDT(o.total)}</div>
                          <div className="font-body text-[11px] uppercase text-light-on-surface-variant">
                            {o.paymentMethod}
                          </div>
                        </td>
                        <td className="p-3.5">
                          <select
                            value={o.status}
                            onChange={(e) => onUpdateOrderStatus(o.orderId, e.target.value as OrderStatus)}
                            className="rounded-[6px] border border-light-outline-variant bg-light-surface px-2.5 py-1 font-body text-[12px] text-light-on-surface focus:outline-none focus:border-light-primary cursor-pointer"
                          >
                            <option value="pending">Pending</option>
                            <option value="processing">Processing</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-10 text-center text-light-on-surface-variant">
                          {lang === 'bn' ? 'কোনো অর্ডার পাওয়া যায়নি।' : 'No orders found.'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Customer Leads */}
        {activeTab === 'customers' && (
          <div className="flex flex-col gap-5">
            <div className="rounded-[10px] border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
              <div className="px-6 py-4 border-b border-light-outline-variant">
                <h3 className="font-headline font-semibold text-[16px] text-light-on-surface">
                  {lang === 'bn' ? 'অর্ডারকৃত গ্রাহক তালিকা' : 'Registered Customers & Leads'}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-low font-body text-[12px] text-light-on-surface-variant">
                      <th className="p-3.5 pl-6">{lang === 'bn' ? 'গ্রাহকের নাম' : 'Customer Name'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'মোবাইল নম্বর' : 'Phone Number'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'ঠিকানা' : 'Delivery Address'}</th>
                      <th className="p-3.5">{lang === 'bn' ? 'মোট অর্ডার' : 'Total Orders'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant/60 font-body text-[13px]">
                    {Array.from(new Set(orders.map((o) => o.phone))).map((phone) => {
                      const sample = orders.find((o) => o.phone === phone);
                      const customerOrders = orders.filter((o) => o.phone === phone);
                      if (!sample) return null;
                      return (
                        <tr key={phone} className="hover:bg-light-surface transition-colors">
                          <td className="p-3.5 pl-6 font-semibold text-light-on-surface">
                            {sample.customerName}
                          </td>
                          <td className="p-3.5 font-mono text-light-on-surface-variant">{sample.phone}</td>
                          <td className="p-3.5 text-light-on-surface-variant">{sample.address}</td>
                          <td className="p-3.5 font-mono font-bold text-light-primary">
                            {customerOrders.length} {lang === 'bn' ? 'টি' : 'orders'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Full Product Edit Modal */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-inverse-surface/60">
          <div className="w-full max-w-xl rounded-[12px] border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-headline font-semibold text-[18px] text-light-on-surface">
                {lang === 'bn' ? 'প্রোডাক্ট তথ্য সম্পাদনা করুন' : 'Edit Product Details'}
              </h3>
              <button onClick={() => setEditingProduct(null)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProductEdit} className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1">
                <label className="font-body text-[12px] font-semibold text-light-on-surface">
                  {lang === 'bn' ? 'পণ্যের নাম (বাংলা)' : 'Product Name (BN)'}
                </label>
                <input
                  type="text"
                  required
                  value={editNameBn}
                  onChange={(e) => setEditNameBn(e.target.value)}
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[14px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-body text-[12px] font-semibold text-light-on-surface">
                  {lang === 'bn' ? 'পণ্যের নাম (ইংরেজি)' : 'Product Name (EN)'}
                </label>
                <input
                  type="text"
                  required
                  value={editNameEn}
                  onChange={(e) => setEditNameEn(e.target.value)}
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[14px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="font-body text-[12px] font-semibold text-light-on-surface">
                    {lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                  </label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as any)}
                    className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px]"
                  >
                    <option value="laptops">Laptops</option>
                    <option value="smartphones">Smartphones</option>
                    <option value="audio">Audio</option>
                    <option value="wearables">Wearables</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-body text-[12px] font-semibold text-light-on-surface">
                    {lang === 'bn' ? 'ব্র্যান্ড' : 'Brand'}
                  </label>
                  <input
                    type="text"
                    value={editBrand}
                    onChange={(e) => setEditBrand(e.target.value)}
                    className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="font-body text-[12px] font-semibold text-light-on-surface">
                    {lang === 'bn' ? 'বর্তমান মূল্য (৳)' : 'Price (BDT)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-[13px]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-body text-[12px] font-semibold text-light-on-surface">
                    {lang === 'bn' ? 'আগের মূল্য (৳)' : 'Old Price (BDT)'}
                  </label>
                  <input
                    type="number"
                    value={editOldPrice}
                    onChange={(e) => setEditOldPrice(e.target.value)}
                    className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-[13px]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-body text-[12px] font-semibold text-light-on-surface">
                  {lang === 'bn' ? 'সংক্ষিপ্ত স্পেসিফিকেশন' : 'Short Spec'}
                </label>
                <input
                  type="text"
                  value={editShortSpec}
                  onChange={(e) => setEditShortSpec(e.target.value)}
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-body text-[12px] font-semibold text-light-on-surface">
                  {lang === 'bn' ? 'বিবরণ' : 'Description'}
                </label>
                <textarea
                  rows={2}
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px]"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="flex-1 py-2.5 rounded-[6px] border border-light-outline-variant font-body text-[13px] font-semibold cursor-pointer"
                >
                  {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-[6px] bg-light-primary text-light-on-primary font-body text-[13px] font-semibold cursor-pointer"
                >
                  {lang === 'bn' ? 'পরিবর্তন সংরক্ষণ করুন' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-inverse-surface/60">
          <div className="w-full max-w-lg rounded-[12px] border border-light-outline-variant bg-light-surface-container-lowest p-6 shadow-2xl flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-headline font-semibold text-[18px] text-light-on-surface">
                {lang === 'bn' ? 'নতুন পণ্য যোগ করুন' : 'Add New Product'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1">
                <label className="font-body text-[12px] font-semibold text-light-on-surface">
                  {lang === 'bn' ? 'পণ্যের নাম (বাংলা ও ইংরেজি)' : 'Product Names'}
                </label>
                <input
                  type="text"
                  required
                  value={newProductNameBn}
                  onChange={(e) => setNewProductNameBn(e.target.value)}
                  placeholder="বাংলা নাম (যেমন: আইপ্যাড প্রো)"
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[14px]"
                />
                <input
                  type="text"
                  value={newProductNameEn}
                  onChange={(e) => setNewProductNameEn(e.target.value)}
                  placeholder="English Name (e.g. iPad Pro M4)"
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px] mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="font-body text-[12px] font-semibold text-light-on-surface">
                    {lang === 'bn' ? 'ক্যাটাগরি' : 'Category'}
                  </label>
                  <select
                    value={newProductCategory}
                    onChange={(e) => setNewProductCategory(e.target.value as any)}
                    className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px]"
                  >
                    <option value="laptops">Laptops</option>
                    <option value="smartphones">Smartphones</option>
                    <option value="audio">Audio</option>
                    <option data-category="wearables" value="wearables">Wearables</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-body text-[12px] font-semibold text-light-on-surface">
                    {lang === 'bn' ? 'ব্র্যান্ড' : 'Brand'}
                  </label>
                  <input
                    type="text"
                    value={newProductBrand}
                    onChange={(e) => setNewProductBrand(e.target.value)}
                    className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="font-body text-[12px] font-semibold text-light-on-surface">
                    {lang === 'bn' ? 'মূল্য (৳)' : 'Price (BDT)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={newProductPrice}
                    onChange={(e) => setNewProductPrice(e.target.value)}
                    className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-[13px]"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="font-body text-[12px] font-semibold text-light-on-surface">
                    {lang === 'bn' ? 'আগের মূল্য (৳)' : 'Old Price (BDT)'}
                  </label>
                  <input
                    type="number"
                    value={newProductOldPrice}
                    onChange={(e) => setNewProductOldPrice(e.target.value)}
                    className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-[13px]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-body text-[12px] font-semibold text-light-on-surface">
                  {lang === 'bn' ? 'সংক্ষিপ্ত স্পেসিফিকেশন' : 'Short Spec'}
                </label>
                <input
                  type="text"
                  value={newProductSpec}
                  onChange={(e) => setNewProductSpec(e.target.value)}
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-body text-[12px] font-semibold text-light-on-surface">
                  {lang === 'bn' ? 'বিবরণ' : 'Description'}
                </label>
                <textarea
                  rows={2}
                  value={newProductDesc}
                  onChange={(e) => setNewProductDesc(e.target.value)}
                  className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 text-[13px]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full py-3 rounded-[6px] bg-light-primary text-light-on-primary font-body text-[14px] font-semibold cursor-pointer"
              >
                {lang === 'bn' ? 'পণ্য প্রকাশ করুন' : 'Publish Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
