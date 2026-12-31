import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  DeliveryZoneCost,
  Language,
  OrderRecord,
  PaymentMethod,
  Product,
} from '../types';
import { formatBDT, UITextBundle } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  open: boolean;
  lang: Language;
  text: UITextBundle;
  products: Product[];
  cart: CartItem[];
  recentOrders: OrderRecord[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onSubmitOrder: (order: {
    customerName: string;
    phone: string;
    address: string;
    deliveryZone: DeliveryZoneCost;
    paymentMethod: PaymentMethod;
  }) => OrderRecord;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  lang,
  text,
  products,
  cart,
  recentOrders,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onSubmitOrder,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCost>(60);
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const total = subtotal + deliveryZone;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || cart.length === 0) {
      return;
    }
    const order = onSubmitOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      deliveryZone,
      paymentMethod,
    });
    setConfirmedOrder(order);
    setCustomerName('');
    setPhone('');
    setAddress('');
  };

  const handleContinueShopping = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-light-inverse-surface/60 animate-backdrop-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setConfirmedOrder(null);
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={text.drawerTitle}
        className="w-full max-w-md bg-light-surface-container-lowest h-full flex flex-col border-l border-light-outline-variant shadow-2xl animate-drawer-enter"
      >
        {/* Drawer Header */}
        <div className="px-4 sm:px-6 py-4 border-b border-light-outline-variant flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-light-primary" strokeWidth={2} />
            <h2 className="font-headline font-semibold text-[18px] text-light-on-surface">
              {text.drawerTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Close cart"
            className="w-9 h-9 rounded-[6px] border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={2} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col gap-6">
          {/* Confirmed Receipt State */}
          {confirmedOrder ? (
            <div className="rounded-[8px] border border-light-primary bg-light-surface-variant p-6 text-center flex flex-col items-center gap-3">
              <CheckCircle2 className="w-11 h-11 text-light-primary" strokeWidth={1.8} />
              <h3 className="font-headline font-bold text-[20px] text-light-on-surface">
                {text.successTitle}
              </h3>
              <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant">
                {lang === 'bn'
                  ? `ধন্যবাদ ${confirmedOrder.customerName}! আপনার অর্ডার নম্বর ${confirmedOrder.orderId} (${formatBDT(confirmedOrder.total)}) নিশ্চিত করা হয়েছে। শীঘ্রই আমাদের টিম যোগাযোগ করবে।`
                  : `Thank you, ${confirmedOrder.customerName}! Your order ${confirmedOrder.orderId} (${formatBDT(confirmedOrder.total)}) is confirmed. Our team will contact you shortly.`}
              </p>
              <button
                type="button"
                onClick={handleContinueShopping}
                className="mt-2 px-6 py-2.5 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-[14px] font-semibold transition-colors cursor-pointer"
              >
                {text.continueShopping}
              </button>
            </div>
          ) : (
            <>
              {/* Cart Item List */}
              {cart.length === 0 ? (
                <div className="py-10 text-center flex flex-col items-center gap-3">
                  <ShoppingCart
                    className="w-10 h-10 text-light-on-surface-variant opacity-60"
                    strokeWidth={1.6}
                  />
                  <p className="font-body text-[14px] text-light-on-surface-variant">
                    {text.cartEmpty}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 rounded-[6px] bg-light-primary text-light-on-primary font-body text-[13px] font-semibold cursor-pointer"
                  >
                    {text.browseBtn}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {cart.map((item) => {
                    const product = products.find((p) => p.id === item.productId);
                    if (!product) return null;
                    const color = product.colors.find((c) => c.id === item.colorId);
                    const config = product.configs.find((c) => c.id === item.configId);

                    return (
                      <div
                        key={item.key}
                        className="flex items-center gap-3 p-3 rounded-[6px] border border-light-outline-variant bg-light-surface"
                      >
                        <div className="w-16 h-16 rounded-[4px] bg-light-surface-container-lowest p-1.5 border border-light-outline-variant shrink-0 flex items-center justify-center">
                          <ProductImage
                            src={product.img}
                            fallbackSrc={product.fallbackImg}
                            alt={product[lang].name}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                          <span className="font-body text-[13px] font-semibold text-light-on-surface leading-tight line-clamp-1">
                            {product[lang].name}
                          </span>
                          <span className="font-body text-[11px] text-light-on-surface-variant truncate">
                            {color ? color[lang] : ''} · {config ? config.label : ''}
                          </span>
                          <span className="font-mono text-[13px] font-bold text-light-primary tabular-nums mt-0.5">
                            {formatBDT(item.unitPrice)}
                          </span>
                        </div>

                        <div className="flex flex-col items-end gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label="Remove item"
                            className="text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={2} />
                          </button>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-7 h-7 rounded-[4px] border border-light-outline-variant bg-light-surface-container-lowest inline-flex items-center justify-center text-light-on-surface hover:border-light-primary cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" strokeWidth={2.2} />
                            </button>
                            <span className="w-6 text-center font-mono text-[12px] font-bold tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="Increase quantity"
                              className="w-7 h-7 rounded-[4px] border border-light-outline-variant bg-light-surface-container-lowest inline-flex items-center justify-center text-light-on-surface hover:border-light-primary cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Online Order / Checkout Form */}
              {cart.length > 0 && (
                <form
                  onSubmit={handleSubmit}
                  className="border-t border-light-outline-variant pt-5 flex flex-col gap-3.5"
                >
                  <h3 className="font-headline font-semibold text-[17px] text-light-on-surface">
                    {text.checkoutHeading}
                  </h3>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="cust-name"
                      className="font-body text-[12px] font-semibold text-light-on-surface"
                    >
                      {text.lblName}
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={text.phName}
                      className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="cust-phone"
                      className="font-body text-[12px] font-semibold text-light-on-surface"
                    >
                      {text.lblPhone}
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-mono text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="delivery-zone"
                      className="font-body text-[12px] font-semibold text-light-on-surface"
                    >
                      {text.lblZone}
                    </label>
                    <select
                      id="delivery-zone"
                      value={deliveryZone}
                      onChange={(e) =>
                        setDeliveryZone(Number(e.target.value) === 120 ? 120 : 60)
                      }
                      className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary"
                    >
                      <option value={60}>{text.zoneDhaka}</option>
                      <option value={120}>{text.zoneOutside}</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="cust-address"
                      className="font-body text-[12px] font-semibold text-light-on-surface"
                    >
                      {text.lblAddress}
                    </label>
                    <textarea
                      id="cust-address"
                      rows={2}
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={text.phAddress}
                      className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 font-body text-[14px] text-light-on-surface focus:outline-none focus:border-light-primary"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="font-body text-[12px] font-semibold text-light-on-surface">
                      {text.lblPayment}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <label
                        className={`flex items-center gap-2 p-2.5 rounded-[6px] border cursor-pointer transition-colors ${
                          paymentMethod === 'cod'
                            ? 'border-light-primary bg-light-surface-variant'
                            : 'border-light-outline-variant bg-light-surface'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value="cod"
                          checked={paymentMethod === 'cod'}
                          onChange={() => setPaymentMethod('cod')}
                          className="accent-light-primary"
                        />
                        <span className="font-body text-[12px] font-semibold text-light-on-surface">
                          {text.payCod}
                        </span>
                      </label>

                      <label
                        className={`flex items-center gap-2 p-2.5 rounded-[6px] border cursor-pointer transition-colors ${
                          paymentMethod === 'bkash'
                            ? 'border-light-primary bg-light-surface-variant'
                            : 'border-light-outline-variant bg-light-surface'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value="bkash"
                          checked={paymentMethod === 'bkash'}
                          onChange={() => setPaymentMethod('bkash')}
                          className="accent-light-primary"
                        />
                        <span className="font-body text-[12px] font-semibold text-light-on-surface">
                          {text.payBkash}
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Order Summary Box */}
                  <div className="rounded-[6px] border border-light-outline-variant bg-light-surface p-3.5 flex flex-col gap-1.5 mt-1">
                    <div className="flex items-center justify-between font-body text-[13px] text-light-on-surface-variant">
                      <span>{text.subtotal}</span>
                      <span className="font-mono tabular-nums">{formatBDT(subtotal)}</span>
                    </div>
                    <div className="flex items-center justify-between font-body text-[13px] text-light-on-surface-variant">
                      <span>{text.delivery}</span>
                      <span className="font-mono tabular-nums">{formatBDT(deliveryZone)}</span>
                    </div>
                    <div className="border-t border-light-outline-variant pt-2 mt-1 flex items-center justify-between font-headline font-bold text-[17px] text-light-on-surface">
                      <span>{text.total}</span>
                      <span className="font-mono text-light-primary tabular-nums">
                        {formatBDT(total)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-[6px] bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-[14px] font-semibold transition-colors cursor-pointer"
                  >
                    {text.confirmOrder}
                  </button>
                </form>
              )}

              {/* Saved Recent Orders */}
              {recentOrders.length > 0 && (
                <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-2">
                  <span className="font-body text-[12px] font-semibold text-light-on-surface-variant">
                    {text.recentOrdersTitle}
                  </span>
                  <div className="flex flex-col gap-2">
                    {recentOrders.slice(0, 3).map((ord) => (
                      <div
                        key={ord.orderId}
                        className="rounded-[6px] border border-light-outline-variant bg-light-surface px-3 py-2 flex items-center justify-between gap-2 text-[12px]"
                      >
                        <div className="flex flex-col min-w-0">
                          <span className="font-mono font-bold text-light-on-surface">
                            {ord.orderId}
                          </span>
                          <span className="font-body text-light-on-surface-variant truncate">
                            {ord.customerName} · {ord.itemCount} {lang === 'bn' ? 'টি পণ্য' : 'items'}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-light-primary tabular-nums shrink-0">
                          {formatBDT(ord.total)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
