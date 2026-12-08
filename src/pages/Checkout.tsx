import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft,
  Banknote,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  Printer,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { ARTISAN_PRODUCTS, formatPkr } from '../data/products';
import { HydratedCartItem, useCart } from '../contexts/CartContext';

type CheckoutStep = 'cart' | 'shipping' | 'payment' | 'confirmed';
type PaymentMethod = 'cod' | 'qr' | 'card';

interface ShippingDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  notes: string;
}

interface CardDetails {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

interface CompletedOrder {
  orderRef: string;
  createdAt: string;
  items: HydratedCartItem[];
  subtotalPkr: number;
  deliveryFeePkr: number;
  totalPkr: number;
  artisanSharePkr: number;
  educationSharePkr: number;
  shipping: ShippingDetails;
  paymentMethod: PaymentMethod;
  paymentStatusLabel: string;
  transactionRef?: string;
}

const STEP_LABELS: ReadonlyArray<{ id: CheckoutStep; number: string; label: string }> = [
  { id: 'cart', number: '01', label: 'Cart' },
  { id: 'shipping', number: '02', label: 'Shipping' },
  { id: 'payment', number: '03', label: 'Payment' },
  { id: 'confirmed', number: '04', label: 'Confirmed' },
];

const STEP_ORDER: Record<CheckoutStep, number> = {
  cart: 0,
  shipping: 1,
  payment: 2,
  confirmed: 3,
};

function formatCardNumberInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiryInput(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function detectCardBrand(cardNumber: string): string {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.startsWith('4')) return 'Visa';
  if (/^5[1-5]/.test(digits) || /^2[2-7]/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'Amex';
  return 'Debit / Credit Card';
}

export default function Checkout() {
  const {
    items,
    totalItemsCount,
    subtotalPkr,
    deliveryFeePkr,
    totalPkr,
    artisanSharePkr,
    educationSharePkr,
    freeDeliveryThresholdPkr,
    addToCart,
    updateQuantity,
    updateVariant,
    removeFromCart,
    clearCart,
  } = useCart();

  const [step, setStep] = useState<CheckoutStep>('cart');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [shipping, setShipping] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });
  const [shippingErrors, setShippingErrors] = useState<Partial<Record<keyof ShippingDetails, string>>>({});
  const [qrTransactionRef, setQrTransactionRef] = useState('');
  const [cardDetails, setCardDetails] = useState<CardDetails>({
    cardholderName: '',
    cardNumber: '',
    expiry: '',
    cvc: '',
  });
  const [cardErrors, setCardErrors] = useState<Partial<Record<keyof CardDetails, string>>>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  const remainingForFreeDelivery = Math.max(0, freeDeliveryThresholdPkr - subtotalPkr);

  const additionalCatalogItems = useMemo(
    () =>
      ARTISAN_PRODUCTS.filter(
        (product) => !items.some((cartItem) => cartItem.productId === product.id)
      ),
    [items]
  );

  const pendingQrRef = useMemo(
    () => `ESPA-QR-${String(totalPkr)}-${Math.max(1, totalItemsCount)}`,
    [totalPkr, totalItemsCount]
  );

  const qrPayload = useMemo(
    () => `ESPA_FOUNDATION|REF:${pendingQrRef}|AMOUNT_PKR:${totalPkr}|CAUSE:EDUCATION`,
    [pendingQrRef, totalPkr]
  );

