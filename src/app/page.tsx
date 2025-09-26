"use client";

import React, { useState, useEffect, JSX } from 'react';
import {
  FaChartBar,
  FaBook,
  FaReceipt,
  FaFileInvoice,
  FaChartLine,
  FaCog,
  FaUser,
  FaSearch,
  FaBell,
  FaDollarSign,
  FaMoneyBillWave,
  FaFileAlt,
  FaTimes,
  FaPrint,
  FaFilePdf,
} from 'react-icons/fa';
import Invoice from '../../src/app/components/invoice';
import CashBook from '../../src/app/components/cashbook';
import Receipt from '../../src/app/components/receipt';
import './globals.css';

// Interfaces for data structures
interface Cashbook {
  id: string;
  name?: string;
  openingBalance?: number;
  currentBalance?: number;
  lastUpdated?: string;
  status?: string;
  entryType?: string;
  date?: string;
  particulars?: string;
  folio?: string;
  cashAmount?: number;
  discount?: number;
}

interface ReceiptData {
  id: string;
  date: string;
  from: string;
  description: string;
  amount: number;
  cashbook: string;
  phone?: string;
  currency?: string;
  cashCheque?: string;
  balance?: number;
}

interface InvoiceItem {
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface InvoiceData {
  id: string;
  date: string;
  to: string;
  description?: string;
  amount?: number;
  status: string;
  dueDate?: string;
  terms?: string;
  uraVat?: string;
  items?: InvoiceItem[];
  subtotal?: number;
  vat?: number;
  total?: number;
}

const App: React.FC = () => {
  // State management
  const [activeSection, setActiveSection] = useState('dashboard');
  const [pageTitle, setPageTitle] = useState('Dashboard Overview');
  const [cashbooks, setCashbooks] = useState<Cashbook[]>([
    { id: 'CB001', name: 'Petty Cash', openingBalance: 1000.00, currentBalance: 750.50, lastUpdated: '2024-03-26', status: 'Active' },
    { id: 'CB002', name: 'Main Account', openingBalance: 10000.00, currentBalance: 8450.75, lastUpdated: '2024-03-25', status: 'Active' },
    { id: 'CB003', name: 'Emergency Fund', openingBalance: 5000.00, currentBalance: 5000.00, lastUpdated: '2024-03-20', status: 'Inactive' },
  ]);
  const [receipts, setReceipts] = useState<ReceiptData[]>([
    { id: 'RC001', date: '2024-03-26', from: 'John Smith', description: 'Payment for services', amount: 500.00, cashbook: 'Main Account' },
    { id: 'RC002', date: '2024-03-25', from: 'ABC Company', description: 'Monthly subscription', amount: 1200.00, cashbook: 'Main Account' },
    { id: 'RC003', date: '2024-03-24', from: 'Jane Doe', description: 'Consulting fees', amount: 750.00, cashbook: 'Petty Cash' },
  ]);
  const [invoices, setInvoices] = useState<InvoiceData[]>([
    { id: 'INV001', date: '2024-03-26', to: 'TechCorp Inc.', description: 'Web development project', amount: -2500.00, status: 'Paid', dueDate: '2024-04-25' },
    { id: 'INV002', date: '2024-03-25', to: 'Design Studio', description: 'Logo and branding package', amount: -1800.00, status: 'Pending', dueDate: '2024-04-24' },
    { id: 'INV003', date: '2024-03-20', to: 'Marketing Agency', description: 'Social media campaign', amount: -3200.00, status: 'Overdue', dueDate: '2024-03-20' },
    { id: 'INV004', date: '2024-03-22', to: 'Software Solutions Ltd.', description: 'Custom CRM development', amount: -4200.00, status: 'Paid', dueDate: '2024-04-21' },
    { id: 'INV005', date: '2024-03-21', to: 'Global Consulting', description: 'Business analysis report', amount: -1500.00, status: 'Pending', dueDate: '2024-04-20' },
    { id: 'INV006', date: '2024-03-18', to: 'Creative Works', description: 'Video production services', amount: -2800.00, status: 'Overdue', dueDate: '2024-03-18' },
    { id: 'INV007', date: '2024-03-15', to: 'DataTech Systems', description: 'Database optimization', amount: -1900.00, status: 'Paid', dueDate: '2024-04-14' },
    { id: 'INV008', date: '2024-03-12', to: 'Mobile Apps Co.', description: 'iOS app development', amount: -5200.00, status: 'Pending', dueDate: '2024-04-11' },
  ]);
  const [modal, setModal] = useState<string | null>(null);
  const [viewModalContent, setViewModalContent] = useState<React.ReactNode | null>(null);
  const [viewModalTitle, setViewModalTitle] = useState('');
  const [invoiceItems, setInvoiceItems] = useState<InvoiceItem[]>([
    { description: '', quantity: 1, rate: 0, amount: 0 },
  ]);

  // Navigation
  const showSection = (sectionId: string, event: React.MouseEvent) => {
    setActiveSection(sectionId);
    const titles: { [key: string]: string } = {
      dashboard: 'Dashboard Overview',
      cashbooks: 'Cashbooks Management',
      receipts: 'Receipts Management',
      invoices: 'Invoices Management',
      analytics: 'Analytics & Reports',
      settings: 'Application Settings',
      profile: 'User Profile',
    };
    setPageTitle(titles[sectionId]);
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    (event.target as HTMLElement).closest('.nav-item')?.classList.add('active');
  };

  // Modal functions
  const openModal = (modalId: string) => {
    setModal(modalId);
    if (modalId === 'invoice-modal') {
      setInvoiceItems([{ description: '', quantity: 1, rate: 0, amount: 0 }]);
    }
  };

  const closeModal = () => {
    setModal(null);
    setViewModalContent(null);
  };

  // Handle clicks outside modal
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if ((e.target as HTMLElement).classList.contains('modal')) {
        closeModal();
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Cashbook form submission
  const handleCashbookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data: Cashbook = {
      id: `CB${(cashbooks.length + 1).toString().padStart(3, '0')}`,
      entryType: (form.querySelector('#entry-type') as HTMLSelectElement).value,
      date: (form.querySelector('#cashbook-date') as HTMLInputElement).value,
      particulars: (form.querySelector('#cashbook-particulars') as HTMLTextAreaElement).value,
      folio: (form.querySelector('#cashbook-folio') as HTMLInputElement).value,
      cashAmount: parseFloat((form.querySelector('#cashbook-cash') as HTMLInputElement).value),
      discount: parseFloat((form.querySelector('#cashbook-discount') as HTMLInputElement).value) || 0,
    };
    setCashbooks([...cashbooks, data]);
    alert('Cashbook entry created! (Check console for data)');
    console.log('Cashbook Entry:', data);
    setViewModalContent(<CashBook entries={[data]} />);
    setViewModalTitle(`Cashbook Entry: ${data.id}`);
    openModal('view-modal');
    form.reset();
  };

  // Receipt form submission
  const handleReceiptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data: ReceiptData = {
      id: `RC${(receipts.length + 1).toString().padStart(3, '0')}`,
      date: (form.querySelector('#receipt-date') as HTMLInputElement).value,
      from: (form.querySelector('#receipt-from') as HTMLInputElement).value,
      phone: (form.querySelector('#receipt-phone') as HTMLInputElement).value,
      currency: (form.querySelector('#receipt-currency') as HTMLSelectElement).value,
      amount: parseFloat((form.querySelector('#receipt-amount') as HTMLInputElement).value),
      description: (form.querySelector('#receipt-description') as HTMLTextAreaElement).value,
      cashCheque: (form.querySelector('#receipt-cash-cheque') as HTMLInputElement).value,
      balance: parseFloat((form.querySelector('#receipt-balance') as HTMLInputElement).value) || 0,
      cashbook: 'Main Account',
    };
    setReceipts([...receipts, data]);
    alert('Receipt created! (Check console for data)');
    console.log('Receipt:', data);
    setViewModalContent(<Receipt />);
    setViewModalTitle(`Receipt: ${data.id}`);
    openModal('view-modal');
    form.reset();
  };

