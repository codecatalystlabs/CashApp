"use client";

import React from 'react';
import { Phone, MapPin, Mail } from 'react-feather';

const Receipt: React.FC = () => {
  return (
    <div className="font-arial mx-5 my-5 bg-gray-100 p-5" style={{ boxShadow: '0 0 10px rgba(0,0,0,0.1)', backgroundColor: 'white' }}>
      <div className="header flex justify-between items-start">
        <div className="logo-section text-center">
          <div style={{ marginTop: '-19px' }}>
            <div className="flex items-center justify-center">
              <img 
                src="/assets/images/logo.png" 
                alt="Code Catalyst Labs Logo" 
                className="rounded" 
                style={{ width: '160px', height: '80px', padding: '0.5rem 0.75rem' }} 
              />
              <div className="page-number ml-5" style={{ fontSize: '18px', color: '#f97316', fontWeight: 'bold' }}></div>
            </div>
            <p className="uppercase mt-1" style={{ textTransform: 'uppercase', fontSize: '12px', color: '#000', fontWeight: 'bold', marginTop: '5px' }}>
              <strong>BUILDING TOMORROW'S SOLUTIONS TODAY</strong>
            </p>
            <div className="services text-center" style={{ fontSize: '11px', color: '#4169E1', fontStyle: 'italic', marginTop: '10px' }}>
              <span>Computer</span> <span>Systems</span>, <span>Development</span>, <span>Management</span>, <span>Maintenance</span>,<br />
              <span>Administration</span> <span>And</span> <span>Consultative</span> <span>Support</span>
            </div>
          </div>
        </div>
        <div className="contact-info text-right text-[11px] text-[#666] leading-tight font-bold whitespace-nowrap">
          <div className="flex items-center mb-3"><div className="contact-icon rounded-full"><Phone size={12} color="#fff" /></div> +256 773 078969 +256 703261162</div>
          <div className="flex items-center mb-3"><div className="contact-icon rounded-full"><MapPin size={12} color="#fff" /></div> Mug One House, Kanjokya Street, Plot 32</div>
          <div className="flex items-center"><div className="contact-icon rounded-full"><Mail size={12} color="#fff" /></div> info@codecatalystug.com</div>
        </div>
      </div>

      <div className="receipt-header flex justify-center items-center gap-6 mt-6">
        <div className="receipt-field flex" style={{ border: '2px solid #333', overflow: 'hidden' }}>
          <div className="field-label" style={{ backgroundColor: '#666', color: 'white', padding: '10px 15px', fontSize: '12px', fontWeight: 'bold', minWidth: '50px', textAlign: 'center', borderRight: '2px solid #333' }}>
            No.
          </div>
          <div className="field-input" style={{ padding: '10px 15px', minWidth: '100px', textAlign: 'center', background: 'white', border: 'none', flex: 1 }}><span style={{ color: '#ff6600', fontWeight: 'bold' }}>001</span></div>
        </div>
        <div className="receipt-label" style={{ backgroundColor: '#666', color: 'white', padding: '10px 25px', fontSize: '14px', fontWeight: 'bold', borderRadius: '5px' }}>
          RECEIPT
        </div>
        <div className="receipt-field flex" style={{ border: '2px solid #333', overflow: 'hidden' }}>
          <div className="field-label" style={{ backgroundColor: '#666', color: 'white', padding: '10px 15px', fontSize: '12px', fontWeight: 'bold', minWidth: '50px', textAlign: 'center', borderRight: '2px solid #333' }}>
            Date
          </div>
          <div className="field-input" style={{ padding: '10px 15px', minWidth: '100px', textAlign: 'center', background: 'white', border: 'none', flex: 1 }}></div>
        </div>
      </div>

      <div className="form-section mt-5">
        <div className="form-row flex items-center mb-4" style={{ fontSize: '12px', color: '#666' }}>
          <div className="form-label" style={{ minWidth: '200px', marginRight: '10px' }}>Received with thanks from</div>
          <input type="text" className="form-input" style={{ flex: 1, border: 'none', borderBottom: '1px solid #333', padding: '5px 0', background: 'transparent', fontSize: '12px' }} />
          <div style={{ marginLeft: '20px', marginRight: '10px' }}>Telephone</div>
          <input type="text" className="form-input" style={{ maxWidth: '150px', border: 'none', borderBottom: '1px solid #333', padding: '5px 0', background: 'transparent', fontSize: '12px' }} />
        </div>

        <div className="form-row flex items-center mb-4" style={{ fontSize: '12px', color: '#666' }}>
          <div className="form-label" style={{ minWidth: '200px', marginRight: '10px' }}>The amount of Shillings Shs/USD</div>
          <input type="text" className="form-input" style={{ flex: 1, border: 'none', borderBottom: '1px solid #333', padding: '5px 0', background: 'transparent', fontSize: '12px' }} />
        </div>

        <div className="form-row flex items-center mb-6" style={{ fontSize: '12px', color: '#666' }}>
          <div className="form-label" style={{ minWidth: '200px', marginRight: '10px' }}>Being payment of</div>
          <input type="text" className="form-input" style={{ flex: 1, border: 'none', borderBottom: '1px solid #333', padding: '5px 0', background: 'transparent', fontSize: '12px' }} />
        </div>

        <div className="split-row flex gap-6 mb-4" style={{ fontSize: '12px', color: '#666' }}>
          <div className="split-item flex items-center">
            <div className="split-label" style={{ marginRight: '10px', minWidth: '100px' }}>Cash/Cheque No.</div>
            <input type="text" className="split-input" style={{ border: 'none', borderBottom: '1px solid #333', padding: '5px 0', background: 'transparent', fontSize: '12px', width: '150px' }} />
          </div>
          <div className="split-item flex items-center">
            <div className="split-label" style={{ marginRight: '10px', minWidth: '100px' }}>Balance:</div>
            <input type="text" className="split-input" style={{ border: 'none', borderBottom: '1px solid #333', padding: '5px 0', background: 'transparent', fontSize: '12px', width: '150px' }} />
          </div>
        </div>
      </div>

      <div className="footer-section flex justify-between items-end mt-10">
        <div>
          <div className="amount-section flex items-center mb-6 gap-5">
            <div className="amount-label" style={{ fontSize: '14px', color: '#666', fontWeight: 'bold' }}>SHS/USD</div>
            <div className="amount-box" style={{ border: '2px solid #333', padding: '15px 25px', minWidth: '150px', textAlign: 'center', background: '#f9f9f9' }}></div>
          </div>
          <div className="with-thanks" style={{ fontSize: '14px', color: '#666', fontStyle: 'italic' }}>With thanks</div>
        </div>

        <div className="signature-area text-right">
          <div className="signature-label" style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>Signature:</div>
          <div className="signature-line" style={{ borderBottom: '1px solid #333', width: '200px', height: '30px', marginBottom: '5px' }}></div>
          <div className="company-name" style={{ fontSize: '10px', color: '#666' }}>for; CODE CATALYST LABS</div>
        </div>
      </div>

      <style jsx>{`
        .font-arial {
          font-family: Arial, sans-serif;
        }
        .header {
          margin-bottom: 20px;
          border-bottom: 2px solid #333;
          padding-bottom: 15px;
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
        .services {
          text-align: center;
        }
        .form-input:focus {
          outline: none;
          border-bottom: 2px solid #666;
        }
        .logo-section {
          text-align: center;
        }
      `}</style>
    </div>
  );
};

export default Receipt;