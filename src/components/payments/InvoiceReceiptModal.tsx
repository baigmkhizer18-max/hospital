import React, { useRef } from 'react';
import { PaymentRecord, GymSettings } from '../../types';
import { QRCodeSVG } from '../../utils/qrCodeGenerator';
import { formatDate, formatCurrency } from '../../utils/formatters';
import { Printer, X, Dumbbell, ShieldCheck, Download } from 'lucide-react';

interface InvoiceReceiptModalProps {
  payment: PaymentRecord;
  settings: GymSettings;
  onClose: () => void;
}

export const InvoiceReceiptModal: React.FC<InvoiceReceiptModalProps> = ({ payment, settings, onClose }) => {
  const receiptRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        
        {/* Header Toolbar */}
        <div className="p-4 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between no-print">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-rose-500" />
            <h3 className="font-extrabold text-sm text-neutral-900 dark:text-white">
              Official Tax Invoice & Receipt
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Receipt Content Area */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center">
          
          <div
            ref={receiptRef}
            className="w-full max-w-md bg-white text-neutral-900 p-6 rounded-2xl border border-neutral-300 shadow-sm print-card text-xs font-sans"
          >
            {/* Gym Header */}
            <div className="text-center pb-4 border-b border-dashed border-neutral-300">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center mx-auto mb-2">
                <Dumbbell className="w-5 h-5" />
              </div>
              <h2 className="font-black text-base uppercase tracking-wider text-neutral-900">
                {settings.gymName}
              </h2>
              <p className="text-[10px] text-neutral-500 mt-0.5">{settings.tagline}</p>
              <p className="text-[10px] text-neutral-500">{settings.address}</p>
              <p className="text-[10px] text-neutral-500">
                Tel: {settings.phone} • Email: {settings.email}
              </p>
            </div>

            {/* Invoice Meta */}
            <div className="py-3 border-b border-dashed border-neutral-300 grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-neutral-400 uppercase text-[9px] font-bold block">Invoice Number</span>
                <span className="font-mono font-bold text-neutral-900">{payment.id}</span>
              </div>
              <div className="text-right">
                <span className="text-neutral-400 uppercase text-[9px] font-bold block">Transaction Date</span>
                <span className="font-medium">{formatDate(payment.date)}</span>
              </div>
              <div>
                <span className="text-neutral-400 uppercase text-[9px] font-bold block">Billed To (Member)</span>
                <span className="font-bold text-neutral-900">{payment.memberName}</span>
                <div className="text-[10px] text-neutral-500 font-mono">ID: {payment.memberId}</div>
              </div>
              <div className="text-right">
                <span className="text-neutral-400 uppercase text-[9px] font-bold block">Payment Channel</span>
                <span className="font-semibold text-neutral-900">{payment.paymentMethod}</span>
              </div>
            </div>

            {/* Line Items */}
            <div className="py-3 border-b border-neutral-300">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase font-bold text-neutral-400 border-b border-neutral-200">
                    <th className="pb-1.5">Description</th>
                    <th className="pb-1.5 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-[11px]">
                  <tr>
                    <td className="py-2">
                      <div className="font-bold text-neutral-900">{payment.planName} Membership</div>
                      <div className="text-[10px] text-neutral-500">Gym Access & Facility Amenities</div>
                    </td>
                    <td className="py-2 text-right font-mono font-bold">
                      {formatCurrency(payment.amount, settings.currencySymbol)}
                    </td>
                  </tr>
                  {payment.discountApplied > 0 && (
                    <tr>
                      <td className="py-1.5 text-emerald-600">Promo Discount Applied</td>
                      <td className="py-1.5 text-right font-mono font-bold text-emerald-600">
                        -{formatCurrency(payment.discountApplied, settings.currencySymbol)}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Totals Calculation */}
            <div className="py-3 border-b border-dashed border-neutral-300 space-y-1.5 text-[11px]">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal:</span>
                <span className="font-mono">{formatCurrency(payment.totalAmount, settings.currencySymbol)}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Govt Tax ({settings.taxRatePercent}%):</span>
                <span className="font-mono">{formatCurrency(0, settings.currencySymbol)} (Inclusive)</span>
              </div>
              <div className="flex justify-between font-extrabold text-sm text-neutral-900 pt-1 border-t border-neutral-200">
                <span>Amount Paid:</span>
                <span className="font-mono text-emerald-600">
                  {formatCurrency(payment.amountPaid, settings.currencySymbol)}
                </span>
              </div>
              {payment.balanceDue > 0 && (
                <div className="flex justify-between font-bold text-rose-600">
                  <span>Balance Due:</span>
                  <span className="font-mono">{formatCurrency(payment.balanceDue, settings.currencySymbol)}</span>
                </div>
              )}
            </div>

            {/* Bottom QR & Terms */}
            <div className="pt-4 flex items-center justify-between">
              <div className="space-y-1 max-w-[240px]">
                <div className="font-bold text-[10px] uppercase text-neutral-500">
                  {settings.receiptHeader}
                </div>
                <p className="text-[9px] text-neutral-400">
                  {settings.receiptFooter}
                </p>
                <div className="text-[9px] text-neutral-400 font-mono">
                  Cashier: {payment.collectedBy}
                </div>
              </div>

              <QRCodeSVG value={payment.id} size={65} />
            </div>

          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-3 mt-4 w-full max-w-md no-print">
            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-900 transition-colors shadow-md"
            >
              <Printer className="w-4 h-4" />
              <span>Print Tax Invoice / Receipt</span>
            </button>
            <button
              onClick={onClose}
              className="py-2.5 px-4 rounded-xl text-xs font-semibold border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              Close
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