  // Invoice form submission
  const handleInvoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data: InvoiceData = {
      id: `INV${(invoices.length + 1).toString().padStart(3, '0')}`,
      date: (form.querySelector('#invoice-date') as HTMLInputElement).value,
      to: (form.querySelector('#invoice-to') as HTMLTextAreaElement).value,
      terms: (form.querySelector('#invoice-terms') as HTMLInputElement).value,
      uraVat: (form.querySelector('#invoice-ura') as HTMLInputElement).value,
      items: invoiceItems,
      subtotal: parseFloat((form.querySelector('#invoice-subtotal') as HTMLInputElement).value) || 0,
      vat: parseFloat((form.querySelector('#invoice-vat') as HTMLInputElement).value) || 0,
      total: parseFloat((form.querySelector('#invoice-total') as HTMLInputElement).value) || 0,
      status: 'Pending',
    };
    setInvoices([...invoices, data]);
    alert('Invoice created! (Check console for data)');
    console.log('Invoice:', data);
    setViewModalContent(<Invoice />);
    setViewModalTitle(`Invoice: ${data.id}`);
    openModal('view-modal');
    form.reset();
    setInvoiceItems([{ description: '', quantity: 1, rate: 0, amount: 0 }]);
  };

  // Invoice item management
  const addInvoiceItem = () => {
    setInvoiceItems([...invoiceItems, { description: '', quantity: 1, rate: 0, amount: 0 }]);
  };

  const removeInvoiceItem = (index: number) => {
    if (invoiceItems.length > 1) {
      setInvoiceItems(invoiceItems.filter((_, i) => i !== index));
    }
  };

  const calculateInvoiceItem = (index: number, field: 'quantity' | 'rate', value: number) => {
    const updatedItems = [...invoiceItems];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    updatedItems[index].amount = updatedItems[index].quantity * updatedItems[index].rate;
    setInvoiceItems(updatedItems);
  };

  const updateInvoiceTotals = () => {
    const subtotal = invoiceItems.reduce((sum, item) => sum + item.amount, 0);
    const vat = parseFloat((document.querySelector('#invoice-vat') as HTMLInputElement)?.value) || 0;
    const total = subtotal + vat;
    const subtotalInput = document.querySelector('#invoice-subtotal') as HTMLInputElement;
    const totalInput = document.querySelector('#invoice-total') as HTMLInputElement;
    if (subtotalInput) subtotalInput.value = subtotal.toFixed(2);
    if (totalInput) totalInput.value = total.toFixed(2);
  };

  // View/Print functions
  const printDocument = () => {
    const content = document.getElementById('view-modal-content')?.innerHTML;
    if (content) {
      const printWindow = window.open('', '_blank');
      printWindow?.document.write(`
        <html>
          <head>
            <title>Print Document</title>
            <style>body { font-family: Arial, sans-serif; }</style>
          </head>
          <body>${content}</body>
        </html>
      `);
      printWindow?.document.close();
      printWindow?.print();
    }
  };

  const exportDocument = () => {
    alert('Exporting as PDF... (Placeholder functionality)');
  };

  // Action functions
  const viewItem = (type: string, id: string) => {
    const data = (type === 'cashbook' ? cashbooks : type === 'receipt' ? receipts : invoices).find(item => item.id === id);
    if (type === 'cashbook') {
      setViewModalContent(<CashBook entries={[data as Cashbook]} />);
    } else if (type === 'receipt') {
      setViewModalContent(<Receipt />);
    } else {
      setViewModalContent(<Invoice />);
    }
    setViewModalTitle(`${type.charAt(0).toUpperCase() + type.slice(1)}: ${id}`);
    openModal('view-modal');
  };

  const editItem = (type: string, id: string) => {
    alert(`Editing ${type}: ${id} (Placeholder functionality)`);
  };

  const deleteItem = (type: string, id: string) => {
    if (confirm(`Are you sure you want to delete ${type}: ${id}?`)) {
      if (type === 'cashbook') {
        setCashbooks(cashbooks.filter(item => item.id !== id));
      } else if (type === 'receipt') {
        setReceipts(receipts.filter(item => item.id !== id));
      } else {
        setInvoices(invoices.filter(item => item.id !== id));
      }
      alert(`${type.charAt(0).toUpperCase() + type.slice(1)} ${id} deleted successfully!`);
    }
  };

  // Search functionality
  const setupSearch = (tableId: string, data: any[], setData: (data: any[]) => void, renderRow: (item: any) => JSX.Element) => {
    const searchInput = document.getElementById(`${tableId.split('-')[0]}-search`) as HTMLInputElement;
    const dateFilter = document.getElementById(`${tableId.split('-')[0]}-date-filter`) as HTMLInputElement;

    const filterTable = () => {
      const searchTerm = searchInput?.value.toLowerCase() || '';
      const dateTerm = dateFilter?.value || '';
      const filteredData = data.filter(item => {
        const matchesSearch = Object.values(item).some(val =>
          val?.toString().toLowerCase().includes(searchTerm)
        );
        const matchesDate = dateTerm ? item.date === dateTerm : true;
        return matchesSearch && matchesDate;
      });
      setData(filteredData);
    };

    searchInput?.addEventListener('input', filterTable);
    dateFilter?.addEventListener('input', filterTable);

    return () => {
      searchInput?.removeEventListener('input', filterTable);
      dateFilter?.removeEventListener('input', filterTable);
    };
  };

  // Global search
  const handleGlobalSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = e.target.value.toLowerCase();
    setCashbooks(cashbooks.filter(item =>
      Object.values(item).some(val => val?.toString().toLowerCase().includes(searchTerm))
    ));
    setReceipts(receipts.filter(item =>
      Object.values(item).some(val => val?.toString().toLowerCase().includes(searchTerm))
    ));
    setInvoices(invoices.filter(item =>
      Object.values(item).some(val => val?.toString().toLowerCase().includes(searchTerm))
    ));
  };

  // Initialize search
  useEffect(() => {
    const cleanupCashbooks = setupSearch('cashbooks-table', cashbooks, setCashbooks, renderCashbookRow);
    const cleanupReceipts = setupSearch('receipts-table', receipts, setReceipts, renderReceiptRow);
    const cleanupInvoices = setupSearch('invoices-table', invoices, setInvoices, renderInvoiceRow);
    return () => {
      cleanupCashbooks();
      cleanupReceipts();
      cleanupInvoices();
    };
  }, []);

  // Table rendering functions
  const renderCashbookRow = (item: Cashbook) => (
    <tr key={item.id}>
      <td>{item.id}</td>
      <td>{item.name || item.particulars}</td>
      <td className="amount-positive">${item.openingBalance ? item.openingBalance.toFixed(2) : item.cashAmount?.toFixed(2)}</td>
      <td className="amount-positive">${item.currentBalance ? item.currentBalance.toFixed(2) : item.cashAmount?.toFixed(2)}</td>
      <td>{item.lastUpdated || item.date}</td>
      <td><span className={`status-badge status-${item.status?.toLowerCase()}`}>{item.status}</span></td>
      <td>
        <button className="btn btn-secondary btn-sm" onClick={() => viewItem('cashbook', item.id)}>View</button>
        <button className="btn btn-secondary btn-sm" onClick={() => editItem('cashbook', item.id)}>Edit</button>
        <button className="btn btn-danger btn-sm" onClick={() => deleteItem('cashbook', item.id)}>Delete</button>
      </td>
    </tr>
  );

  const renderReceiptRow = (item: ReceiptData) => (
    <tr key={item.id}>
      <td>{item.id}</td>
      <td>{item.date}</td>
      <td>{item.from}</td>
      <td>{item.description}</td>
      <td className="amount-positive">+${item.amount.toFixed(2)}</td>
      <td>{item.cashbook}</td>
      <td>
        <button className="btn btn-secondary btn-sm" onClick={() => viewItem('receipt', item.id)}>View</button>
        <button className="btn btn-secondary btn-sm" onClick={() => editItem('receipt', item.id)}>Edit</button>
        <button className="btn btn-danger btn-sm" onClick={() => deleteItem('receipt', item.id)}>Delete</button>
      </td>
    </tr>
  );

  const renderInvoiceRow = (item: InvoiceData) => (
    <tr key={item.id}>
      <td>{item.id}</td>
      <td>{item.date}</td>
      <td>{item.to.split('\n')[0]}</td>
      <td>{item.description || (item.items ? item.items[0]?.description : 'Multiple items')}</td>
      <td className="amount-negative">${Math.abs(item.amount || item.total || 0).toFixed(2)}</td>
      <td><span className={`status-badge status-${item.status.toLowerCase()}`}>{item.status}</span></td>
      <td>{item.dueDate || item.date}</td>
      <td>
        <button className="btn btn-secondary btn-sm" onClick={() => viewItem('invoice', item.id)}>View</button>
        <button className="btn btn-secondary btn-sm" onClick={() => editItem('invoice', item.id)}>Edit</button>
        <button className="btn btn-danger btn-sm" onClick={() => deleteItem('invoice', item.id)}>Delete</button>
      </td>
    </tr>
  );

  return (
    <div className="container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">₵</div>
            <div className="logo-text">
              <h1>CashFlow Manager</h1>
              <p>Admin Panel</p>
            </div>
          </div>
        </div>
        <nav className="nav-menu">
          <button className={`nav-item ${activeSection === 'dashboard' ? 'active' : ''}`} onClick={(e) => showSection('dashboard', e)}>
            <div className="nav-icon"><FaChartBar /></div>
            <span>Dashboard</span>
          </button>
          <button className={`nav-item ${activeSection === 'cashbooks' ? 'active' : ''}`} onClick={(e) => showSection('cashbooks', e)}>
            <div className="nav-icon"><FaBook /></div>
            <span>Cashbooks</span>
          </button>
          <button className={`nav-item ${activeSection === 'receipts' ? 'active' : ''}`} onClick={(e) => showSection('receipts', e)}>
            <div className="nav-icon"><FaReceipt /></div>
            <span>Receipts</span>
          </button>
          <button className={`nav-item ${activeSection === 'invoices' ? 'active' : ''}`} onClick={(e) => showSection('invoices', e)}>
            <div className="nav-icon"><FaFileInvoice /></div>
            <span>Invoices</span>
          </button>
          <button className={`nav-item ${activeSection === 'analytics' ? 'active' : ''}`} onClick={(e) => showSection('analytics', e)}>
            <div className="nav-icon"><FaChartLine /></div>
            <span>Analytics</span>
          </button>
          <button className={`nav-item ${activeSection === 'settings' ? 'active' : ''}`} onClick={(e) => showSection('settings', e)}>
            <div className="nav-icon"><FaCog /></div>
            <span>Settings</span>
          </button>
          <button className={`nav-item ${activeSection === 'profile' ? 'active' : ''}`} onClick={(e) => showSection('profile', e)}>
            <div className="nav-icon"><FaUser /></div>
            <span>Profile</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <h1 id="page-title">{pageTitle}</h1>
          <div className="header-right">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input type="text" id="global-search" placeholder="Search by serial number or date..." onChange={handleGlobalSearch} />
            </div>
            <div className="notification-bell">
              <div className="notification-dot"></div>
              <FaBell />
            </div>
            <div className="user-avatar" onClick={(e) => showSection('profile', e)}>JD</div>
            <span>John Doe</span>
          </div>
        </div>

        {/* Content */}
        <div className="content">
          {/* Dashboard Section */}
          <div id="dashboard" className={`content-section ${activeSection === 'dashboard' ? 'active' : ''}`}>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-header">
                  <div>
                    <div className="stat-title">Total Cash Flow</div>
                  </div>
                  <div className="stat-icon" style={{ background: '#dcfce7', color: '#10b981' }}><FaDollarSign /></div>
                </div>
                <div className="stat-value">$25,430</div>
                <div className="stat-change positive">↗ +12.5%</div>
              </div>
              <div className="stat-card">
                <div className="stat-header">
                  <div>
                    <div className="stat-title">Total Cashbooks</div>
                  </div>
                  <div className="stat-icon" style={{ background: '#dbeafe', color: '#3b82f6' }}><FaBook /></div>
                </div>
                <div className="stat-value">12</div>
                <div className="stat-change positive">↗ +2</div>
              </div>
              <div className="stat-card">
                <div className="stat-header">
                  <div>
                    <div className="stat-title">Total Receipts</div>
                  </div>
                  <div className="stat-icon" style={{ background: '#fef3c7', color: '#d97706' }}><FaReceipt /></div>
                </div>
                <div className="stat-value">156</div>
                <div className="stat-change positive">↗ +18</div>
              </div>
              <div className="stat-card">
                <div className="stat-header">
                  <div>
                    <div className="stat-title">Pending Invoices</div>
                  </div>
                  <div className="stat-icon" style={{ background: '#fee2e2', color: '#dc2626' }}><FaFileInvoice /></div>
                </div>
                <div className="stat-value">8</div>
                <div className="stat-change negative">↗ +3</div>
              </div>
            </div>
            <div className="charts-grid">
              <div className="chart-card">
                <div className="chart-header">
                  <div className="chart-title">Cash Flow Trend</div>
                </div>
                <div className="chart-container">Chart will be rendered here</div>
              </div>
              <div className="chart-card">
                <div className="chart-header">
                  <div className="chart-title">Revenue vs Expenses</div>
                </div>
                <div className="chart-container">Chart will be rendered here</div>
              </div>
            </div>
          </div>

          {/* Cashbooks Section */}
          <div id="cashbooks" className={`content-section ${activeSection === 'cashbooks' ? 'active' : ''}`}>
            <div className="action-bar">
              <div className="action-left">
                <button className="btn btn-primary" onClick={() => openModal('cashbook-modal')}>
                  + New Cashbook Entry
                </button>
              </div>
              <div className="action-right">
                <div className="filter-group">
                  <input type="date" className="filter-input" id="cashbook-date-filter" placeholder="Filter by date" />
                  <input type="text" className="filter-input" id="cashbook-search" placeholder="Search by serial..." />
                </div>
                <button className="btn btn-secondary" onClick={() => exportData('cashbooks', 'excel')}>
                  <FaChartBar /> Export Excel
                </button>
                <button className="btn btn-secondary" onClick={() => exportData('cashbooks', 'pdf')}>
                  <FaFilePdf /> Export PDF
                </button>
                <button className="btn btn-secondary" onClick={() => printData('cashbooks')}>
                  <FaPrint /> Print
                </button>
              </div>
            </div>
            <div className="table-container">
              <div className="table-header">
                <div className="table-title">Cashbooks Management</div>
              </div>
              <table id="cashbooks-table">
                <thead>
                  <tr>
                    <th>Serial No.</th>
                    <th>Name</th>
                    <th>Opening Balance</th>
                    <th>Current Balance</th>
                    <th>Last Updated</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cashbooks.map(renderCashbookRow)}
                </tbody>
              </table>
            </div>
          </div>

          {/* Receipts Section */}
          <div id="receipts" className={`content-section ${activeSection === 'receipts' ? 'active' : ''}`}>
            <div className="action-bar">
              <div className="action-left">
                <button className="btn btn-primary" onClick={() => openModal('receipt-modal')}>
                  + New Receipt
                </button>
              </div>
              <div className="action-right">
                <div className="filter-group">
                  <input type="date" className="filter-input" id="receipt-date-filter" placeholder="Filter by date" />
                  <input type="text" className="filter-input" id="receipt-search" placeholder="Search by serial..." />
                </div>
                <button className="btn btn-secondary" onClick={() => exportData('receipts', 'excel')}>
                  <FaChartBar /> Export Excel
                </button>
                <button className="btn btn-secondary" onClick={() => exportData('receipts', 'pdf')}>
                  <FaFilePdf /> Export PDF
                </button>
                <button className="btn btn-secondary" onClick={() => printData('receipts')}>
                  <FaPrint /> Print
                </button>
              </div>
            </div>
            <div className="table-container">
              <div className="table-header">
                <div className="table-title">Receipts Management</div>
              </div>
              <table id="receipts-table">
                <thead>
                  <tr>
                    <th>Receipt No.</th>
                    <th>Date</th>
                    <th>From</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Cashbook</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {receipts.map(renderReceiptRow)}
                </tbody>
              </table>
            </div>
          </div>

          {/* Invoices Section */}
          <div id="invoices" className={`content-section ${activeSection === 'invoices' ? 'active' : ''}`}>
            <div className="action-bar">
              <div className="action-left">
                <button className="btn btn-primary" onClick={() => openModal('invoice-modal')}>
                  + New Invoice
                </button>
              </div>
              <div className="action-right">
                <div className="filter-group">
                  <input type="date" className="filter-input" id="invoice-date-filter" placeholder="Filter by date" />
                  <input type="text" className="filter-input" id="invoice-search" placeholder="Search by serial..." />
                </div>
                <button className="btn btn-secondary" onClick={() => exportData('invoices', 'excel')}>
                  <FaChartBar /> Export Excel
                </button>
                <button className="btn btn-secondary" onClick={() => exportData('invoices', 'pdf')}>
                  <FaFilePdf /> Export PDF
                </button>
                <button className="btn btn-secondary" onClick={() => printData('invoices')}>
                  <FaPrint /> Print
                </button>
              </div>
            </div>
            <div className="table-container">
              <div className="table-header">
                <div className="table-title">Invoices Management</div>
              </div>
              <table id="invoices-table">
                <thead>
                  <tr>
                    <th>Invoice No.</th>
                    <th>Date</th>
                    <th>To</th>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Due Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map(renderInvoiceRow)}
                </tbody>
              </table>
            </div>
          </div>

          {/* Analytics Section */}
          <div id="analytics" className={`content-section ${activeSection === 'analytics' ? 'active' : ''}`}>
            <div className="analytics-grid">
              <div className="metric-card">
                <div className="metric-value">$45,230</div>
                <div className="metric-label">Total Revenue This Month</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">$18,450</div>
                <div className="metric-label">Total Expenses This Month</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">$26,780</div>
                <div className="metric-label">Net Profit This Month</div>
              </div>
              <div className="metric-card">
                <div className="metric-value">68%</div>
                <div className="metric-label">Profit Margin</div>
              </div>
            </div>
            <div className="charts-grid">
              <div className="chart-card">
                <div className="chart-header">
                  <div className="chart-title">Monthly Revenue Trend</div>
                </div>
                <div className="chart-container">Monthly revenue analytics chart</div>
              </div>
              <div className="chart-card">
                <div className="chart-header">
                  <div className="chart-title">Expense Categories</div>
                </div>
                <div className="chart-container">Expense breakdown pie chart</div>
              </div>
              <div className="chart-card">
                <div className="chart-header">
                  <div className="chart-title">Payment Status Distribution</div>
                </div>
                <div className="chart-container">Payment status analytics</div>
              </div>
              <div className="chart-card">
                <div className="chart-header">
                  <div className="chart-title">Cashbook Performance</div>
                </div>
                <div className="chart-container">Cashbook comparison chart</div>
              </div>
            </div>
          </div>

          {/* Settings Section */}
          <div id="settings" className={`content-section ${activeSection === 'settings' ? 'active' : ''}`}>
            <div className="settings-form">
              <h2>Application Settings</h2>
              <div className="form-group">
                <label className="form-label">Company Name</label>
                <input type="text" className="form-input" defaultValue="CashFlow Manager Inc." placeholder="Enter company name" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Currency</label>
                  <select className="form-select">
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="UGX">UGX (USh)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Date Format</label>
                  <select className="form-select">
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
  <label className="form-label">Time Zone</label>
  <select className="form-select" defaultValue="EAT">
    <option value="UTC">UTC (GMT+0)</option>
    <option value="EAT">East Africa Time (GMT+3)</option>
    <option value="EST">Eastern Standard Time (GMT-5)</option>
    <option value="PST">Pacific Standard Time (GMT-8)</option>
  </select>
