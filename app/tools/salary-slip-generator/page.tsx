import React from 'react';
import {
  HardwareUtilityPage,
  buildUtilityMetadata,
  type UtilitySeoConfig,
} from '@/components/templates/HardwareUtilityPage';
import { SalarySlipGeneratorTool } from '@/components/tool-ui/SalarySlipGeneratorTool';

const CONFIG: UtilitySeoConfig = {
  slug: 'salary-slip-generator',
  breadcrumbName: 'Salary Slip PDF Generator',
  badgeText: 'HR & Payroll PDF',
  trustBadge: 'Indian Format + Amount in Words',
  applicationCategory: 'BusinessApplication',
  relatedHeading: 'Related HR, Tax & Business Tools',
  title: 'Free Monthly Salary Slip (Payslip) Generator PDF India',
  metaTitle: 'Free Salary Slip Generator India — Monthly Payslip PDF',
  metaDescription:
    'Generate professional Indian monthly salary slips (payslips) with Basic, HRA, EPF, Professional Tax, TDS, and Net Pay in words. Download A4 PDF free.',
  keywords: [
    'salary slip generator',
    'payslip generator india free',
    'monthly salary slip pdf format',
    'employee payslip maker online',
    'salary slip with epf and uan',
  ],
  intro:
    'Create clean, corporate-grade Indian monthly salary slips (payslips) for small businesses, startups, and HR teams. Automatically computes Gross Earnings, Total Deductions, Net Payable Salary, and Indian Rupee Amount in Words as an instant A4 PDF.',
  schemaName: 'SizeSnap Monthly Salary Slip Generator',
  schemaDescription:
    'Free online Indian monthly salary slip and payslip PDF generator with earnings/deductions table, UAN/PAN fields, and net pay in words.',
  features: [
    {
      title: 'Standard Indian Payslip Layout',
      desc: 'Includes Company header, Employee ID, PAN, UAN, Paid/LOP days, Earnings, and Statutory Deductions.',
    },
    {
      title: 'Automatic Amount in Indian Words',
      desc: 'Converts Net Payable Salary into Lakh/Thousand Indian wording automatically to eliminate typos.',
    },
    {
      title: 'Zero Data Storage',
      desc: 'Employee PAN, UAN, and salary figures stay 100% private in your browser and are never uploaded.',
    },
  ],
  guideHeading: 'Key Components of an Indian Monthly Salary Slip',
  guideLeft: {
    title: 'Standard Earnings Components',
    points: [
      'Basic Salary: Typically 40%–50% of CTC; forms the base for EPF and Gratuity calculations.',
      'House Rent Allowance (HRA): Usually 40%–50% of Basic depending on metro or non-metro city.',
      'Special / Conveyance Allowance & Monthly Performance Bonus.',
    ],
  },
  guideRight: {
    title: 'Standard Statutory Deductions',
    points: [
      'Employee Provident Fund (EPF): 12% of Basic (or ₹1,800/month statutory cap).',
      'Professional Tax: State-levied tax up to ₹200/month (₹2,500/year maximum).',
      'Income Tax (TDS): Monthly tax deducted based on the employee’s chosen tax regime.',
    ],
  },
  howToName: 'How to Generate a Monthly Salary Slip PDF',
  howToSteps: [
    { name: 'Enter Company & Pay Period', text: 'Fill in company name, office address, pay month, and paid/LOP days.' },
    { name: 'Add Employee Details', text: 'Enter employee name, ID, designation, PAN, and EPFO UAN number.' },
    { name: 'Enter Earnings & Deductions', text: 'Fill in Basic, HRA, allowances, EPF, Professional Tax, and TDS.' },
    { name: 'Download Payslip PDF', text: 'Review Net Payable Salary and click Download Salary Slip PDF.' },
  ],
  faqs: [
    {
      q: 'Is this salary slip generator free for startups and small businesses?',
      a: 'Yes, small businesses, agencies, and HR teams can generate unlimited monthly employee payslips as A4 PDFs completely free with zero watermarks.',
    },
    {
      q: 'Does a computer-generated salary slip need a signature?',
      a: 'Most digital Indian payslips include a standard note stating it is computer-generated and does not require a physical signature. You can also add a digital stamp using our Sign PDF tool.',
    },
    {
      q: 'Are employee PAN and salary details stored on your server?',
      a: 'No. Everything runs 100% locally in your web browser with zero server uploads.',
    },
  ],
  relatedSlugs: [
    'salary-in-hand-calculator',
    'rent-receipt-generator',
    'gst-invoice-generator',
    'epf-calculator',
    'gratuity-calculator',
    'sign-pdf',
  ],
};

export const metadata = buildUtilityMetadata(CONFIG);

export default function SalarySlipGeneratorPage() {
  return (
    <HardwareUtilityPage config={CONFIG}>
      <SalarySlipGeneratorTool />
    </HardwareUtilityPage>
  );
}
