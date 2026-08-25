export type MetricItem = {
  label: string;
  value: string;
  trend: string;
  prefix?: string;
  suffix?: string;
  isPositive?: boolean;
};

export type DemoPreset = {
  id: string;
  label: string;
  serviceName: string;
  chartLabel: string;
  performanceLabel: string;
  metrics: [MetricItem, MetricItem, MetricItem, MetricItem];
  initialChartData: number[];
  timelineStates: {
    time: string;
    label: string;
    chartData: number[];
    metrics: [MetricItem, MetricItem, MetricItem, MetricItem];
  }[];
};

export const demoPresets: Record<string, DemoPreset> = {
  "restaurant-pos": {
    id: "restaurant-pos",
    label: "Restaurant POS",
    serviceName: "Restaurant Software",
    chartLabel: "Daily POS Orders & Revenue Overview",
    performanceLabel: "Trending Up",
    metrics: [
      { label: "Daily Sales", value: "₹48.5 K", trend: "18.6%", prefix: "₹", isPositive: true },
      { label: "Active Tables", value: "32 / 40", trend: "12.4%", isPositive: true },
      { label: "Orders Placed", value: "482", trend: "9.8%", isPositive: true },
      { label: "Avg Prep Time", value: "14 min", trend: "8.2%", isPositive: true },
    ],
    initialChartData: [18, 24, 28, 35, 32, 41, 46, 42, 53, 59, 57, 68, 72, 79, 86],
    timelineStates: [
      {
        time: "00:00",
        label: "Morning Shift Start",
        chartData: [18, 22, 25, 29, 31, 35, 38, 40, 42, 45, 48, 50, 52, 55, 58],
        metrics: [
          { label: "Daily Sales", value: "₹22.1 K", trend: "8.2%", isPositive: true },
          { label: "Active Tables", value: "14 / 40", trend: "5.1%", isPositive: true },
          { label: "Orders Placed", value: "190", trend: "4.3%", isPositive: true },
          { label: "Avg Prep Time", value: "18 min", trend: "2.1%", isPositive: true },
        ],
      },
      {
        time: "01:15",
        label: "Lunch Peak Hours",
        chartData: [22, 29, 36, 45, 52, 60, 68, 71, 75, 78, 80, 83, 85, 88, 91],
        metrics: [
          { label: "Daily Sales", value: "₹48.5 K", trend: "18.6%", isPositive: true },
          { label: "Active Tables", value: "36 / 40", trend: "15.2%", isPositive: true },
          { label: "Orders Placed", value: "482", trend: "12.8%", isPositive: true },
          { label: "Avg Prep Time", value: "14 min", trend: "8.2%", isPositive: true },
        ],
      },
      {
        time: "02:30",
        label: "Inventory & Kitchen Sync",
        chartData: [35, 42, 48, 55, 62, 69, 73, 78, 81, 84, 87, 89, 92, 94, 96],
        metrics: [
          { label: "Daily Sales", value: "₹65.2 K", trend: "21.4%", isPositive: true },
          { label: "Active Tables", value: "28 / 40", trend: "14.1%", isPositive: true },
          { label: "Orders Placed", value: "620", trend: "15.6%", isPositive: true },
          { label: "Avg Prep Time", value: "12 min", trend: "11.4%", isPositive: true },
        ],
      },
      {
        time: "03:45",
        label: "Dinner Rush & Closing",
        chartData: [40, 48, 55, 63, 70, 78, 84, 88, 91, 93, 95, 97, 98, 99, 100],
        metrics: [
          { label: "Daily Sales", value: "₹88.9 K", trend: "24.8%", isPositive: true },
          { label: "Active Tables", value: "38 / 40", trend: "18.9%", isPositive: true },
          { label: "Orders Placed", value: "840", trend: "19.2%", isPositive: true },
          { label: "Avg Prep Time", value: "11 min", trend: "14.5%", isPositive: true },
        ],
      },
    ],
  },

  "restaurant-billing": {
    id: "restaurant-billing",
    label: "Restaurant Billing",
    serviceName: "Restaurant Software",
    chartLabel: "Fast KOT & Digital Billing Counter",
    performanceLabel: "High Throughput",
    metrics: [
      { label: "Bills Processed", value: "640", trend: "16.4%", isPositive: true },
      { label: "Avg Bill Time", value: "25 sec", trend: "32.1%", isPositive: true },
      { label: "UPI & Cards", value: "78%", trend: "14.5%", isPositive: true },
      { label: "Discounts Given", value: "₹3.2 K", trend: "4.1%", isPositive: false },
    ],
    initialChartData: [20, 26, 30, 38, 42, 50, 56, 61, 65, 72, 78, 83, 87, 91, 95],
    timelineStates: [
      {
        time: "01:23",
        label: "Peak KOT Dispatch",
        chartData: [20, 26, 30, 38, 42, 50, 56, 61, 65, 72, 78, 83, 87, 91, 95],
        metrics: [
          { label: "Bills Processed", value: "640", trend: "16.4%", isPositive: true },
          { label: "Avg Bill Time", value: "25 sec", trend: "32.1%", isPositive: true },
          { label: "UPI & Cards", value: "78%", trend: "14.5%", isPositive: true },
          { label: "Discounts Given", value: "₹3.2 K", trend: "4.1%", isPositive: false },
        ],
      },
    ],
  },

  "restaurant-inventory": {
    id: "restaurant-inventory",
    label: "Restaurant Inventory",
    serviceName: "Restaurant Software",
    chartLabel: "Raw Material & Recipe Stock Control",
    performanceLabel: "Zero Wastage",
    metrics: [
      { label: "Stock Items", value: "1,240", trend: "5.2%", isPositive: true },
      { label: "Wastage Saved", value: "₹18.4 K", trend: "22.6%", isPositive: true },
      { label: "Reorder Alerts", value: "4 Items", trend: "85%", isPositive: true },
      { label: "Recipe Margin", value: "68%", trend: "6.8%", isPositive: true },
    ],
    initialChartData: [25, 30, 34, 40, 45, 52, 58, 64, 70, 75, 79, 84, 88, 92, 96],
    timelineStates: [
      {
        time: "01:23",
        label: "Automated Recipe Deduction",
        chartData: [25, 30, 34, 40, 45, 52, 58, 64, 70, 75, 79, 84, 88, 92, 96],
        metrics: [
          { label: "Stock Items", value: "1,240", trend: "5.2%", isPositive: true },
          { label: "Wastage Saved", value: "₹18.4 K", trend: "22.6%", isPositive: true },
          { label: "Reorder Alerts", value: "4 Items", trend: "85%", isPositive: true },
          { label: "Recipe Margin", value: "68%", trend: "6.8%", isPositive: true },
        ],
      },
    ],
  },

  "education-erp": {
    id: "education-erp",
    label: "Education ERP",
    serviceName: "Education ERP",
    chartLabel: "School & Campus Administration Overview",
    performanceLabel: "Optimal Attendance",
    metrics: [
      { label: "Active Students", value: "3,450", trend: "14.2%", isPositive: true },
      { label: "Fee Collection", value: "₹84.2 L", trend: "22.8%", isPositive: true },
      { label: "Attendance Rate", value: "96.4%", trend: "3.5%", isPositive: true },
      { label: "Applications", value: "620", trend: "18.9%", isPositive: true },
    ],
    initialChartData: [22, 28, 35, 42, 48, 56, 62, 67, 72, 78, 82, 86, 90, 93, 97],
    timelineStates: [
      {
        time: "00:00",
        label: "Morning Attendance Biometrics",
        chartData: [15, 20, 26, 32, 38, 44, 50, 56, 62, 66, 70, 74, 78, 81, 84],
        metrics: [
          { label: "Active Students", value: "3,450", trend: "10.1%", isPositive: true },
          { label: "Fee Collection", value: "₹45.0 L", trend: "12.4%", isPositive: true },
          { label: "Attendance Rate", value: "91.2%", trend: "2.1%", isPositive: true },
          { label: "Applications", value: "410", trend: "11.2%", isPositive: true },
        ],
      },
      {
        time: "01:23",
        label: "Fee Gateway & Exam Portal",
        chartData: [22, 28, 35, 42, 48, 56, 62, 67, 72, 78, 82, 86, 90, 93, 97],
        metrics: [
          { label: "Active Students", value: "3,450", trend: "14.2%", isPositive: true },
          { label: "Fee Collection", value: "₹84.2 L", trend: "22.8%", isPositive: true },
          { label: "Attendance Rate", value: "96.4%", trend: "3.5%", isPositive: true },
          { label: "Applications", value: "620", trend: "18.9%", isPositive: true },
        ],
      },
      {
        time: "02:30",
        label: "Report Cards & Parent App Sync",
        chartData: [30, 37, 44, 52, 59, 66, 73, 79, 84, 88, 91, 94, 96, 98, 99],
        metrics: [
          { label: "Active Students", value: "3,450", trend: "15.0%", isPositive: true },
          { label: "Fee Collection", value: "₹92.5 L", trend: "25.1%", isPositive: true },
          { label: "Attendance Rate", value: "97.8%", trend: "4.2%", isPositive: true },
          { label: "Applications", value: "710", trend: "21.4%", isPositive: true },
        ],
      },
      {
        time: "03:45",
        label: "Academic Term Consolidation",
        chartData: [35, 42, 50, 58, 66, 74, 80, 86, 90, 93, 96, 98, 99, 100, 100],
        metrics: [
          { label: "Active Students", value: "3,450", trend: "16.2%", isPositive: true },
          { label: "Fee Collection", value: "₹1.12 Cr", trend: "28.6%", isPositive: true },
          { label: "Attendance Rate", value: "98.5%", trend: "5.0%", isPositive: true },
          { label: "Applications", value: "850", trend: "24.5%", isPositive: true },
        ],
      },
    ],
  },

  "hospital-management": {
    id: "hospital-management",
    label: "Hospital Management",
    serviceName: "Healthcare Software",
    chartLabel: "OPD, IPD & Bed Occupancy Operations",
    performanceLabel: "Fast Triage",
    metrics: [
      { label: "Appointments", value: "1,452", trend: "16.8%", isPositive: true },
      { label: "Active Patients", value: "284", trend: "8.4%", isPositive: true },
      { label: "Bed Occupancy", value: "82%", trend: "5.2%", isPositive: true },
      { label: "Billing Cleared", value: "₹34.6 L", trend: "19.4%", isPositive: true },
    ],
    initialChartData: [20, 27, 34, 40, 47, 54, 61, 66, 71, 77, 81, 85, 89, 93, 96],
    timelineStates: [
      {
        time: "01:23",
        label: "OPD Peak Token Dispenser",
        chartData: [20, 27, 34, 40, 47, 54, 61, 66, 71, 77, 81, 85, 89, 93, 96],
        metrics: [
          { label: "Appointments", value: "1,452", trend: "16.8%", isPositive: true },
          { label: "Active Patients", value: "284", trend: "8.4%", isPositive: true },
          { label: "Bed Occupancy", value: "82%", trend: "5.2%", isPositive: true },
          { label: "Billing Cleared", value: "₹34.6 L", trend: "19.4%", isPositive: true },
        ],
      },
    ],
  },

  "clinic-software": {
    id: "clinic-software",
    label: "Clinic Software",
    serviceName: "Healthcare Software",
    chartLabel: "Doctor Schedule & E-Prescriptions",
    performanceLabel: "Zero Queue Wait",
    metrics: [
      { label: "Daily Patients", value: "128", trend: "14.2%", isPositive: true },
      { label: "E-Prescriptions", value: "116", trend: "21.0%", isPositive: true },
      { label: "Avg Wait Time", value: "8 min", trend: "35.0%", isPositive: true },
      { label: "Consult Revenue", value: "₹64.0 K", trend: "18.5%", isPositive: true },
    ],
    initialChartData: [18, 25, 31, 38, 44, 52, 59, 65, 70, 76, 80, 84, 88, 92, 95],
    timelineStates: [
      {
        time: "01:23",
        label: "Digital Prescription Flow",
        chartData: [18, 25, 31, 38, 44, 52, 59, 65, 70, 76, 80, 84, 88, 92, 95],
        metrics: [
          { label: "Daily Patients", value: "128", trend: "14.2%", isPositive: true },
          { label: "E-Prescriptions", value: "116", trend: "21.0%", isPositive: true },
          { label: "Avg Wait Time", value: "8 min", trend: "35.0%", isPositive: true },
          { label: "Consult Revenue", value: "₹64.0 K", trend: "18.5%", isPositive: true },
        ],
      },
    ],
  },

  hrms: {
    id: "hrms",
    label: "HRMS",
    serviceName: "Business Software & ERP",
    chartLabel: "Payroll, Leave & Attendance Operations",
    performanceLabel: "100% On-Time Payroll",
    metrics: [
      { label: "Total Employees", value: "1,850", trend: "12.5%", isPositive: true },
      { label: "Payroll Processed", value: "₹1.48 Cr", trend: "100%", isPositive: true },
      { label: "Leave Requests", value: "42 Pending", trend: "4.2%", isPositive: true },
      { label: "App Adoption", value: "94.8%", trend: "8.6%", isPositive: true },
    ],
    initialChartData: [24, 30, 36, 43, 50, 57, 63, 68, 73, 78, 83, 87, 90, 94, 97],
    timelineStates: [
      {
        time: "01:23",
        label: "Monthly Payroll Calculation",
        chartData: [24, 30, 36, 43, 50, 57, 63, 68, 73, 78, 83, 87, 90, 94, 97],
        metrics: [
          { label: "Total Employees", value: "1,850", trend: "12.5%", isPositive: true },
          { label: "Payroll Processed", value: "₹1.48 Cr", trend: "100%", isPositive: true },
          { label: "Leave Requests", value: "42 Pending", trend: "4.2%", isPositive: true },
          { label: "App Adoption", value: "94.8%", trend: "8.6%", isPositive: true },
        ],
      },
    ],
  },

  crm: {
    id: "crm",
    label: "CRM",
    serviceName: "Business Software & ERP",
    chartLabel: "Sales Pipeline & Lead Conversion Tracking",
    performanceLabel: "High Conversion",
    metrics: [
      { label: "Active Leads", value: "2,845", trend: "24.6%", isPositive: true },
      { label: "Pipeline Value", value: "₹4.12 Cr", trend: "31.2%", isPositive: true },
      { label: "Deals Closed", value: "148", trend: "18.4%", isPositive: true },
      { label: "Win Rate", value: "42.8%", trend: "6.3%", isPositive: true },
    ],
    initialChartData: [18, 22, 25, 31, 29, 35, 39, 37, 44, 48, 47, 54, 56, 63, 68],
    timelineStates: [
      {
        time: "01:23",
        label: "Lead Qualification & Deal Stages",
        chartData: [18, 22, 25, 31, 29, 35, 39, 37, 44, 48, 47, 54, 56, 63, 68],
        metrics: [
          { label: "Active Leads", value: "2,845", trend: "24.6%", isPositive: true },
          { label: "Pipeline Value", value: "₹4.12 Cr", trend: "31.2%", isPositive: true },
          { label: "Deals Closed", value: "148", trend: "18.4%", isPositive: true },
          { label: "Win Rate", value: "42.8%", trend: "6.3%", isPositive: true },
        ],
      },
    ],
  },

  "more-solutions": {
    id: "more-solutions",
    label: "More Solutions",
    serviceName: "Custom Software Development",
    chartLabel: "Custom Enterprise Solution & Analytics",
    performanceLabel: "Trending Up",
    metrics: [
      { label: "Total Revenue", value: "₹12.45 Cr", trend: "18.6%", isPositive: true },
      { label: "Active Users", value: "2,845", trend: "12.4%", isPositive: true },
      { label: "Orders", value: "1,452", trend: "9.8%", isPositive: true },
      { label: "Growth", value: "24.6%", trend: "6.3%", isPositive: true },
    ],
    initialChartData: [18, 22, 25, 31, 29, 35, 39, 37, 44, 48, 47, 54, 56, 63, 68],
    timelineStates: [
      {
        time: "00:00",
        label: "Overview Loaded",
        chartData: [18, 22, 25, 29, 31, 35, 38, 40, 42, 45, 48, 50, 52, 55, 58],
        metrics: [
          { label: "Total Revenue", value: "₹10.92 Cr", trend: "12.1%", isPositive: true },
          { label: "Active Users", value: "2,530", trend: "8.2%", isPositive: true },
          { label: "Orders", value: "1,310", trend: "6.5%", isPositive: true },
          { label: "Growth", value: "18.4%", trend: "4.1%", isPositive: true },
        ],
      },
      {
        time: "01:23",
        label: "User Activity Increasing",
        chartData: [22, 29, 36, 45, 52, 60, 68, 71, 75, 78, 80, 83, 85, 88, 91],
        metrics: [
          { label: "Total Revenue", value: "₹12.45 Cr", trend: "18.6%", isPositive: true },
          { label: "Active Users", value: "2,845", trend: "12.4%", isPositive: true },
          { label: "Orders", value: "1,452", trend: "9.8%", isPositive: true },
          { label: "Growth", value: "24.6%", trend: "6.3%", isPositive: true },
        ],
      },
      {
        time: "02:45",
        label: "Orders Processing Peak",
        chartData: [35, 42, 48, 55, 62, 69, 73, 78, 81, 84, 87, 89, 92, 94, 96],
        metrics: [
          { label: "Total Revenue", value: "₹14.10 Cr", trend: "22.4%", isPositive: true },
          { label: "Active Users", value: "3,120", trend: "15.8%", isPositive: true },
          { label: "Orders", value: "1,680", trend: "14.2%", isPositive: true },
          { label: "Growth", value: "28.2%", trend: "8.5%", isPositive: true },
        ],
      },
      {
        time: "03:45",
        label: "Performance Optimization",
        chartData: [40, 48, 55, 63, 70, 78, 84, 88, 91, 93, 95, 97, 98, 99, 100],
        metrics: [
          { label: "Total Revenue", value: "₹15.80 Cr", trend: "26.5%", isPositive: true },
          { label: "Active Users", value: "3,450", trend: "19.2%", isPositive: true },
          { label: "Orders", value: "1,920", trend: "18.6%", isPositive: true },
          { label: "Growth", value: "32.4%", trend: "10.8%", isPositive: true },
        ],
      },
    ],
  },
};

export const defaultPresetKey = "more-solutions";
