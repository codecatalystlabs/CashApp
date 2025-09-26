"use client";

import React from 'react';
import { Phone, MapPin, Mail } from 'react-feather';

const Invoice: React.FC = () => {
  return (
    <>
      <style jsx>{`
        .header {
          display: flex;
          align-items: flex-start;
          margin-bottom: 20px;
          border-bottom: 2px solid #333;
          padding: 20px;
        }
        
        .logo-section {
          margin-right: 20px;
        }
        
        .page-number {
          font-size: 18px;
          color: #f97316;
          font-weight: bold;
          margin-left: 20px;
        }
        
        .uppercase {
          text-transform: uppercase;
          font-size: 12px;
          color: #000;
          font-weight: bold;
          margin-top: 5px;
        }
        
        .title-section {
          flex: 1;
          text-align: center;
        }
        
        .title {
          font-size: 20px;
          font-weight: bold;
          color: #fff;
          background-color: #000;
          padding: 5px;
          margin-bottom: 5px;
          max-width: 140px;
          margin-left: auto;
          margin-right: auto;
        }
        
        .subtitle {
          font-size: 12px;
          color: #000;
          line-height: 1.2;
        }
        
        .subtitle span {
          color: #2563eb;
          font-style: italic;
        }
        
        .contact-info {
          font-size: 10px;
          color: #000;
          text-align: left;
          line-height: 1.2;
          font-weight: bold;
        }
        
        .contact-info div {
          margin-bottom: 5px; /* Reduced vertical space */
        }
        
        .contact-icon {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 5px;
        }
        
        .contact-icon svg {
          color: #fff;
          width: 12px;
          height: 12px;
        }
        
        .invoice-details {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
          padding: 0 20px;
        }
        
        .invoice-number {
          font-size: 18px;
          color: #666;
        }
        
        .invoice-type {
          background-color: #666;
          color: white;
          padding: 5px 15px;
          font-size: 12px;
        }
        
        .client-form-section {
          display: flex;
          gap: 20px;
          align-items: flex-start;
          margin-bottom: 20px;
          padding: 0 20px;
        }
        
        .client-section {
          flex: 1;
          max-width: 400px;
        }
        
        .client-box {
          border: 2px solid #333;
          padding: 15px;
          height: 84px;
        }
        
        .client-label {
          font-size: 12px;
          color: #666;
          margin-bottom: 5px;
        }
        
        .form-fields {
          flex-shrink: 0;
          margin-left: auto;
        }
        
        .fields-table {
          border-collapse: collapse;
        }
        
        .fields-table td {
          border: 1px solid #333;
          padding: 5px 8px;
          vertical-align: middle;
        }
        
        .field-label {
          font-size: 11px;
          color: #666;
          background-color: #f5f5f5;
          width: 100px;
        }
        
        .field-input {
          border: none;
          padding: 3px;
          width: 120px;
          height: 16px;
          background: transparent;
        }
        
        .items-table, .totals-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
        }
        
        .items-table th, .totals-table th {
          background-color: #ddd;
          border: 1px solid #333;
          padding: 8px;
          text-align: left;
          font-size: 12px;
          font-weight: bold;
          color: #000;
        }
        
        .items-table td, .totals-table td {
          border: 1px solid #333;
          padding: 8px;
          height: 25px;
        }
        
        .particulars-col { width: 50%; }
        .qty-col { width: 15%; }
        .rate-col { width: 15%; }
        .amount-col { width: 20%; }

        .totals-row td:first-child {
          border-left: 1px solid #333;
        }
        
        .payment-terms {
          text-align: center;
          font-size: 11px;
          color: #666;
          margin-bottom: 20px;
          padding: 0 20px;
        }
        
        .amount-words {
          margin-bottom: 20px;
          padding: 0 20px;
        }
        
        .amount-words-label {
          font-size: 12px;
          color: #666;
          margin-bottom: 5px;
        }
        
        .words-line {
          border-bottom: 1px dotted #666;
          height: 20px;
          margin-bottom: 5px;
        }
      `}</style>
      <div className="header p-5">
        <div className="logo-section">
          <div style={{ marginTop: '-19px' }}>
            <div className="flex items-center">
              <img 
                src="/assets/images/logo.png" 
                alt="Code Catalyst Labs Logo" 
                className="rounded" 
                style={{ width: '160px', height: '80px', padding: '0.5rem 0.75rem' }} 
              />
              <div className="page-number ml-5">001</div>
            </div>
            <p className="uppercase mt-1">BUILDING TOMORROW'S SOLUTIONS TODAY</p>
          </div>
        </div>
        <div className="title-section mx-5">
          <div className="title">INVOICE</div>
          <div className="subtitle">
            <span>Computer</span> <span>Systems</span>,<span>Development</span>,<span>Management</span>,<span>Maintenance</span>,<br />
            <span>Administration</span> <span>And</span> <span>Consultative</span> <span>Support</span>
          </div>
        </div>
        <div className="contact-info">
          <div className="flex items-center"><div className="contact-icon"><Phone size={12} color="#fff" /></div> +256 773 878452 +256 751281479</div>
          <div className="flex items-center"><div className="contact-icon"><MapPin size={12} color="#fff" /></div> Mug One House,Kanjokya Street Plot 32</div>
          <div className="flex items-center"><div className="contact-icon"><Mail size={12} color="#fff" /></div> info@codecatalystlabsug.com</div>
        </div>
      </div>

      <div className="client-form-section">
        <div className="client-section">
          <div className="client-label">M/S:</div>
          <div className="client-box"></div>
        </div>

        <div className="form-fields">
          <table className="fields-table">
            <tbody>
              <tr>
                <td className="field-label">Date:</td>
                <td><input type="text" className="field-input" /></td>
              </tr>
              <tr>
                <td className="field-label">Delivery Date No:</td>
                <td><input type="text" className="field-input" /></td>
              </tr>
              <tr>
                <td className="field-label">L.P.O/L.S.O No:</td>
                <td><input type="text" className="field-input" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <table className="items-table">
        <thead>
          <tr>
            <th className="particulars-col">PARTICULARS</th>
            <th className="qty-col">QTY</th>
            <th className="rate-col">RATE</th>
            <th className="amount-col">AMOUNT</th>
          </tr>
        </thead>
        <tbody>
          {[...Array(18)].map((_, index) => (
            <tr key={index}>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>

      <table className="totals-table">
        <tbody>
          <tr className="totals-row">
            <td className="particulars-col" style={{ textAlign: 'left', fontSize: '11px', color: '#666', borderLeft: '1px solid #333' }}>E&OE</td>
            <td className="qty-col" style={{ textAlign: 'center', fontSize: '11px', color: '#666', fontWeight: 'bold' }}>TOTAL</td>
            <td className="rate-col" style={{ textAlign: 'center', fontSize: '11px', color: '#666', fontWeight: 'bold' }}>SHS/USD</td>
            <td className="amount-col"></td>
          </tr>
        </tbody>
      </table>

      <div className="payment-terms">Accounts are due on demand</div>

      <div className="amount-words">
        <div className="amount-words-label">AMOUNT IN WORDS</div>
        <div className="words-line"></div>
        <div className="words-line"></div>
        <div className="words-line"></div>
      </div>
    </>
  );
};

export default Invoice;