</div>
              <div className="form-group">
                <label className="form-label">Email Notifications</label>
                <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input type="checkbox" defaultChecked /> New receipts
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input type="checkbox" defaultChecked /> Overdue invoices
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input type="checkbox" /> Weekly summaries
                  </label>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Backup Settings</label>
                <select className="form-select">
                  <option value="daily">Daily Backup</option>
                  <option value="weekly" selected>Weekly Backup</option>
                  <option value="monthly">Monthly Backup</option>
                  <option value="manual">Manual Only</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                <button className="btn btn-primary" onClick={() => alert('Settings saved successfully!')}>Save Settings</button>
                <button className="btn btn-secondary" onClick={() => confirm('Are you sure you want to reset all settings to default?') && alert('Settings reset to default!')}>Reset to Default</button>
                <button className="btn btn-secondary" onClick={() => alert('Settings exported successfully!')}>Export Settings</button>
              </div>
            </div>
          </div>

          {/* Profile Section */}
          <div id="profile" className={`content-section ${activeSection === 'profile' ? 'active' : ''}`}>
            <div className="profile-card">
              <div className="profile-avatar">JD</div>
              <h2>John Doe</h2>
              <p style={{ color: '#64748b', marginBottom: '16px' }}>Administrator</p>
              <p style={{ color: '#64748b', fontSize: '14px' }}>Member since March 2024</p>
            </div>
            <div className="settings-form">
              <h2>Profile Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">First Name</label>
                  <input type="text" className="form-input" defaultValue="John" placeholder="Enter first name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Last Name</label>
                  <input type="text" className="form-input" defaultValue="Doe" placeholder="Enter last name" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-input" defaultValue="john.doe@example.com" placeholder="Enter email address" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" className="form-input" defaultValue="+256 700 123 456" placeholder="Enter phone number" />
                </div>
                <div className="form-group">
                  <label className="form-label">Position</label>
                  <input type="text" className="form-input" defaultValue="Administrator" placeholder="Enter position" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <textarea className="form-textarea" placeholder="Enter address">Kampala, Uganda</textarea>
              </div>
              <h3>Change Password</h3>
              <div className="form-group">
                <label className="form-label">Current Password</label>
                <input type="password" className="form-input" placeholder="Enter current password" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">New Password</label>
                  <input type="password" className="form-input" placeholder="Enter new password" />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirm Password</label>
                  <input type="password" className="form-input" placeholder="Confirm new password" />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                <button className="btn btn-primary" onClick={() => alert('Profile updated successfully!')}>Update Profile</button>
                <button className="btn btn-secondary" onClick={() => alert('Password changed successfully!')}>Change Password</button>
                <button className="btn btn-danger" onClick={() => confirm('Are you sure you want to deactivate your account? This action cannot be undone.') && alert('Account deactivated!')}>Deactivate Account</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {/* Cashbook Modal */}
      <div id="cashbook-modal" className={`modal ${modal === 'cashbook-modal' ? 'active' : ''}`}>
        <div className="modal-content" style={{ maxWidth: '800px' }}>
          <div className="modal-header">
            <h3 className="modal-title">New Cashbook Entry</h3>
            <button className="modal-close" onClick={closeModal}><FaTimes /></button>
          </div>
          <form id="cashbook-form" onSubmit={handleCashbookSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Entry Type</label>
                <select className="form-select" id="entry-type" required>
                  <option value="">Select entry type</option>
                  <option value="debit">Debit</option>
                  <option value="credit">Credit</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input type="date" className="form-input" id="cashbook-date" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Particulars (Description)</label>
              <textarea className="form-textarea" id="cashbook-particulars" placeholder="Enter transaction details" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Folio</label>
                <input type="text" className="form-input" id="cashbook-folio" placeholder="Enter folio reference" />
              </div>
              <div className="form-group">
                <label className="form-label">Cash Amount</label>
                <input type="number" className="form-input" id="cashbook-cash" placeholder="0.00" step="0.01" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Discount Allowed/Received (Optional)</label>
              <input type="number" className="form-input" id="cashbook-discount" placeholder="0.00" step="0.01" />
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button type="submit" className="btn btn-primary">Create Entry</button>
              <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              <button type="button" className="btn btn-secondary" onClick={() => {
                const data = {
                  id: `CB${(cashbooks.length + 1).toString().padStart(3, '0')}`,
                  date: (document.querySelector('#cashbook-date') as HTMLInputElement)?.value || '',
                  debitParticulars: (document.querySelector('#entry-type') as HTMLSelectElement)?.value === 'debit' ? (document.querySelector('#cashbook-particulars') as HTMLTextAreaElement)?.value : '',
                  creditParticulars: (document.querySelector('#entry-type') as HTMLSelectElement)?.value === 'credit' ? (document.querySelector('#cashbook-particulars') as HTMLTextAreaElement)?.value : '',
                  debitFolio: (document.querySelector('#entry-type') as HTMLSelectElement)?.value === 'debit' ? (document.querySelector('#cashbook-folio') as HTMLInputElement)?.value : '',
                  creditFolio: (document.querySelector('#entry-type') as HTMLSelectElement)?.value === 'credit' ? (document.querySelector('#cashbook-folio') as HTMLInputElement)?.value : '',
                  discountAllowed: (document.querySelector('#entry-type') as HTMLSelectElement)?.value === 'debit' ? parseFloat((document.querySelector('#cashbook-discount') as HTMLInputElement)?.value) || 0 : 0,
                  discountReceived: (document.querySelector('#entry-type') as HTMLSelectElement)?.value === 'credit' ? parseFloat((document.querySelector('#cashbook-discount') as HTMLInputElement)?.value) || 0 : 0,
                  debitCash: (document.querySelector('#entry-type') as HTMLSelectElement)?.value === 'debit' ? parseFloat((document.querySelector('#cashbook-cash') as HTMLInputElement)?.value) || 0 : 0,
                  creditCash: (document.querySelector('#entry-type') as HTMLSelectElement)?.value === 'credit' ? parseFloat((document.querySelector('#cashbook-cash') as HTMLInputElement)?.value) || 0 : 0,
                };
                setViewModalContent(<CashBook entries={[data]} />);
                setViewModalTitle(`Preview Cashbook Entry`);
                openModal('view-modal');
              }}><FaPrint /> Preview</button>
            </div>
          </form>
        </div>
      </div>

      {/* Receipt Modal */}
      <div id="receipt-modal" className={`modal ${modal === 'receipt-modal' ? 'active' : ''}`}>
        <div className="modal-content">
          <div className="modal-header">
            <h3 className="modal-title">New Receipt</h3>
            <button className="modal-close" onClick={closeModal}><FaTimes /></button>
          </div>
          <form id="receipt-form" onSubmit={handleReceiptSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Receipt No.</label>
                <input type="text" className="form-input" id="receipt-no" placeholder="Auto-generated" readOnly />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input type="date" className="form-input" id="receipt-date" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Received with thanks from</label>
              <input type="text" className="form-input" id="receipt-from" placeholder="Enter payer name" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Telephone</label>
                <input type="tel" className="form-input" id="receipt-phone" placeholder="Enter phone number" />
              </div>
              <div className="form-group">
                <label className="form-label">Currency</label>
                <select className="form-select" id="receipt-currency" required>
                  <option value="USD">USD</option>
                  <option value="UGX" selected>UGX (Shillings)</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">The amount of Shillings/USD</label>
              <input type="number" className="form-input" id="receipt-amount" placeholder="0.00" step="0.01" required />
            </div>
            <div className="form-group">
              <label className="form-label">Being payment of</label>
              <textarea className="form-textarea" id="receipt-description" placeholder="Enter description of payment" required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Cash/Cheque No.</label>
                <input type="text" className="form-input" id="receipt-cash-cheque" placeholder="Enter reference" />
              </div>
              <div className="form-group">
                <label className="form-label">Balance</label>
                <input type="number" className="form-input" id="receipt-balance" placeholder="0.00" step="0.01" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button type="submit" className="btn btn-primary">Create Receipt</button>
              <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              <button type="button" className="btn btn-secondary" onClick={() => {
                setViewModalContent(<Receipt />);
                setViewModalTitle('Preview Receipt');
                openModal('view-modal');
              }}><FaPrint /> Preview</button>
            </div>
          </form>
        </div>
      </div>

      {/* Invoice Modal */}
      <div id="invoice-modal" className={`modal ${modal === 'invoice-modal' ? 'active' : ''}`}>
        <div className="modal-content" style={{ maxWidth: '900px' }}>
          <div className="modal-header">
            <h3 className="modal-title">New Invoice</h3>
            <button className="modal-close" onClick={closeModal}><FaTimes /></button>
          </div>
          <form id="invoice-form" onSubmit={handleInvoiceSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Invoice No.</label>
                <input type="text" className="form-input" id="invoice-no" placeholder="Auto-generated" readOnly />
              </div>
              <div className="form-group">
                <label className="form-label">Date</label>
                <input type="date" className="form-input" id="invoice-date" required />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Bill To</label>
              <textarea className="form-textarea" id="invoice-to" placeholder="Enter client name and address" required style={{ minHeight: '80px' }} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Terms</label>
                <input type="text" className="form-input" id="invoice-terms" placeholder="Net 30, etc." />
              </div>
              <div className="form-group">
                <label className="form-label">URA/VAT No.</label>
                <input type="text" className="form-input" id="invoice-ura" placeholder="Enter URA/VAT number" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Invoice Items</label>
              <div id="invoice-items">
                {invoiceItems.map((item, index) => (
                  <div className="invoice-item" key={index}>
                    <div>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Particulars/Description"
                        value={item.description}
                        onChange={(e) => {
                          const updatedItems = [...invoiceItems];
                          updatedItems[index].description = e.target.value;
                          setInvoiceItems(updatedItems);
                        }}
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="Qty"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => calculateInvoiceItem(index, 'quantity', parseInt(e.target.value))}
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="Rate"
                        step="0.01"
                        value={item.rate}
                        onChange={(e) => calculateInvoiceItem(index, 'rate', parseFloat(e.target.value))}
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="Amount"
                        value={item.amount.toFixed(2)}
                        readOnly
                      />
                    </div>
                    <div>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => removeInvoiceItem(index)}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={addInvoiceItem} style={{ marginTop: '8px' }}>
                + Add Item
              </button>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Sub Total</label>
                <input type="number" className="form-input" id="invoice-subtotal" readOnly />
              </div>
              <div className="form-group">
                <label className="form-label">VAT/Tax</label>
                <input
                  type="number"
                  className="form-input"
                  id="invoice-vat"
                  placeholder="0.00"
                  step="0.01"
                  onChange={updateInvoiceTotals}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Total Amount</label>
              <input type="number" className="form-input" id="invoice-total" readOnly style={{ fontWeight: 'bold' }} />
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button type="submit" className="btn btn-primary">Create Invoice</button>
              <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
              <button type="button" className="btn btn-secondary" onClick={() => {
                setViewModalContent(<Invoice />);
                setViewModalTitle('Preview Invoice');
                openModal('view-modal');
              }}><FaPrint /> Preview</button>
            </div>
          </form>
        </div>
      </div>

      {/* View/Print Modal */}
      <div id="view-modal" className={`modal ${modal === 'view-modal' ? 'active' : ''}`}>
        <div className="modal-content" style={{ maxWidth: '900px' }}>
          <div className="modal-header">
            <h3 className="modal-title">{viewModalTitle}</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary btn-sm" onClick={printDocument}><FaPrint /> Print</button>
              <button className="btn btn-secondary btn-sm" onClick={exportDocument}><FaFilePdf /> PDF</button>
              <button className="modal-close" onClick={closeModal}><FaTimes /></button>
            </div>
          </div>
          <div id="view-modal-content" style={{ padding: '20px', background: 'white', border: '1px solid #ddd', minHeight: '400px' }}>
            {viewModalContent}
          </div>
        </div>
      </div>
    </div>
  );
};

// Export and Print functions
const exportData = (type: string, format: string) => {
  alert(`Exporting ${type} data as ${format.toUpperCase()} (Placeholder functionality)`);
};

const printData = (type: string) => {
  const table = document.getElementById(`${type}-table`)?.outerHTML;
  if (table) {
    const printWindow = window.open('', '_blank');
    printWindow?.document.write(`
      <html>
        <head>
          <title>Print ${type}</title>
          <style>
            body { font-family: Arial, sans-serif; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background: #f8fafc; }
          </style>
        </head>
        <body>${table}</body>
      </html>
    `);
    printWindow?.document.close();
    printWindow?.print();
  }
};

export default App;