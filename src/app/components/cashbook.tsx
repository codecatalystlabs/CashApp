"use client";

import React from 'react';
import { Phone, MapPin, Mail, Globe } from 'react-feather';

interface CashBookEntry {
  id: string;
  debitParticulars?: string;
  debitFolio?: string;
  discountAllowed?: number;
  debitCash?: number;
  date?: string;
  creditParticulars?: string;
  creditFolio?: string;
  discountReceived?: number;
  creditCash?: number;
}

interface CashBookProps {
  pageNumber?: string;
  entries?: CashBookEntry[];
}

const CashBook: React.FC<CashBookProps> = ({ 
  pageNumber = "001", 
  entries = [] 
}) => {
  // Generate empty rows to fill the table
  const generateEmptyRows = (count: number) => {
    return Array.from({ length: count }, (_, index) => (
      <tr key={`empty-${index}`} className="empty-row">
        <td className="border border-black p-2"></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>
    ));
  };

  const totalRows = 15;
  const emptyRowsNeeded = Math.max(0, totalRows - entries.length);

  return (
    <div className="font-arial mx-5 my-5 bg-gray-100">
      <div className="cashbook-container bg-white max-w-4xl mx-auto p-5">
        {/* Header */}
        <div className="header flex justify-between items-start">
          <div style={{ marginTop: '-19px' }}> 
            <div className="flex items-center">
              <img 
                src="/assets/images/logo.png" 
                alt="Code Catalyst Labs Logo" 
                className="rounded" 
                style={{ width: '160px', height: '80px', padding: '0.5rem 0.75rem' }} 
              />
              <div className="page-number text-orange-600 font-bold text-lg ml-5">
                {pageNumber}
              </div>
            </div>
            <p className="uppercase text-black font-bold text-xs mt-1 whitespace-nowrap">BUILDING TOMORROW'S SOLUTIONS TODAY</p>
          </div>
          
          <div className="title-section text-center flex-1 mx-5">
            <div className="title text-xl font-bold text-white bg-black p-2 mb-1 max-w-[140px] mx-auto">
              CASH BOOK
            </div>
            <div className="subtitle text-xs text-black leading-tight">
              <span style={{ color: '#2563eb', fontStyle: 'italic' }}>Computer</span> <span style={{ color: '#2563eb', fontStyle: 'italic' }}>Systems</span>,<span style={{ color: '#2563eb', fontStyle: 'italic' }}>Development</span>,<span style={{ color: '#2563eb', fontStyle: 'italic' }}>Management</span>,<span style={{ color: '#2563eb', fontStyle: 'italic' }}>Maintenance</span>,<br />
              <span style={{ color: '#2563eb', fontStyle: 'italic' }}>Administration</span> <span style={{ color: '#2563eb', fontStyle: 'italic' }}>And</span> <span style={{ color: '#2563eb', fontStyle: 'italic' }}>Consultative</span> <span style={{ color: '#2563eb', fontStyle: 'italic' }}>Support</span>
            </div>
          </div>
          
          <div className="contact-info text-[10px] text-black text-left leading-tight font-bold whitespace-nowrap">
            <div className="flex items-center mb-3"><div className="contact-icon"><Phone size={12} color="#fff" /></div> +256 773 878452 +256 751281479</div>
            <div className="flex items-center mb-3"><div className="contact-icon"><MapPin size={12} color="#fff" /></div> Mug One House,Kanjokya Street Plot 32</div>
            <div className="flex items-center"><div className="contact-icon"><Mail size={12} color="#fff" /></div> info@codecatalystlabsug.com</div>
          </div>
        </div>
        
        {/* Table */}
        <div className="table-container overflow-x-auto mt-5">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr>
                <th 
                  colSpan={5} 
                  className="debit-section bg-gray-100 border border-black p-2 text-center font-bold text-xs text-black"
                  style={{ borderRight: '2px solid #333' }}
                >
                  DEBIT
                </th>
                <th 
                  colSpan={5} 
                  className="credit-section bg-gray-200 border border-black p-2 text-center font-bold text-xs text-black"
                >
                  CREDIT
                </th>
              </tr>
              <tr>
                <th className="date-col w-20 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  DATE
                </th>
                <th className="particulars-col w-1/4 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  PARTICULARS
                </th>
                <th className="folio-col w-16 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  FOLIO
                </th>
                <th className="amount-col w-24 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  DISCOUNT ALLOWED
                </th>
                <th 
                  className="amount-col w-24 border border-black p-2 bg-gray-100 font-bold text-xs text-black"
                  style={{ borderRight: '2px solid #333' }}
                >
                  CASH
                </th>
                <th className="date-col w-20 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  DATE
                </th>
                <th className="particulars-col w-1/4 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  PARTICULARS
                </th>
                <th className="folio-col w-16 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  FOLIO
                </th>
                <th className="amount-col w-24 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  DISCOUNT RECEIVED
                </th>
                <th className="amount-col w-24 border border-black p-2 bg-gray-100 font-bold text-xs text-black">
                  CASH
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Render actual entries */}
              {entries.map((entry) => (
                <tr key={entry.id} className="h-10">
                  <td className="border border-black p-2 text-center">
                    {entry.date || ''}
                  </td>
                  <td className="border border-black p-2 text-center">
                    {entry.debitParticulars || ''}
                  </td>
                  <td className="border border-black p-2 text-center">
                    {entry.debitFolio || ''}
                  </td>
                  <td className="border border-black p-2 text-center">
                    {entry.discountAllowed ? entry.discountAllowed.toFixed(2) : ''}
                  </td>
                  <td 
                    className="border border-black p-2 text-center"
                    style={{ borderRight: '4px solid #333' }}
                  >
                    {entry.debitCash ? entry.debitCash.toFixed(2) : ''}
                  </td>
                  <td className="border border-black p-2 text-center">
                    {entry.date || ''}
                  </td>
                  <td className="border border-black p-2 text-center">
                    {entry.creditParticulars || ''}
                  </td>
                  <td className="border border-black p-2 text-center">
                    {entry.creditFolio || ''}
                  </td>
                  <td className="border border-black p-2 text-center">
                    {entry.discountReceived ? entry.discountReceived.toFixed(2) : ''}
                  </td>
                  <td className="border border-black p-2 text-center">
                    {entry.creditCash ? entry.creditCash.toFixed(2) : ''}
                  </td>
                </tr>
              ))}
              
              {/* Empty rows */}
              {generateEmptyRows(emptyRowsNeeded).map((row, index) => (
                <tr key={`empty-${index}`} className="h-10">
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td 
                    className="border border-black p-2"
                    style={{ borderRight: '2px solid #333' }}
                  ></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                  <td className="border border-black p-2"></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .font-arial {
          font-family: Arial, sans-serif;
        }
        .empty-row {
          height: 40px;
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
        .subtitle span {
          color: #2563eb;
          font-style: italic;
        }
        .cashbook-container {
          padding: 20px;
        }
        .header {
          padding: 20px;
        }
        .contact-info div {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 10px; /* Increased vertical spacing */
        }
        .contact-info div:last-child {
          margin-bottom: 0; /* Remove margin from the last item */
        }
      `}</style>
    </div>
  );
};

export default CashBook;