import { useRef, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Printer, 
  Download, 
  ArrowLeft,
  CheckCircle
} from 'lucide-react';
import QRCode from 'qrcode';
import { useOrderStore } from '@/stores/orderStore';
import { formatCurrency, formatDateTime, printElement } from '@/lib/utils';


export function ReceiptPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const receiptRef = useRef<HTMLDivElement>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  
  const { getReceipt, getReceiptByNumber } = useOrderStore();
  
  const receipt = id ? (getReceipt(id) || getReceiptByNumber(id)) : undefined;

  // Generate QR code
  useEffect(() => {
    if (receipt?.qrCodeData) {
      QRCode.toDataURL(receipt.qrCodeData, { width: 100 })
        .then(url => setQrCodeUrl(url))
        .catch(() => setQrCodeUrl(''));
    }
  }, [receipt]);

  if (!receipt) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Receipt Not Found</h1>
        <p className="text-gray-600 mb-6">The receipt you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/orders')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Orders
        </Button>
      </div>
    );
  }

  const handlePrint = () => {
    if (receiptRef.current) {
      printElement('receipt-content');
    }
  };

  const handleDownload = () => {
    // Create a simple text receipt for download
    const receiptText = `
MUMBELE HARDWARE
Quality Plumbing & Solar
${receipt.storeAddress}
Phone: ${receipt.storePhone}

RECEIPT: ${receipt.receiptNumber}
Date: ${formatDateTime(receipt.createdAt)}
${receipt.cashierName ? `Cashier: ${receipt.cashierName}` : ''}

------------------------
QTY  ITEM              TOTAL
------------------------
${receipt.items.map(item => 
  `${item.quantity.toString().padStart(3)}x  ${item.name.slice(0, 15).padEnd(15)} ${formatCurrency(item.total).padStart(8)}`
).join('\n')}

------------------------
SUBTOTAL:        ${formatCurrency(receipt.subtotal).padStart(10)}
${receipt.discount > 0 ? `DISCOUNT:        ${formatCurrency(receipt.discount).padStart(10)}` : ''}
TOTAL:           ${formatCurrency(receipt.total).padStart(10)}
------------------------

PAID VIA: ${receipt.paymentMethod}
${receipt.mpesaCode ? `M-Pesa Code: ${receipt.mpesaCode}` : ''}

Thank you for your business!
Goods once sold not returnable.
    `.trim();

    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Receipt-${receipt.receiptNumber}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Actions */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <Button variant="outline" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
        </div>
      </div>

      {/* Receipt */}
      <Card>
        <CardContent className="p-0">
          <div 
            id="receipt-content" 
            ref={receiptRef}
            className="bg-white p-8 font-mono text-sm"
          >
            {/* Header */}
            <div className="text-center mb-6">
              <h1 className="text-xl font-bold">MUMBELE HARDWARE</h1>
              <p className="text-gray-600">Quality Plumbing & Solar</p>
              <div className="mt-2 text-xs text-gray-500">
                <p>{receipt.storeAddress}</p>
                <p>Phone: {receipt.storePhone}</p>
                <p>{receipt.storeEmail}</p>
              </div>
            </div>

            {/* Receipt Info */}
            <div className="border-t border-b border-dashed border-gray-300 py-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Receipt #:</span>
                <span className="font-bold">{receipt.receiptNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date:</span>
                <span>{formatDateTime(receipt.createdAt)}</span>
              </div>
              {receipt.cashierName && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Cashier:</span>
                  <span>{receipt.cashierName}</span>
                </div>
              )}
            </div>

            {/* Customer */}
            <div className="mb-4">
              <p className="text-gray-500">Customer:</p>
              <p className="font-medium">{receipt.customerName}</p>
              <p className="text-gray-600">{receipt.customerPhone}</p>
            </div>

            {/* Items */}
            <table className="w-full mb-4">
              <thead>
                <tr className="border-b border-dashed border-gray-300">
                  <th className="text-left py-2 text-gray-500">QTY</th>
                  <th className="text-left py-2 text-gray-500">ITEM</th>
                  <th className="text-right py-2 text-gray-500">PRICE</th>
                  <th className="text-right py-2 text-gray-500">TOTAL</th>
                </tr>
              </thead>
              <tbody>
                {receipt.items.map((item, idx) => (
                  <tr key={idx}>
                    <td className="py-1">{item.quantity}x</td>
                    <td className="py-1">{item.name}</td>
                    <td className="py-1 text-right">{formatCurrency(item.unitPrice)}</td>
                    <td className="py-1 text-right">{formatCurrency(item.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="border-t border-dashed border-gray-300 pt-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal:</span>
                <span>{formatCurrency(receipt.subtotal)}</span>
              </div>
              {receipt.discount > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-500">Discount:</span>
                  <span>-{formatCurrency(receipt.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold mt-2">
                <span>TOTAL:</span>
                <span>{formatCurrency(receipt.total)}</span>
              </div>
            </div>

            {/* Payment */}
            <div className="border-t border-dashed border-gray-300 pt-3 mb-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Paid via:</span>
                <span className="font-medium">{receipt.paymentMethod}</span>
              </div>
              {receipt.mpesaCode && (
                <div className="flex justify-between">
                  <span className="text-gray-500">M-Pesa Code:</span>
                  <span>{receipt.mpesaCode}</span>
                </div>
              )}
            </div>

            {/* QR Code */}
            {qrCodeUrl && (
              <div className="text-center py-4 border-t border-dashed border-gray-300">
                <img src={qrCodeUrl} alt="Receipt QR Code" className="mx-auto mb-2" />
                <p className="text-xs text-gray-500">Scan to verify receipt</p>
              </div>
            )}

            {/* Footer */}
            <div className="text-center mt-6 pt-4 border-t border-dashed border-gray-300">
              <p className="text-gray-600">Thank you for your business!</p>
              <p className="text-xs text-gray-500 mt-1">
                Goods once sold not returnable.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Verification Info */}
      <div className="mt-6 text-center">
        <div className="flex items-center justify-center gap-2 text-green-600 mb-2">
          <CheckCircle className="w-5 h-5" />
          <span className="font-medium">This is an official Mumbele Hardware receipt</span>
        </div>
        <p className="text-sm text-gray-500">
          Receipt ID: {receipt.receiptNumber}
        </p>
      </div>
    </div>
  );
}