  const validateShipping = (): boolean => {
    const errors: Partial<Record<keyof ShippingDetails, string>> = {};
    if (!shipping.fullName.trim()) errors.fullName = 'Full name is required.';
    if (!shipping.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!shipping.phone.trim() || shipping.phone.replace(/\D/g, '').length < 7) {
      errors.phone = 'Please enter a valid contact phone number.';
    }
    if (!shipping.address.trim()) errors.address = 'Street delivery address is required.';
    if (!shipping.city.trim()) errors.city = 'City is required.';

    setShippingErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateCard = (): boolean => {
    const errors: Partial<Record<keyof CardDetails, string>> = {};
    if (!cardDetails.cardholderName.trim()) {
      errors.cardholderName = 'Cardholder name is required.';
    }
    const digits = cardDetails.cardNumber.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 16) {
      errors.cardNumber = 'Enter a valid 13–16 digit card number (test or demo number).';
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry.trim())) {
      errors.expiry = 'Use MM/YY format.';
    }
    const cvcDigits = cardDetails.cvc.replace(/\D/g, '');
    if (cvcDigits.length < 3 || cvcDigits.length > 4) {
      errors.cvc = 'Enter a 3 or 4 digit CVC.';
    }
    setCardErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateShipping()) {
      toast.error('Please fill in all required delivery fields.');
      return;
    }
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (paymentMethod === 'card' && !validateCard()) {
      toast.error('Please check your card details.');
      return;
    }

    setIsProcessing(true);

    // Placeholder payment simulation delay for online methods (QR / Card)
    if (paymentMethod !== 'cod') {
      await new Promise((resolve) => setTimeout(resolve, 900));
    }

    const snapshotItems = [...items];
    const snapshotSubtotal = subtotalPkr;
    const snapshotDelivery = deliveryFeePkr;
    const snapshotTotal = totalPkr;
    const snapshotArtisan = artisanSharePkr;
    const snapshotEducation = educationSharePkr;

    let orderRef = `ESPA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    let createdAt = new Date().toISOString();

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: snapshotItems.map((i) => ({
            productId: i.productId,
            title: i.product.title,
            variant: i.variant,
            quantity: i.quantity,
            unitPricePkr: i.product.pricePkr,
            lineTotalPkr: i.lineTotalPkr,
          })),
          subtotalPkr: snapshotSubtotal,
          deliveryFeePkr: snapshotDelivery,
          totalPkr: snapshotTotal,
          artisanSharePkr: snapshotArtisan,
          educationSharePkr: snapshotEducation,
          shipping,
          paymentMethod,
          transactionRef:
            paymentMethod === 'qr'
              ? qrTransactionRef.trim() || pendingQrRef
              : paymentMethod === 'card'
              ? `CARD-PLACEHOLDER-${cardDetails.cardNumber.replace(/\D/g, '').slice(-4) || '0000'}`
              : 'COD-DUE-ON-DELIVERY',
        }),
      });
      if (response.ok) {
        const data = await response.json();
        if (data?.orderRef) orderRef = data.orderRef;
        if (data?.createdAt) createdAt = data.createdAt;
      }
    } catch {
      // Fall back gracefully to client-side order confirmation if offline
    }

    const paymentStatusLabel =
      paymentMethod === 'cod'
        ? 'Cash on Delivery: Pay Upon Arrival'
        : paymentMethod === 'qr'
        ? 'QR Payment Submitted (Placeholder Verification)'
        : `Card Authorized: ${detectCardBrand(cardDetails.cardNumber)} ending ${cardDetails.cardNumber.replace(/\D/g, '').slice(-4) || '0000'} (Placeholder)`;

    const transactionRef =
      paymentMethod === 'qr'
        ? qrTransactionRef.trim() || pendingQrRef
        : paymentMethod === 'card'
        ? `CARD-TEST-${orderRef.slice(-4)}`
        : undefined;

    setCompletedOrder({
      orderRef,
      createdAt,
      items: snapshotItems,
      subtotalPkr: snapshotSubtotal,
      deliveryFeePkr: snapshotDelivery,
      totalPkr: snapshotTotal,
      artisanSharePkr: snapshotArtisan,
      educationSharePkr: snapshotEducation,
      shipping: { ...shipping },
      paymentMethod,
      paymentStatusLabel,
      transactionRef,
    });

    clearCart();
    setIsProcessing(false);
    setStep('confirmed');
    toast.success('Order confirmed! Thank you for supporting artisans and education.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white min-h-[75vh] text-[#004B36]">
      <Helmet>
        <title>Checkout | ESPA Foundation</title>
        <meta
          name="description"
          content="Complete your purchase of handcrafted traditional artisan goods supporting rural education via Cash on Delivery, QR Code, or Card."
        />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 py-10 md:py-16">
        {/* Top Navigation Back & Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#004B36]/15 mb-10">
          <div>
            <Link
              to="/campaigns/heritage-to-opportunities"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#004B36]/75 hover:text-[#004B36] transition-colors mb-3"
            >
              <ArrowLeft size={16} />
              <span>Back to Products</span>
            </Link>
            <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-[#004B36]">
              {step === 'confirmed' ? 'Order Confirmed' : 'Checkout'}
            </h1>
          </div>

          {/* Step Indicator */}
          <nav aria-label="Checkout progress" className="flex items-center gap-2 sm:gap-4 overflow-x-auto pb-1">
            {STEP_LABELS.map((item, idx) => {
              const currentIdx = STEP_ORDER[step];
              const itemIdx = STEP_ORDER[item.id];
              const isActive = step === item.id;
              const isCompleted = itemIdx < currentIdx && step !== 'confirmed';
              const canJumpBack = isCompleted && itemIdx < 3;

              return (
                <React.Fragment key={item.id}>
                  <button
                    type="button"
                    disabled={!canJumpBack}
                    onClick={() => canJumpBack && setStep(item.id)}
                    className={`flex items-center gap-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'text-[#004B36] font-bold'
                        : isCompleted
                        ? 'text-[#004B36]/80 hover:text-[#004B36] cursor-pointer'
                        : 'text-[#004B36]/35 cursor-default'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold tabular-nums border ${
                        isActive
                          ? 'bg-[#004B36] text-white border-[#004B36]'
                          : isCompleted
                          ? 'bg-[#004B36]/12 text-[#004B36] border-[#004B36]/30'
                          : 'bg-transparent text-[#004B36]/40 border-[#004B36]/20'
                      }`}
                    >
                      {item.number}
                    </span>
                    <span>{item.label}</span>
                  </button>
                  {idx < STEP_LABELS.length - 1 && (
                    <span className="text-[#004B36]/20 text-xs select-none" aria-hidden="true">
                      /
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>

        {/* Confirmed Order View */}
        {step === 'confirmed' && completedOrder ? (
          <div className="max-w-3xl mx-auto">
            <div className="rounded-3xl border border-[#004B36]/15 bg-[#EBF5F1]/45 p-6 sm:p-10 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#004B36]/15 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#004B36] text-white flex items-center justify-center shrink-0">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#004B36]/65">
                      Order Reference
                    </div>
                    <div className="font-display text-2xl font-bold text-[#004B36] tabular-nums">
                      {completedOrder.orderRef}
                    </div>
                    <p className="text-sm text-[#004B36]/75 mt-1">
                      Confirmation sent to <span className="font-semibold text-[#004B36]">{completedOrder.shipping.email}</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#004B36]/25 text-xs font-semibold text-[#004B36] hover:bg-[#004B36]/5 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <Printer size={15} />
                  <span>Print Receipt</span>
                </button>
              </div>

              {/* Delivery & Payment Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-[#004B36]/15 mb-6 text-sm">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#004B36]/60 mb-2">
                    Delivery Address
                  </h2>
                  <p className="font-semibold text-[#004B36]">{completedOrder.shipping.fullName}</p>
                  <p className="text-[#004B36]/80">{completedOrder.shipping.address}</p>
                  <p className="text-[#004B36]/80">
                    {completedOrder.shipping.city}
                    {completedOrder.shipping.postalCode ? `, ${completedOrder.shipping.postalCode}` : ''}
                  </p>
                  <p className="text-[#004B36]/75 mt-1 tabular-nums">{completedOrder.shipping.phone}</p>
                </div>

                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#004B36]/60 mb-2">
                    Payment Details
                  </h2>
                  <p className="font-semibold text-[#004B36]">{completedOrder.paymentStatusLabel}</p>
                  {completedOrder.transactionRef && (
                    <p className="text-[#004B36]/75 mt-1 tabular-nums">
                      Reference: {completedOrder.transactionRef}
                    </p>
                  )}
                  <p className="text-xs text-[#004B36]/65 mt-2 leading-relaxed">
                    Our coordination team will confirm dispatch and courier tracking via phone and email.
                  </p>
                </div>
              </div>

              {/* Itemized Receipt */}
              <div className="space-y-4 pb-6 border-b border-[#004B36]/15 mb-6">
                {completedOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.variant}`}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        referrerPolicy="no-referrer"
                        className="w-14 h-14 rounded-xl object-cover shrink-0 bg-stone-100"
                      />
                      <div className="min-w-0">
                        <div className="font-display font-bold text-[#004B36] truncate">
                          {item.product.title}
                        </div>
                        <div className="text-xs text-[#004B36]/70">
                          {item.variant} · Qty {item.quantity}
                        </div>
                      </div>
                    </div>
                    <div className="font-semibold text-sm tabular-nums whitespace-nowrap shrink-0">
                      {formatPkr(item.lineTotalPkr)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals + Impact */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#004B36]/75">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPkr(completedOrder.subtotalPkr)}</span>
                </div>
                <div className="flex justify-between text-[#004B36]/75">
                  <span>Delivery</span>
                  <span className="tabular-nums">
                    {completedOrder.deliveryFeePkr === 0
                      ? 'Free'
                      : formatPkr(completedOrder.deliveryFeePkr)}
                  </span>
                </div>
                <div className="flex justify-between font-display text-lg font-bold text-[#004B36] pt-2 border-t border-[#004B36]/12">
                  <span>{completedOrder.paymentMethod === 'cod' ? 'Total Payable on Delivery' : 'Total'}</span>
                  <span className="tabular-nums">{formatPkr(completedOrder.totalPkr)}</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#004B36]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#004B36]/80 tabular-nums">
                <span>
                  Direct to Artisans (60%): <strong className="text-[#004B36]">{formatPkr(completedOrder.artisanSharePkr)}</strong>
                </span>
                <span>
                  Dedicated to ESPA Education Cause (30%): <strong className="text-[#004B36]">{formatPkr(completedOrder.educationSharePkr)}</strong>
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/campaigns/heritage-to-opportunities"
                className="px-7 py-3.5 rounded-full bg-[#004B36] text-white text-sm font-semibold hover:bg-[#00281c] transition-colors whitespace-nowrap shrink-0"
              >
                Continue Shopping
              </Link>
              <Link
                to="/"
                className="px-7 py-3.5 rounded-full border border-[#004B36]/25 text-[#004B36] text-sm font-semibold hover:bg-[#004B36]/5 transition-colors whitespace-nowrap shrink-0"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* Empty Cart View */
          <div className="py-10">
            <div className="max-w-xl mx-auto text-center mb-12">
              <div className="w-14 h-14 rounded-2xl bg-[#004B36]/8 text-[#004B36] flex items-center justify-center mx-auto mb-4">
                <ShoppingBag size={26} />
              </div>
              <h2 className="font-display text-2xl font-bold text-[#004B36] mb-2">
                Your Cart is Empty
              </h2>
              <p className="text-sm text-[#004B36]/75 leading-relaxed mb-6">
                Select any handcrafted traditional piece below to start your checkout via Cash on Delivery, Online QR Code, or Card.
              </p>
              <Link
                to="/campaigns/heritage-to-opportunities"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#004B36] text-white text-sm font-semibold hover:bg-[#00281c] transition-colors"
              >
                Browse All Products
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ARTISAN_PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="rounded-2xl border border-[#004B36]/15 p-4 flex items-center gap-4 bg-white"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-xl object-cover shrink-0 bg-stone-100"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display font-bold text-[#004B36] truncate">
                      {product.title}
                    </h3>
                    <div className="text-sm font-semibold text-[#004B36]/80 tabular-nums mb-2">
                      {formatPkr(product.pricePkr)}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product.id);
                        toast.success(`Added ${product.title} to cart`);
                      }}
                      className="px-4 py-1.5 rounded-full bg-[#004B36] text-white text-xs font-semibold hover:bg-[#00281c] transition-colors cursor-pointer"
                    >
                      Buy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Main 2-Column Checkout Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Active Step */}
            <div className="lg:col-span-7 xl:col-span-8">
              {/* STEP 1: CART */}
              {step === 'cart' && (
                <div className="space-y-8">
                  <div className="rounded-3xl border border-[#004B36]/15 bg-white overflow-hidden">
                    <div className="px-6 py-4 border-b border-[#004B36]/10 flex items-center justify-between">
                      <h2 className="font-display text-lg font-bold text-[#004B36]">
                        Your Cart ({totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'})
                      </h2>
                      <span className="text-xs text-[#004B36]/70 tabular-nums">
                        {remainingForFreeDelivery === 0
                          ? 'Free delivery unlocked'
                          : `Add ${formatPkr(remainingForFreeDelivery)} for free delivery`}
                      </span>
                    </div>

                    <div className="divide-y divide-[#004B36]/10">
                      {items.map((item) => (
                        <div
                          key={`${item.productId}-${item.variant}`}
                          className="p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                        >
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            referrerPolicy="no-referrer"
                            className="w-24 h-24 rounded-2xl object-cover shrink-0 bg-stone-100"
                          />

                          <div className="flex-1 min-w-0 w-full">
                            <div className="flex items-start justify-between gap-4 mb-1">
                              <h3 className="font-display text-lg font-bold text-[#004B36]">
                                {item.product.title}
                              </h3>
                              <span className="font-display font-bold text-[#004B36] tabular-nums whitespace-nowrap shrink-0">
                                {formatPkr(item.lineTotalPkr)}
                              </span>
                            </div>
                            <p className="text-xs text-[#004B36]/70 mb-3">
                              {formatPkr(item.product.pricePkr)} each
                            </p>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                              {/* Option selector */}
                              <div className="flex items-center gap-2">
                                <label
                                  htmlFor={`variant-${item.productId}-${item.variant}`}
                                  className="text-xs font-medium text-[#004B36]/65"
                                >
                                  Option:
                                </label>
                                <select
                                  id={`variant-${item.productId}-${item.variant}`}
                                  value={item.variant}
                                  onChange={(e) =>
                                    updateVariant(item.productId, item.variant, e.target.value)
                                  }
                                  className="text-xs font-medium text-[#004B36] border border-[#004B36]/20 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-[#004B36]"
                                >
                                  {item.product.variants.map((v) => (
                                    <option key={v} value={v}>
                                      {v}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {/* Quantity & Remove */}
                              <div className="flex items-center gap-3">
                                <div className="flex items-center border border-[#004B36]/20 rounded-lg p-0.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(item.productId, item.variant, item.quantity - 1)
                                    }
                                    aria-label={`Decrease quantity of ${item.product.title}`}
                                    className="w-8 h-8 rounded-md flex items-center justify-center text-[#004B36] hover:bg-[#004B36]/8 transition-colors cursor-pointer"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <span className="w-7 text-center text-sm font-semibold tabular-nums">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateQuantity(item.productId, item.variant, item.quantity + 1)
                                    }
                                    aria-label={`Increase quantity of ${item.product.title}`}
                                    className="w-8 h-8 rounded-md flex items-center justify-center text-[#004B36] hover:bg-[#004B36]/8 transition-colors cursor-pointer"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => removeFromCart(item.productId, item.variant)}
                                  aria-label={`Remove ${item.product.title} from cart`}
                                  className="p-2 rounded-lg text-[#004B36]/55 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="px-6 py-5 bg-[#EBF5F1]/45 border-t border-[#004B36]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <Link
                        to="/campaigns/heritage-to-opportunities"
                        className="text-sm font-semibold text-[#004B36] hover:underline"
                      >
                        Continue Browsing Products
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setStep('shipping');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#004B36] text-white text-sm font-semibold hover:bg-[#00281c] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Proceed to Shipping
                      </button>
                    </div>
                  </div>

                  {/* Quick Add More Products */}
                  {additionalCatalogItems.length > 0 && (
                    <div>
                      <h3 className="font-display text-base font-bold text-[#004B36] mb-4">
                        Add More Traditional Pieces
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {additionalCatalogItems.slice(0, 4).map((product) => (
                          <div
                            key={product.id}
                            className="rounded-2xl border border-[#004B36]/12 p-3.5 flex items-center gap-3.5 bg-white"
                          >
                            <img
                              src={product.image}
                              alt={product.title}
                              referrerPolicy="no-referrer"
                              className="w-16 h-16 rounded-xl object-cover shrink-0 bg-stone-100"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="font-display font-bold text-sm text-[#004B36] truncate">
                                {product.title}
                              </div>
                              <div className="text-xs text-[#004B36]/75 tabular-nums">
                                {formatPkr(product.pricePkr)}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                addToCart(product.id);
                                toast.success(`Added ${product.title}`);
                              }}
                              className="px-3.5 py-1.5 rounded-full border border-[#004B36]/25 text-xs font-semibold text-[#004B36] hover:bg-[#004B36] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                            >
                              Add
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2: SHIPPING DETAILS */}
              {step === 'shipping' && (
                <form
                  onSubmit={handleShippingSubmit}
                  className="rounded-3xl border border-[#004B36]/15 bg-white p-6 sm:p-8 space-y-6"
                  noValidate
                >
                  <div className="border-b border-[#004B36]/10 pb-4">
                    <h2 className="font-display text-xl font-bold text-[#004B36]">
                      Shipping & Contact Information
                    </h2>
                    <p className="text-sm text-[#004B36]/70 mt-1">
                      Enter the delivery details where your handcrafted order should arrive.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={shipping.fullName}
                        onChange={(e) => {
                          setShipping((s) => ({ ...s, fullName: e.target.value }));
                          if (shippingErrors.fullName) setShippingErrors((er) => ({ ...er, fullName: undefined }));
                        }}
                        placeholder="Ali Raza"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-[#004B36]/20 text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36]"
                      />
                      {shippingErrors.fullName && (
                        <p className="text-xs text-red-700 mt-1">{shippingErrors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={shipping.email}
                        onChange={(e) => {
                          setShipping((s) => ({ ...s, email: e.target.value }));
                          if (shippingErrors.email) setShippingErrors((er) => ({ ...er, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-[#004B36]/20 text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36]"
                      />
                      {shippingErrors.email && (
                        <p className="text-xs text-red-700 mt-1">{shippingErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={shipping.phone}
                        onChange={(e) => {
                          setShipping((s) => ({ ...s, phone: e.target.value }));
                          if (shippingErrors.phone) setShippingErrors((er) => ({ ...er, phone: undefined }));
                        }}
                        placeholder="+92 300 1234567"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-[#004B36]/20 text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36]"
                      />
                      {shippingErrors.phone && (
                        <p className="text-xs text-red-700 mt-1">{shippingErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={shipping.city}
                        onChange={(e) => {
                          setShipping((s) => ({ ...s, city: e.target.value }));
                          if (shippingErrors.city) setShippingErrors((er) => ({ ...er, city: undefined }));
                        }}
                        placeholder="Gilgit / Islamabad / Karachi"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-[#004B36]/20 text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36]"
                      />
                      {shippingErrors.city && (
                        <p className="text-xs text-red-700 mt-1">{shippingErrors.city}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                        Street Delivery Address *
                      </label>
                      <input
                        type="text"
                        required
                        value={shipping.address}
                        onChange={(e) => {
                          setShipping((s) => ({ ...s, address: e.target.value }));
                          if (shippingErrors.address) setShippingErrors((er) => ({ ...er, address: undefined }));
                        }}
                        placeholder="House #, Street, Sector / Neighborhood"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-[#004B36]/20 text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36]"
                      />
                      {shippingErrors.address && (
                        <p className="text-xs text-red-700 mt-1">{shippingErrors.address}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        value={shipping.postalCode}
                        onChange={(e) => setShipping((s) => ({ ...s, postalCode: e.target.value }))}
                        placeholder="44000"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-[#004B36]/20 text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                      Delivery or Sizing Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={shipping.notes}
                      onChange={(e) => setShipping((s) => ({ ...s, notes: e.target.value }))}
                      placeholder="Landmark or preferred delivery timing"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-[#004B36]/20 text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36] resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-[#004B36]/10 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep('cart')}
                      className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#004B36]/25 text-sm font-semibold text-[#004B36] hover:bg-[#004B36]/5 transition-colors cursor-pointer"
                    >
                      Back to Cart
                    </button>
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#004B36] text-white text-sm font-semibold hover:bg-[#00281c] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: PAYMENT METHOD */}
              {step === 'payment' && (
                <form
                  onSubmit={handleCompleteOrder}
                  className="rounded-3xl border border-[#004B36]/15 bg-white p-6 sm:p-8 space-y-6"
                  noValidate
                >
                  <div className="border-b border-[#004B36]/10 pb-4">
                    <h2 className="font-display text-xl font-bold text-[#004B36]">
                      Select Payment Method
                    </h2>
                    <p className="text-sm text-[#004B36]/70 mt-1">
                      Delivering to <span className="font-medium text-[#004B36]">{shipping.fullName}</span> in {shipping.city} ({shipping.phone})
                    </p>
                  </div>

                  {/* Method Selector Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                        paymentMethod === 'cod'
                          ? 'border-[#004B36] bg-[#004B36] text-white shadow-sm'
                          : 'border-[#004B36]/20 bg-white text-[#004B36] hover:border-[#004B36]/50'
                      }`}
                    >
                      <Banknote size={20} />
                      <div>
                        <div className="font-display font-bold text-sm">Cash on Delivery</div>
                        <div className={`text-xs mt-0.5 ${paymentMethod === 'cod' ? 'text-white/80' : 'text-[#004B36]/65'}`}>
                          Pay cash at your doorstep
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('qr')}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                        paymentMethod === 'qr'
                          ? 'border-[#004B36] bg-[#004B36] text-white shadow-sm'
                          : 'border-[#004B36]/20 bg-white text-[#004B36] hover:border-[#004B36]/50'
                      }`}
                    >
                      <QrCode size={20} />
                      <div>
                        <div className="font-display font-bold text-sm">Pay via QR Code</div>
                        <div className={`text-xs mt-0.5 ${paymentMethod === 'qr' ? 'text-white/80' : 'text-[#004B36]/65'}`}>
                          Raast / Wallet / Bank QR
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-2 ${
                        paymentMethod === 'card'
                          ? 'border-[#004B36] bg-[#004B36] text-white shadow-sm'
                          : 'border-[#004B36]/20 bg-white text-[#004B36] hover:border-[#004B36]/50'
                      }`}
                    >
                      <CreditCard size={20} />
                      <div>
                        <div className="font-display font-bold text-sm">Pay via Card</div>
                        <div className={`text-xs mt-0.5 ${paymentMethod === 'card' ? 'text-white/80' : 'text-[#004B36]/65'}`}>
                          Visa / Mastercard
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* COD Panel */}
                  {paymentMethod === 'cod' && (
                    <div className="rounded-2xl border border-[#004B36]/15 bg-[#EBF5F1]/50 p-5 sm:p-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-bold text-base text-[#004B36]">
                          Cash on Delivery (COD)
                        </h3>
                        <span className="font-display font-bold text-lg tabular-nums text-[#004B36]">
                          {formatPkr(totalPkr)}
                        </span>
                      </div>
                      <p className="text-sm text-[#004B36]/80 leading-relaxed">
                        Pay in cash directly to the courier when your handcrafted items arrive. Free delivery applies automatically on orders of {formatPkr(freeDeliveryThresholdPkr)} or above.
                      </p>
                      <div className="pt-2 border-t border-[#004B36]/10 text-xs text-[#004B36]/75 space-y-1">
                        <div>
                          <span className="font-semibold text-[#004B36]">Verification Phone:</span> {shipping.phone}
                        </div>
                        <div>
                          <span className="font-semibold text-[#004B36]">Delivery To:</span> {shipping.address}, {shipping.city}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* QR Code Panel (Placeholder Integration) */}
                  {paymentMethod === 'qr' && (
                    <div className="rounded-2xl border border-[#004B36]/15 bg-[#EBF5F1]/50 p-5 sm:p-6 space-y-5">
                      <div className="flex flex-col sm:flex-row gap-6 items-center">
                        <div className="bg-white p-4 rounded-2xl border border-[#004B36]/15 shrink-0">
                          <QRCodeSVG
                            value={qrPayload}
                            size={156}
                            fgColor="#004B36"
                            bgColor="#FFFFFF"
                            level="M"
                          />
                        </div>
                        <div className="space-y-2 text-center sm:text-left">
                          <h3 className="font-display font-bold text-base text-[#004B36]">
                            Scan & Pay Online via QR Code
                          </h3>
                          <p className="text-sm text-[#004B36]/80 leading-relaxed">
                            Scan using any Pakistani banking app, Raast, JazzCash, or Easypaisa to pay{' '}
                            <strong className="text-[#004B36] tabular-nums">{formatPkr(totalPkr)}</strong>.
                          </p>
                          <div className="text-xs text-[#004B36]/70 tabular-nums">
                            Merchant Reference: <span className="font-semibold text-[#004B36]">{pendingQrRef}</span>
                          </div>
                          <p className="text-xs text-[#004B36]/65 pt-1">
                            Placeholder QR gateway: clicking complete simulates instant QR payment verification until live merchant credentials are connected.
                          </p>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                          Payment Reference / TID (Optional)
                        </label>
                        <input
                          type="text"
                          value={qrTransactionRef}
                          onChange={(e) => setQrTransactionRef(e.target.value)}
                          placeholder="Enter bank or wallet TID if already paid"
                          className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#004B36]/20 bg-white text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Card Panel (Placeholder Integration) */}
                  {paymentMethod === 'card' && (
                    <div className="rounded-2xl border border-[#004B36]/15 bg-[#EBF5F1]/50 p-5 sm:p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-bold text-base text-[#004B36]">
                          Credit / Debit Card
                        </h3>
                        <span className="text-xs font-medium text-[#004B36]/70">
                          {detectCardBrand(cardDetails.cardNumber)}
                        </span>
                      </div>

                      <p className="text-xs text-[#004B36]/70 leading-relaxed">
                        Placeholder card gateway mode: validates card fields locally and records your order confirmation without charging a live card.
                      </p>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                          Cardholder Name *
                        </label>
                        <input
                          type="text"
                          value={cardDetails.cardholderName}
                          onChange={(e) => {
                            setCardDetails((c) => ({ ...c, cardholderName: e.target.value }));
                            if (cardErrors.cardholderName) setCardErrors((er) => ({ ...er, cardholderName: undefined }));
                          }}
                          placeholder="Name as shown on card"
                          className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#004B36]/20 bg-white text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36]"
                        />
                        {cardErrors.cardholderName && (
                          <p className="text-xs text-red-700 mt-1">{cardErrors.cardholderName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                          Card Number *
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={cardDetails.cardNumber}
                          onChange={(e) => {
                            setCardDetails((c) => ({ ...c, cardNumber: formatCardNumberInput(e.target.value) }));
                            if (cardErrors.cardNumber) setCardErrors((er) => ({ ...er, cardNumber: undefined }));
                          }}
                          placeholder="4242 4242 4242 4242"
                          className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#004B36]/20 bg-white text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36] tabular-nums"
                        />
                        {cardErrors.cardNumber && (
                          <p className="text-xs text-red-700 mt-1">{cardErrors.cardNumber}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                            Expiry (MM/YY) *
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={cardDetails.expiry}
                            onChange={(e) => {
                              setCardDetails((c) => ({ ...c, expiry: formatExpiryInput(e.target.value) }));
                              if (cardErrors.expiry) setCardErrors((er) => ({ ...er, expiry: undefined }));
                            }}
                            placeholder="08/29"
                            className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#004B36]/20 bg-white text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36] tabular-nums"
                          />
                          {cardErrors.expiry && (
                            <p className="text-xs text-red-700 mt-1">{cardErrors.expiry}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-[#004B36]/75 mb-1.5">
                            CVC *
                          </label>
                          <input
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={cardDetails.cvc}
                            onChange={(e) => {
                              setCardDetails((c) => ({ ...c, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) }));
                              if (cardErrors.cvc) setCardErrors((er) => ({ ...er, cvc: undefined }));
                            }}
                            placeholder="123"
                            className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#004B36]/20 bg-white text-[#004B36] placeholder:text-[#004B36]/40 focus:outline-none focus:border-[#004B36] tabular-nums"
                          />
                          {cardErrors.cvc && (
                            <p className="text-xs text-red-700 mt-1">{cardErrors.cvc}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#004B36]/10 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep('shipping')}
                      disabled={isProcessing}
                      className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#004B36]/25 text-sm font-semibold text-[#004B36] hover:bg-[#004B36]/5 transition-colors cursor-pointer disabled:opacity-50"
                    >
                      Back to Shipping
                    </button>
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#004B36] text-white text-sm font-semibold hover:bg-[#00281c] transition-colors cursor-pointer disabled:opacity-60 tabular-nums whitespace-nowrap shrink-0"
                    >
                      {isProcessing
                        ? 'Processing Order...'
                        : paymentMethod === 'cod'
                        ? `Confirm COD Order · ${formatPkr(totalPkr)}`
                        : paymentMethod === 'qr'
                        ? `Verify QR Payment · ${formatPkr(totalPkr)}`
                        : `Pay ${formatPkr(totalPkr)} & Complete Order`}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Order Summary Sidebar */}
            <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28">
              <div className="rounded-3xl border border-[#004B36]/15 bg-[#EBF5F1]/50 p-6 space-y-5">
                <h2 className="font-display text-lg font-bold text-[#004B36] pb-3 border-b border-[#004B36]/12">
                  Order Summary
                </h2>

                <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.variant}`}
                      className="flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.product.image}
                          alt={item.product.title}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-xl object-cover shrink-0 bg-stone-100"
                        />
                        <div className="min-w-0">
                          <div className="font-semibold text-[#004B36] truncate">
                            {item.product.title}
                          </div>
                          <div className="text-xs text-[#004B36]/65 truncate">
                            {item.variant} · Qty {item.quantity}
                          </div>
                        </div>
                      </div>
                      <span className="font-semibold text-[#004B36] tabular-nums whitespace-nowrap shrink-0">
                        {formatPkr(item.lineTotalPkr)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#004B36]/12 space-y-2 text-sm">
                  <div className="flex justify-between text-[#004B36]/75">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatPkr(subtotalPkr)}</span>
                  </div>
                  <div className="flex justify-between text-[#004B36]/75">
                    <span>Delivery</span>
                    <span className="tabular-nums">
                      {deliveryFeePkr === 0 ? 'Free' : formatPkr(deliveryFeePkr)}
                    </span>
                  </div>
                  <div className="flex justify-between font-display text-lg font-bold text-[#004B36] pt-2 border-t border-[#004B36]/12">
                    <span>Total</span>
                    <span className="tabular-nums">{formatPkr(totalPkr)}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#004B36]/12 space-y-1.5 text-xs text-[#004B36]/80 tabular-nums">
                  <div className="flex items-center gap-1.5 font-semibold text-[#004B36] mb-1">
                    <ShieldCheck size={15} />
                    <span>Transparent Revenue Split</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Direct to Artisans (60%)</span>
                    <span className="font-semibold text-[#004B36]">{formatPkr(artisanSharePkr)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ESPA Education Cause (30%)</span>
                    <span className="font-semibold text-[#004B36]">{formatPkr(educationSharePkr)}</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
