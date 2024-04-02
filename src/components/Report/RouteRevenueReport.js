// RouteRevenueReport.js

import React, { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
// import Button from '@mui/material/Button'; 
import { Button } from 'react-bootstrap';
import BootstrapButton from 'react-bootstrap/Button';
import * as XLSX from 'xlsx';
import html2pdf from 'html2pdf.js';
import { Global } from '@mui/styled-engine';
import '@emotion/react';  // Make sure this import is present
import styled from '@emotion/styled';  // Make sure this import is present
import '../../styles/Report.css';

// import './App.css';

function RouteRevenueReport() {
  const [merchant, setMerchant] = useState('LLP');
  const [routeName, setRouteName] = useState('SELECT');
  const [tchStatus, setTchStatus] = useState('SELECT');
  const [rejectReason, setRejectReason] = useState('SELECT');
  const [statementConcept, setStatementConcept] = useState('SELECT');
  const [queryDateStart, setQueryDateStart] = useState('');
  const [queryDateEnd, setQueryDateEnd] = useState('');
  // Add more state variables for other filters and form data

  const handleSubmit = () => {
    // Implement the logic for submitting the form data
    console.log('Form submitted');
  };

  const handleClear = () => {
    // Implement the logic for clearing the form data
    setMerchant('LLP');
    setRouteName('SELECT');
    setTchStatus('SELECT');
    setRejectReason('SELECT');
    setStatementConcept('SELECT');
    setQueryDateStart('');
    setQueryDateEnd('');
    // Reset other form data as needed
  };

  // Sample DataGrid columns and rows
  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    { field: 'routeName', headerName: 'Route Name', width: 150 },
    { field: 'totalAmount', headerName: 'Total Amount', width: 150 },
    { field: 'totalTaps', headerName: 'Total Taps', width: 150 },
    { field: 'merchant', headerName: 'Merchant', width: 150 },
  ];

  const rows = [
    { id: 1, routeName: 'F1', totalAmount: 'R800', totalTaps: 83, merchant: 'LLP' },
    { id: 2, routeName: 'F4B', totalAmount: 'R650', totalTaps: 71, merchant: 'LLP' },
    { id: 3, routeName: 'TE4', totalAmount: 'R1 550', totalTaps: 120, merchant: 'LLP' },
    { id: 4, routeName: 'TE5', totalAmount: 'R1 000', totalTaps: 90, merchant: 'LLP' },
    // Add more rows as needed
  ];

  // Calculate total amounts and taps
  const totalAmount = rows.reduce((acc, row) => acc + parseInt(row.totalAmount.replace('R', '').replace(' ', '').replace(',', '')) || 0, 0);
  const totalTaps = rows.reduce((acc, row) => acc + (row.totalTaps || 0), 0);

  // export default function App() {
    const [result, setResult] = useState(null);
  
    // Function to handle download report
    const handleDownloadReport = async (format) => {
      try {
        // Display a confirmation dialog before proceeding
        const isConfirmed = window.confirm(`Do you want to download the report in ${format.toUpperCase()} format?`);
  
        if (!isConfirmed) {
          // User canceled the download
          console.log('Download canceled by user');
          return;
        }
  
        let result;
  
        if (format === 'excel') {
          const workbook = XLSX.utils.book_new();
          const sheetData = rows.map(({ id, routeName, totalAmount, totalTaps, merchant }) => ({
            ID: id,
            'Route Name': routeName,
            'Total Amount': totalAmount,
            'Total Taps': totalTaps,
            Merchant: merchant,
          }));
  
          const worksheet = XLSX.utils.json_to_sheet(sheetData);
          XLSX.utils.book_append_sheet(workbook, worksheet, 'Route Report');
  
          const blob = XLSX.write(workbook, { bookType: 'xlsx', type: 'blob' });
          result = blob;
        } else if (format === 'pdf') {
          const pdfOptions = {
            margin: 10,
            filename: 'Route_Report.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          };
  
          const content = document.getElementById('report-content');
          const pdfBlob = await html2pdf().from(content).set(pdfOptions).outputPdf();
  
          result = pdfBlob;
        }
  
        setResult(result);
  
        // Log success message or perform any other actions
        console.log(`Report downloaded successfully in ${format.toUpperCase()} format`);
      } catch (error) {
        console.error(`Error downloading report: ${error.message}`);
      }
    };
  

  return (

    <div className="App">
      <header className="App-header">
      <h1>Route Revenue Report</h1>
      </header>

      <div className="main-content">
        <div className="filters">
          <div>
          <label htmlFor="merchant">MERCHANT</label>
          <select id="merchant" value={merchant} onChange={(e) => setMerchant(e.target.value)}>
            <option value="LLP">LLP</option>
            <option value="LLP">AREYENG</option>
            <option value="LLP">TSHWANE</option>
            <option value="LLP">REA VAYA</option>
            {/* Add more options for other merchants */}
          </select>
          </div>

          <div>
          <label htmlFor="routeName">ROUTE NAME</label>
          <select id="routeName" value={routeName} onChange={(e) => setRouteName(e.target.value)}>
            <option value="SELECT">SELECT</option>
            {/* Add more options for route names */}
          </select>
          </div>
          

          <div>
          <label htmlFor="tchStatus">TCH STATUS</label>
          <select id="tchStatus" value={tchStatus} onChange={(e) => setTchStatus(e.target.value)}>
            <option value="SELECT">SELECT</option>
            {/* Add more options for TCH status */}
          </select>
          </div>

          <div>
          <label htmlFor="rejectReason">REJECT REASON</label>
          <select id="rejectReason" value={rejectReason} onChange={(e) => setRejectReason(e.target.value)}>
            <option value="SELECT">SELECT</option>
            {/* Add more options for reject reasons */}
          </select>
          </div>

          <div>
          <label htmlFor="statementConcept">STATEMENT CONCEPT</label>
          <select
            id="statementConcept"
            value={statementConcept}
            onChange={(e) => setStatementConcept(e.target.value)}
          >
            <option value="SELECT">SELECT</option>
            {/* Add more options for statement concepts */}
          </select>
          </div>

          <div>
          <label htmlFor="queryDateStart">QUERY DATE (Start)</label>
          <input
            type="date"
            id="queryDateStart"
            value={queryDateStart}
            onChange={(e) => setQueryDateStart(e.target.value)}
          />
          </div>
          <div>
          <label htmlFor="queryDateEnd">(End)</label>
          <input
            type="date"
            id="queryDateEnd"
            value={queryDateEnd}
            onChange={(e) => setQueryDateEnd(e.target.value)}
          />
          </div>
          
        </div>
        
        <div className="button-bar">
          <button onClick={handleSubmit}>SUBMIT</button>
          <button onClick={handleClear}>CLEAR</button>
        </div>
        <br />
        <div className="datagrid">
          {/* Implement the DataGrid component here */}
          <DataGrid rows={rows} columns={columns} pageSize={5} checkboxSelection />
        </div>

        {/* Labels for Totals */}
        <div className="totals">
          <label htmlFor="totalAmount">Total Amount:</label>
          <span id="totalAmount">{`R${totalAmount}`}</span>

          {/* <label htmlFor="totalTaps">Total Taps:</label> */}
          <span id="totalTaps">{totalTaps}</span>
        </div>

        <div className="button-download">
          <Button variant="contained" color="primary" onClick={() => handleDownloadReport('excel')}>DOWNLOAD EXCEL</Button>
          <Button variant="contained" color="primary" onClick={() => handleDownloadReport('pdf')}>DOWNLOAD PDF</Button>
          {result && <p>Result: {result}</p>}
        </div>

      </div>
    </div>
  );
}

export default RouteRevenueReport;
