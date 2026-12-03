import employeeImage from '../../../../assets/HRM/step1.avif'
import shiftsImage from '../../../../assets/HRM/step2.avif'
import payrollImage from '../../../../assets/HRM/step3.avif'

// Illustrative workflow and fictional example data, not live HR records.
export const workflowHeading = { title: 'From the first shift to the final payslip', description: 'Six illustrative steps connecting employee records, attendance and month-end payroll.' }
export const panels = [
  { id:'setup', label:'Steps 01 – 02', title:'Set up your team', image:employeeImage, steps:[{number:'01',text:'Create employee profiles and store documents.'},{number:'02',text:'Organise staff into departments and shifts.'}], windows:[{title:'Employee profile',tag:'Example',fields:[{label:'Employee',value:'Sample employee'},{label:'Department',value:'Front office'}],lines:[{label:'Employee documents',value:'On file'},{label:'Shift',value:'08:00 – 16:00'}]}] },
  { id:'attendance', label:'Steps 03 – 04', title:'Track every shift', image:shiftsImage, steps:[{number:'03',text:'Record clock-ins against shift times.'},{number:'04',text:'Review late arrivals and leave requests.'}], windows:[{title:'Attendance',tag:'Example',fields:[{label:'Shift start',value:'08:00'},{label:'Clock-in',value:'08:12'}],lines:[{label:'Attendance exception',value:'Late arrival',tone:'lime'}]},{title:'Leave request',tag:'Example',lines:[{label:'Sample request',value:'Pending',tone:'lime'},{label:'Manager review',value:'For approval'}]}] },
  { id:'payroll', label:'Steps 05 – 06', title:'Close the month', image:payrollImage, steps:[{number:'05',text:'Use attendance records in payroll processing.'},{number:'06',text:'Produce payslips and review workforce reports.'}], windows:[{title:'Monthly payroll',tag:'Example',lines:[{label:'Attendance',value:'Reviewed',tone:'green'},{label:'Payroll processing',value:'In progress',tone:'lime'}],stages:['Attendance','Payroll','Payslips'],active:1},{title:'Payslips and reports',tag:'Example',lines:[{label:'Payslip generation',value:'Next step'},{label:'Workforce report',value:'Review'},{label:'Attendance report',value:'Review'}]}] }
]
