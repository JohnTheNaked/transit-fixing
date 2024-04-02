// ConsumptionReport.js

// import React from 'react';

import React, { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Button from '@mui/material/Button'; 
import * as XLSX from 'xlsx';
import html2pdf from 'html2pdf.js';
import { Global } from '@mui/styled-engine';
import '@emotion/react';  // Make sure this import is present
import styled from '@emotion/styled';  // Make sure this import is present
import '../../styles/Report.css';

// import './App.css';

function ConsumptionReport() {
  const [merchant, setMerchant] = useState('LLP');
  const [routeName, setRouteName] = useState('SELECT');
  const [cardNumber, setCardNumber] = useState('SELECT');
  const [busNo, setBusNo] = useState('SELECT');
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
    setCardNumber('SELECT');
    setBusNo('SELECT');
    setRejectReason('SELECT');
    setTchStatus('SELECT');
    setStatementConcept('SELECT');
    setQueryDateStart('');
    setQueryDateEnd('');
    // Reset other form data as needed
  };

  // Sample DataGrid columns and rows
  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
  { field: 'merchant', headerName: 'MERCHANT', width: 150 },
  { field: 'routeName', headerName: 'ROUTE NAME', width: 150 },
  { field: 'busNumber', headerName: 'BUS NUMBER', width: 150 },
  { field: 'cardNumber', headerName: 'CARD NUMBER', width: 150 },
  { field: 'deviceID', headerName: 'DEVICE ID', width: 150 },
  { field: 'amountBeforeTransaction', headerName: 'AMOUNT BEFORE TRANSACTION', width: 150 },
  { field: 'receivable', headerName: 'RECEIVABLE', width: 150 },
  { field: 'actualAmount', headerName: 'ACTUAL AMOUNT', width: 150 },
  { field: 'date', headerName: 'DATE', width: 150 },
  { field: 'time', headerName: 'TIME', width: 150 },
  { field: 'receivingTime', headerName: 'RECEIVING TIME', width: 150 },
  { field: 'station', headerName: 'STATION', width: 150 },
  { field: 'merchantOrderNumber', headerName: 'MERCHANT ORDER NUMBER', width: 150 },
  { field: 'reasonForRefusal', headerName: 'REASON FOR REFUSAL', width: 150 },
  { field: 'transStatus', headerName: 'TRANS STATUS', width: 150 },

  ];

  const rows = [
    { id: 1, merchant: 'LLP', routeName: 'F1', busNumber: '001', cardNumber: '12', deviceID: '5', amountBeforeTransaction: 'R300', receivable: '', actualAmount: '', date: '', time: '', receivingTime: '', station: '', merchantOrderNumber: '', reasonForRefusal: '', transStatus: '' },
  { id: 2, merchant: 'LLP', routeName: 'F1', busNumber: '002', cardNumber: '9', deviceID: '8', amountBeforeTransaction: 'R230', receivable: '', actualAmount: '', date: '', time: '', receivingTime: '', station: '', merchantOrderNumber: '', reasonForRefusal: '', transStatus: '' },
  { id: 3, merchant: 'LLP', routeName: 'F4B', busNumber: '003', cardNumber: '8', deviceID: '3', amountBeforeTransaction: 'R150', receivable: '', actualAmount: '', date: '', time: '', receivingTime: '', station: '', merchantOrderNumber: '', reasonForRefusal: '', transStatus: '' },
  { id: 4, merchant: 'LLP', routeName: 'TE4', busNumber: '004', cardNumber: '11', deviceID: '10', amountBeforeTransaction: 'R100', receivable: '', actualAmount: '', date: '', time: '', receivingTime: '', station: '', merchantOrderNumber: '', reasonForRefusal: '', transStatus: '' },
  { id: 5, merchant: 'LLP', routeName: 'TE4', busNumber: '005', cardNumber: '2', deviceID: '4', amountBeforeTransaction: 'R60', receivable: '', actualAmount: '', date: '', time: '', receivingTime: '', station: '', merchantOrderNumber: '', reasonForRefusal: '', transStatus: '' },
  { id: 6, merchant: 'LLP', routeName: 'TE5', busNumber: '006', cardNumber: '0', deviceID: '0', amountBeforeTransaction: 'R00', receivable: '', actualAmount: '', date: '', time: '', receivingTime: '', station: '', merchantOrderNumber: '', reasonForRefusal: '', transStatus: '' },
  { id: 7, merchant: 'LLP', routeName: 'F4B', busNumber: '007', cardNumber: '11', deviceID: '20', amountBeforeTransaction: 'R130', receivable: '', actualAmount: '', date: '', time: '', receivingTime: '', station: '', merchantOrderNumber: '', reasonForRefusal: '', transStatus: '' },
    // Add more rows as needed
  ];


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
      <h1>Consumption Report</h1>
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
            <option value="SELECT">F1</option>
            <option value="SELECT">TE4</option>
            <option value="SELECT">TE5</option>
            <option value="SELECT">F4B</option>
            {/* Add more options for route names */}
          </select>
          </div>

          <div>
          <label htmlFor="cardNumber">CARD NUMBER</label>
          <select id="cardNumber" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)}>
            <option value="SELECT"> </option>
            <option value="SELECT"> </option>
            <option value="SELECT"> </option>
            <option value="SELECT"> </option>
            {/* Add more options for card number  */}
          </select>
          </div>

          <div>
          <label htmlFor="busNo">BUS NO</label>
          <select id="busNo" value={busNo} onChange={(e) => setBusNo(e.target.value)}>
            <option value="SELECT">001</option>
            <option value="SELECT">014</option>
            <option value="SELECT">015</option>
            {/* Add more options for bus no */}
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

        <div className="button-download">
          <Button variant="contained" color="primary" onClick={() => handleDownloadReport('excel')}>DOWNLOAD EXCEL</Button>
          <Button variant="contained" color="primary" onClick={() => handleDownloadReport('pdf')}>DOWNLOAD PDF</Button>
          {result && <p>Result: {result}</p>}
        </div>

      </div>
    </div>
  );
}

export default ConsumptionReport;

