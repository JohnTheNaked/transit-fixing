import React from 'react';
import { Link, useRoutes } from 'react-router-dom';
import '../../styles/Dashboard.css';
import RouteRevenueReport from '../../components/Report/RouteRevenueReport';
import ConsumptionReport from '../../components/Report/ConsumptionReport';
import logoImage from '../../img/system_logo.png';

import { Sidebar } from 'flowbite-react';
import { HiArrowSmRight, HiChartPie, HiInbox, HiShoppingBag, HiTable, HiUser } from 'react-icons/hi';

import LoginPage from './LoginPage';
import RegistrationPage from './RegistrationPage'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faArrowRight, faTimes, faHome, faSearch } from '@fortawesome/free-solid-svg-icons';
import Chart from "chart.js/auto";
import { Pie } from "react-chartjs-2";
import { Bar } from "react-chartjs-2";

import { useEffect, useState } from 'react';

const labels = ["BUS 009", "BUS 021", "BUS 012", "BUS 41"];
const data = {
labels: labels,
datasets: [
  {
  label: "Report",
  backgroundColor: ['#6A6E73', '#003737','#4CB140','#7CC674' ],
  borderColor: "rgb(204,204,204)",
  hoverBackgroundColor: ['#6A6E73', '#003737','#4CB140','#7CC674'],
  data: [180000, 100000, 500000, 200000],
  },
 ],
};

const doubleBarChartData = {
  labels: labels,
  datasets: [
    {
      label: "Bar Set 1",
      backgroundColor: '#3498db',
      borderColor: "rgb(204, 204, 204)",
      hoverBackgroundColor: '#2980b9',
      data: [150000, 200000, 300000, 250000],
    },
    {
      label: "Bar Set 2",
      backgroundColor: '#2ecc71',
      borderColor: "rgb(204, 204, 204)",
      hoverBackgroundColor: '#27ae60',
      data: [120000, 180000, 250000, 180000],
    },
  ],
};

const Dashboard = () => {

  const routeElement = useRoutes([
    // Define your routes here
    { path: '/components/Report/RouteRevenueReport', element: <RouteRevenueReport /> },
    { path: '/components/Report/ConsumptionReport', element: <ConsumptionReport /> },
    // Add more routes as needed
  ]);


  return (
    <div className="dashboard-container">
      <aside className="dashboard-menu">
        <div className="logo-img">
          <img src={logoImage} alt="Logo" className="system_logo" />
        </div>

<Sidebar aria-label="Sidebar with multi-level dropdown example">
      <Sidebar.Items>
        <Sidebar.ItemGroup>
          <Sidebar.Item href="#" icon={HiChartPie}>
            Dashboard
          </Sidebar.Item>
          <Sidebar.Collapse icon={HiShoppingBag} label="Reports">
            <Sidebar.Item href="/RouteRevenueReport">Route Revenue Report</Sidebar.Item>
            <Sidebar.Item href="#">Merchant Report</Sidebar.Item>
            <Sidebar.Item href="#">Bus Revenue Report</Sidebar.Item>
            <Sidebar.Item href="/ConsumptionReport">Consumption Report</Sidebar.Item>
          </Sidebar.Collapse>
          <Sidebar.Collapse icon={HiInbox} label="Route Management">
            <Sidebar.Item href="#" icon={HiInbox}>Create Route</Sidebar.Item>
            <Sidebar.Item href="#" icon={HiInbox}>List Route</Sidebar.Item>
          </Sidebar.Collapse>  
          <Sidebar.Item href="#" icon={HiUser}>
            Users
          </Sidebar.Item>
          <Sidebar.Item href="#" icon={HiShoppingBag}>
            About Us
          </Sidebar.Item>
          <Sidebar.Item href="/login" icon={HiArrowSmRight}>
            Sign In
          </Sidebar.Item>
          <Sidebar.Item href="Register" icon={HiTable}>
            Sign Up
          </Sidebar.Item>
        </Sidebar.ItemGroup>
      </Sidebar.Items>
    </Sidebar>

      </aside>

      <div className="dashboard-content">
        <h2>Welcome to the TNS Transit Web!</h2>

        <nav className="navigation-bar">
          <div className="navigation-icons">
            <FontAwesomeIcon icon={faArrowLeft} className="icon" />
            <FontAwesomeIcon icon={faArrowRight} className="icon" />
            <FontAwesomeIcon icon={faTimes} className="icon" />
            <FontAwesomeIcon icon={faHome} className="icon" />

            {/* <div className="search-bar"> */}
              <input type="text" placeholder="Search..." className="search-input" />
                <FontAwesomeIcon icon={faSearch} className="search-icon" />
            {/* </div> */}
          </div>
        </nav>

        <div className="main-content">
          {/* Your modified visualization based on the provided JSON mockup */}
          <div className="browser-window">
            {/* Add the charts according to the mockup */}
            {/* For example, add a chart component here */}
            
            <div className="chart-container">
              <Pie data={data} />
            </div>
            <br/><br/>
            <div className="chart-container">
              <Bar data={doubleBarChartData} />
            </div>

          </div>
          {/* Add other elements as needed */}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
