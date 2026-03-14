import React, { useState, useEffect } from 'react';
import styles from './Invoice.module.css';
import html2pdf from 'html2pdf.js';

// @ts-ignore
import navlogo from '../components/figma/images/navlogo.png';
// @ts-ignore
import invoicelogo from '../components/figma/images/invoicelogo.png';
// @ts-ignore
import signImg from '../components/figma/images/sign.jpg';

interface InvoiceItem {
    description: string;
    amount: string;
}

interface InvoiceData {
    invoiceNo: string;
    transactionDate: string;
    transactionId: string;
    sellerName: string;
    sellerAddressLine1: string;
    sellerAddressLine2: string;
    sellerPhone: string;
    sellerEmail1: string;
    sellerGst: string;
    buyerName: string;
    buyerAddressLine1: string;
    buyerAddressLine2: string;
    buyerGstin: string;
    memberId: string;
    mobile: string;
    email: string;
    packageName: string;
    subPackage: string;
    items: InvoiceItem[];
    cgstAmount: string;
    sgstAmount: string;
    totalAmount: string;
    cgstDescription: string;
    sgstDescription: string;
}

interface EditableFieldProps {
    name?: string;
    value: string;
    isEditMode: boolean;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    style?: React.CSSProperties;
    multiline?: boolean;
}

const EditableField = ({ name, value, isEditMode, onChange, style, multiline }: EditableFieldProps) => {
    const handleInput = (e: React.FormEvent<HTMLTextAreaElement>) => {
        const target = e.currentTarget;
        target.style.height = 'auto';
        target.style.height = `${target.scrollHeight}px`;
    };

    if (isEditMode) {
        if (multiline) {
            return (
                <textarea
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={styles.editableTextarea}
                    onInput={handleInput}
                    style={{ ...style, height: 'auto', overflowY: 'hidden' }}
                    rows={1}
                />
            );
        }
        return (
            <input
                type="text"
                name={name}
                value={value}
                onChange={onChange}
                className={styles.editableInput}
                autoFocus={false}
                style={style}
            />
        );
    }
    return <span className={styles.previewText} style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', display: 'block' }}>{value}</span>;
};

const Invoice: React.FC = () => {
    const [isEditMode, setIsEditMode] = useState(true);
    const [history, setHistory] = useState<any[]>([]);
    const [showHistory, setShowHistory] = useState(false);
    const [pin, setPin] = useState('');
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [showPinModal, setShowPinModal] = useState(false);

    const [data, setData] = useState<InvoiceData>({
        invoiceNo: 'TP-1001',
        transactionDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
        transactionId: 'TXN123456789',
        sellerName: 'e-Advocate Services',
        sellerAddressLine1: '19-3-2/G11, Kanika Siddaiah Colony,',
        sellerAddressLine2: 'Tirupati, Andhra Pradesh - 517501, India',
        sellerPhone: '+91 7093 704 706',
        sellerEmail1: 'support@eadvocateservices.com',
        sellerGst: '37BRUPV5031J1Z1',
        buyerName: 'Client Name',
        buyerAddressLine1: '19-3-2/G11, Kanika Siddaiah Colony,',
        buyerAddressLine2: 'Tirupati, Andhra Pradesh - 517501, India',
        buyerGstin: '37XXXXXXXXXXXXZ',
        memberId: 'M-1001',
        mobile: '+91 0000000000',
        email: 'client@example.com',
        packageName: 'Pro',
        subPackage: 'Premium',
        items: [{ description: 'Service Subscription', amount: '1000' }],
        cgstAmount: '90',
        sgstAmount: '90',
        totalAmount: '1180',
        cgstDescription: 'CGST - 9%',
        sgstDescription: 'SGST - 9%',
    });

    // Fetch latest invoice number on mount
    useEffect(() => {
        const fetchLatestInvoice = async () => {
            try {
                const response = await fetch('/api/invoices/latest');
                const result = await response.json();
                if (result.lastNumber) {
                    const lastNum = parseInt(result.lastNumber.split('-')[1]);
                    const nextNum = 'TP-' + (lastNum + 1);
                    setData(prev => ({ ...prev, invoiceNo: nextNum }));
                }
            } catch (error) {
                console.error('Error fetching latest invoice:', error);
            }
        };
        fetchLatestInvoice();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await fetch('/api/invoices');
            const result = await response.json();
            setHistory(result);
        } catch (error) {
            console.error('Error fetching history:', error);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const handleItemChange = (index: number, field: keyof InvoiceItem, value: string) => {
        const newItems = [...data.items];
        newItems[index] = { ...newItems[index], [field]: value };
        setData(prev => ({ ...prev, items: newItems }));
    };

    const addItem = () => {
        setData(prev => ({
            ...prev,
            items: [...prev.items, { description: '', amount: '0' }]
        }));
    };

    const removeItem = (index: number) => {
        if (data.items.length <= 1) return;
        const newItems = data.items.filter((_, i) => i !== index);
        setData(prev => ({ ...prev, items: newItems }));
    };

    useEffect(() => {
        const subtotal = data.items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);

        const extractRate = (desc: string) => {
            const match = desc.match(/(\d+(\.\d+)?)%/);
            return match ? parseFloat(match[1]) / 100 : 0.09;
        };

        const cgstRate = extractRate(data.cgstDescription);
        const sgstRate = extractRate(data.sgstDescription);

        const cgst = subtotal * cgstRate;
        const sgst = subtotal * sgstRate;
        const total = subtotal + cgst + sgst;

        setData(prev => ({
            ...prev,
            cgstAmount: cgst.toFixed(2),
            sgstAmount: sgst.toFixed(2),
            totalAmount: total.toFixed(2)
        }));
    }, [data.items, data.cgstDescription, data.sgstDescription]);

    const numberToWords = (num: number) => {
        const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
        const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

        const inWords = (n: number): string => {
            if (n < 20) return a[n];
            if (n < 100) return b[Math.floor(n / 10)] + (n % 10 !== 0 ? '-' + a[n % 10] : '');
            if (n < 1000) return a[Math.floor(n / 100)] + 'Hundred ' + (n % 100 !== 0 ? inWords(n % 100) : '');
            if (n < 100000) return inWords(Math.floor(n / 1000)) + 'Thousand ' + (n % 1000 !== 0 ? inWords(n % 1000) : '');
            if (n < 10000000) return inWords(Math.floor(n / 100000)) + 'Lakh ' + (n % 100000 !== 0 ? inWords(n % 100000) : '');
            return inWords(Math.floor(n / 10000000)) + 'Crore ' + (n % 10000000 !== 0 ? inWords(n % 10000000) : '');
        };

        const integerPart = Math.floor(num);
        const decimalPart = Math.round((num - integerPart) * 100);

        let res = 'Rupees ' + inWords(integerPart);
        if (decimalPart > 0) {
            res += 'and ' + inWords(decimalPart) + 'Paise ';
        }
        return res + " " + 'Only';
    };

    const amountInWords = numberToWords(parseFloat(data.totalAmount) || 0);

    const handleDownloadPdf = () => {
        setIsEditMode(false);
        // Use a 500ms delay to ensure the UI has switched to preview mode (hiding buttons/inputs)
        setTimeout(async () => {
            const element = document.getElementById('printable-invoice');
            if (!element) return;
            const opt = {
                margin: [10, 10, 10, 10] as [number, number, number, number],
                filename: `Invoice_${data.invoiceNo}.pdf`,
                image: { type: 'jpeg' as const, quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true },
                jsPDF: { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
            };

            try {
                // 1. Generate and save the PDF to user's computer
                const worker = html2pdf().from(element).set(opt);
                await worker.save();

                // 2. Get base64 string for database storage and email
                const pdfBase64 = await worker.outputPdf('datauristring');

                // 3. Sync with Backend (Stored in DB + Sent to Email)
                const response = await fetch('/api/invoices', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ ...data, pdfBase64 })
                });

                if (response.ok) {
                    // Update the local history list instantly
                    fetchHistory();

                    // Increment logic: TP-1001 -> TP-1002
                    const lastInvoiceNo = data.invoiceNo;
                    const parts = lastInvoiceNo.split('-');
                    const nextId = parts[0] + '-' + (parseInt(parts[1]) + 1);

                    // Successfully saved, now prep the form for the NEXT invoice
                    setData(prev => ({
                        ...prev,
                        invoiceNo: nextId,
                        transactionDate: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
                    }));

                    // Restore interactivity
                    setIsEditMode(true);
                    alert(`✅ Invoice ${lastInvoiceNo} successfully saved!\nNow ready for ${nextId}`);
                }
            } catch (err) {
                console.error('Error during generation/save:', err);
                // Even if backend fails, we restore edit mode so user isn't stuck
                setIsEditMode(true);
            }
        }, 500);
    };

    const handleUnlockHistory = () => {
        if (pin === '1234') { // Simple default lock pin
            setIsUnlocked(true);
            setShowPinModal(false);
            setShowHistory(true);
            fetchHistory();
        } else {
            alert('Incorrect PIN');
        }
    };

    return (
        <div style={{ backgroundColor: '#111113', minHeight: '100vh', paddingTop: '40px', paddingBottom: '40px', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', overflowX: 'auto' }}>

            <div style={{ width: '210mm', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>INVOICE GENERATOR</h1>
                <p style={{ color: '#aaa', fontSize: '14px' }}>Fill in the details below. Click Preview or Download when finished.</p>
            </div>

            <div className={styles.controls} style={{ position: 'relative', zIndex: 10 }}>
                <button
                    onClick={() => setIsEditMode(!isEditMode)}
                    className={`${styles.btn} ${styles.btnSecondary}`}
                >
                    {isEditMode ? 'Preview Invoice' : 'Edit Invoice'}
                </button>
                <button
                    onClick={handleDownloadPdf}
                    className={styles.btn}
                >
                    Generate & Download PDF
                </button>
                {/* <button
                    onClick={() => isUnlocked ? setShowHistory(!showHistory) : setShowPinModal(true)}
                    className={`${styles.btn} ${styles.btnSecondary}`}
                    style={{ backgroundColor: '#2d2d30' }}
                >
                    {showHistory ? 'Hide History' : '📁 History'}
                </button> */}
            </div>

            {showPinModal && (
                <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ backgroundColor: '#161618', padding: '30px', borderRadius: '12px', border: '1px solid #C6A75E44', width: '320px', textAlign: 'center' }}>
                        <h3 style={{ color: '#C6A75E', marginBottom: '20px' }}>Enter Security PIN</h3>
                        <input
                            type="password"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            style={{ width: '100%', padding: '12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#0b0b0d', color: '#fff', marginBottom: '20px', textAlign: 'center', fontSize: '20px', letterSpacing: '8px' }}
                            placeholder="****"
                            maxLength={4}
                        />
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button onClick={() => setShowPinModal(false)} style={{ flex: 1, padding: '10px', backgroundColor: '#333', color: '#fff', border: 'none', borderRadius: '6px' }}>Cancel</button>
                            <button onClick={handleUnlockHistory} style={{ flex: 1, padding: '10px', backgroundColor: '#C6A75E', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold' }}>Unlock</button>
                        </div>
                    </div>
                </div>
            )}

            {showHistory && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: '500px',
                    backgroundColor: '#161618',
                    zIndex: 2000,
                    boxShadow: '-10px 0 50px rgba(0,0,0,0.8)',
                    borderLeft: '1px solid #C6A75E44',
                    display: 'flex',
                    flexDirection: 'column',
                    animation: 'slideIn 0.4s ease-out'
                }}>
                    <div style={{ padding: '25px', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ color: '#C6A75E', margin: 0, fontSize: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span>📁</span> Generated History
                        </h2>
                        <button
                            onClick={() => setShowHistory(false)}
                            style={{ backgroundColor: 'transparent', border: '1px solid #C6A75E44', color: '#C6A75E', padding: '5px 15px', borderRadius: '4px', cursor: 'pointer' }}
                        >
                            Close ✕
                        </button>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }} className="custom-scrollbar">
                        {history.length === 0 ? (
                            <p style={{ color: '#666', textAlign: 'center', gridColumn: 'span 2', padding: '40px' }}>No invoices stored yet.</p>
                        ) : (
                            history.map((inv, idx) => (
                                <div key={idx} style={{
                                    backgroundColor: '#0b0b0d',
                                    padding: '15px',
                                    borderRadius: '8px',
                                    border: '1px solid #333',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '10px',
                                    transition: 'border-color 0.3s',
                                    cursor: 'pointer'
                                }}
                                    onMouseEnter={(e) => e.currentTarget.style.borderColor = '#C6A75E44'}
                                    onMouseLeave={(e) => e.currentTarget.style.borderColor = '#333'}
                                    onClick={() => {
                                        setData(inv);
                                        setIsEditMode(false);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                >
                                    <div style={{ fontWeight: 'bold', color: '#F5F5F5', fontSize: '14px' }}>{inv.invoiceNo}</div>
                                    <div style={{ fontSize: '12px', color: '#C6A75E' }}>{inv.buyerName}</div>
                                    <div style={{ fontSize: '10px', color: '#555' }}>{inv.transactionDate}</div>
                                    <div style={{ fontSize: '12px', fontWeight: 'bold', borderTop: '1px solid #222', paddingTop: '5px', marginTop: '5px' }}>
                                        ₹ {inv.totalAmount}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}

            <div className={styles.invoiceOuterContainer} style={{ borderRadius: '12px' }}>
                <div className={styles.invoiceWrapper} id="printable-invoice">
                    <div className={styles.topLogoRow} style={{ position: 'relative', zIndex: 1 }}>
                        <div className={styles.brandLogo}>
                            <div className={styles.logoContainer}>
                                <img
                                    src={invoicelogo}
                                    alt="Tatito Logo"
                                    className={styles.invoiceLogoImg}
                                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                />
                            </div>
                        </div>
                        <div className={styles.invoiceTitleContainer}>
                            <p className={styles.mainTitle}>Tax Invoice / Bill of Supply</p>
                            <p className={styles.subTitle}>(Original for Recipient)</p>
                        </div>
                    </div>

                    <div className={styles.addressesGrid} style={{ position: 'relative', zIndex: 1 }}>
                        <div className={styles.addressBlock} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <h4 className={styles.blockHeading}>M/s  TATITO  PROJECTS</h4>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <strong style={{ minWidth: '70px' }}>Address:</strong>
                                    <span style={{ flex: 1 }}><EditableField name="sellerAddressLine1" value={data.sellerAddressLine1} isEditMode={isEditMode} onChange={handleChange} /></span>
                                </div>
                                <div style={{ width: '100%' }}>
                                    <EditableField name="sellerAddressLine2" value={data.sellerAddressLine2} isEditMode={isEditMode} onChange={handleChange} />
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <strong style={{ minWidth: '70px' }}>Mobile:</strong>
                                <span style={{ flex: 1 }}><EditableField name="sellerPhone" value={data.sellerPhone} isEditMode={isEditMode} onChange={handleChange} /></span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <strong style={{ minWidth: '70px' }}>Email:</strong>
                                <span style={{ flex: 1 }}><EditableField name="sellerEmail1" value={data.sellerEmail1} isEditMode={isEditMode} onChange={handleChange} /></span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', marginTop: '4px' }}>
                                <strong style={{ minWidth: '70px' }}>GST NO:</strong>
                                <span style={{ textDecoration: "underline", fontWeight: 'bold', flex: 1 }}><EditableField name="sellerGst" value={data.sellerGst} isEditMode={isEditMode} onChange={handleChange} /></span>
                            </div>
                        </div>

                        <div className={styles.addressBlock} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <h4 className={styles.blockHeading} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span>Bill To :</span>
                                <span style={{ flex: 1, fontWeight: 'bold' }}>
                                    <EditableField name="buyerName" value={data.buyerName} isEditMode={isEditMode} onChange={handleChange} />
                                </span>
                            </h4>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                <div style={{ display: 'flex', alignItems: 'center' }}>
                                    <strong style={{ minWidth: '70px' }}>Address:</strong>
                                    <span style={{ flex: 1 }}><EditableField name="buyerAddressLine1" value={data.buyerAddressLine1} isEditMode={isEditMode} onChange={handleChange} /></span>
                                </div>
                                <div style={{ width: '100%' }}>
                                    <EditableField name="buyerAddressLine2" value={data.buyerAddressLine2} isEditMode={isEditMode} onChange={handleChange} />
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <strong style={{ minWidth: '70px' }}>Mobile:</strong>
                                <span style={{ flex: 1 }}><EditableField name="mobile" value={data.mobile} isEditMode={isEditMode} onChange={handleChange} /></span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <strong style={{ minWidth: '70px' }}>Email:</strong>
                                <span style={{ flex: 1 }}><EditableField name="email" value={data.email} isEditMode={isEditMode} onChange={handleChange} /></span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span style={{ flex: 1 }}><EditableField name="buyerGstin" value={data.buyerGstin} isEditMode={isEditMode} onChange={handleChange} /></span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.metaInfoGrid} style={{ position: 'relative', zIndex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', whiteSpace: 'nowrap' }}>
                            <strong>Invoice Number:</strong>
                            <span style={{ textDecoration: "underline", fontWeight: "bold" }}>
                                <EditableField name="invoiceNo" value={data.invoiceNo} isEditMode={isEditMode} onChange={handleChange} />
                            </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', whiteSpace: 'nowrap' }}>
                            <strong>Invoice Date:</strong>
                            <EditableField name="transactionDate" value={data.transactionDate} isEditMode={isEditMode} onChange={handleChange} />
                        </div>
                    </div>

                    <table className={styles.amazonTable} style={{ position: 'relative', zIndex: 1 }}>
                        <thead>
                            <tr>
                                <th style={{ width: "8%", textAlign: 'center' }}>S.NO</th>
                                <th style={{ width: "57%" }}>Description .</th>
                                <th style={{ width: "20%", textAlign: 'left' }}>Amount (₹) :</th>
                                {isEditMode && <th style={{ width: "15%", textAlign: 'center' }}>Actions</th>}
                            </tr>
                        </thead>

                        <tbody>
                            {data.items.map((item, index) => (
                                <tr key={index}>
                                    <td align="center">{index + 1}</td>
                                    <td>
                                        <EditableField
                                            value={item.description}
                                            isEditMode={isEditMode}
                                            onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                                            multiline
                                        />
                                    </td>
                                    <td align="right">
                                        <EditableField
                                            value={item.amount}
                                            isEditMode={isEditMode}
                                            onChange={(e) => handleItemChange(index, 'amount', e.target.value)}
                                        />
                                    </td>
                                    {isEditMode && (
                                        <td align="center">
                                            <div className={styles.itemActions}>
                                                <button onClick={addItem} className={`${styles.actionBtn} ${styles.addBtn}`}>+</button>
                                                {data.items.length > 1 && (
                                                    <button onClick={() => removeItem(index)} className={`${styles.actionBtn} ${styles.removeBtn}`}>-</button>
                                                )}
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}

                            <tr>
                                <td align="center">{data.items.length + 1}</td>
                                <td>
                                    <EditableField name="cgstDescription" value={data.cgstDescription} isEditMode={isEditMode} onChange={handleChange} />
                                </td>
                                <td align="right">
                                    <EditableField name="cgstAmount" value={data.cgstAmount} isEditMode={isEditMode} onChange={handleChange} />
                                </td>
                                {isEditMode && <td></td>}
                            </tr>

                            <tr>
                                <td align="center">{data.items.length + 2}</td>
                                <td>
                                    <EditableField name="sgstDescription" value={data.sgstDescription} isEditMode={isEditMode} onChange={handleChange} />
                                </td>
                                <td align="right">
                                    <EditableField name="sgstAmount" value={data.sgstAmount} isEditMode={isEditMode} onChange={handleChange} />
                                </td>
                                {isEditMode && <td></td>}
                            </tr>
                        </tbody>

                        <tfoot>
                            <tr className={styles.totalRow}>
                                <td colSpan={2} style={{ width: '50%', textAlign: 'left', verticalAlign: 'middle', paddingLeft: '20px' }}>
                                    <strong style={{ fontSize: '18px', color: '#333', textAlign: 'center', marginLeft: '150px', textDecoration: 'underline' }}>Grand Total:</strong><br />
                                    <small style={{ fontWeight: 'normal', fontSize: '10px', marginLeft: '120px', textDecoration: 'underline' }}>
                                        (CGST({data.cgstDescription.match(/\d+%/)?.[0] || '9%'}) + SGST({data.sgstDescription.match(/\d+%/)?.[0] || '9%'}) = {(parseInt(data.cgstDescription.match(/\d+/)?.[0] || '9') + parseInt(data.sgstDescription.match(/\d+/)?.[0] || '9'))}% GST)
                                    </small>
                                </td>
                                <td colSpan={isEditMode ? 2 : 1} align="right" className={styles.totalAmountGold} style={{ width: '50%', verticalAlign: 'middle', paddingRight: '12px' }}>
                                    <EditableField name="totalAmount" value={"₹" + " " + data.totalAmount} isEditMode={isEditMode} onChange={handleChange} />
                                </td>
                            </tr>
                        </tfoot>
                    </table>

                    <div className={styles.bottomLayoutContainer} style={{ position: 'relative', zIndex: 1 }}>
                        <div className={styles.amountWordsRow}>
                            <p className={styles.goldTextRow} style={{ margin: 0 }}>
                                <strong>Total Amount in Words: </strong>
                                <span className={styles.wordsValue} style={{ textDecoration: 'underline' }}>{amountInWords}</span>
                            </p>
                        </div>

                        <div className={styles.signatureRow}>
                            <div className={styles.signRight}>
                                <p className={styles.sellerStamp} style={{ textDecoration: 'underline' }}>For M/s Tatito Projects:</p>
                                <div className={styles.signatureArea}>
                                    <img src={signImg} alt="Authorized Signatory" className={styles.signImg} />
                                </div>
                                <p className={styles.authorized}>Authorized Signatory</p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.bottomDisclaimer} style={{ position: 'relative', zIndex: 1 }}>
                        <p>*This is a computer-rendered invoice and does not require a physical signature.</p>
                        <p className={styles.pageNumber}>Page 1 of 1</p>
                    </div>

                    {/* WATERMARK - TOP LAYER */}
                    <div className={styles.watermarkContainer}>
                        <img src={invoicelogo} alt="Watermark" className={styles.watermarkImg} />
                    </div>
                </div>
            </div>
        </div >
    );
};

export default Invoice;
