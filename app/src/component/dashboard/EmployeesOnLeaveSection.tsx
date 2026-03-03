import React from "react";
import SectionTitle from "../commonComponent/SectionTitle";
import CustomTable from "../commonComponent/CustomTable";
import tableHeader from '../../data/tableHeaders'
import mockData from "../../data/mockData";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";

const EmployeesOnLeaveSection = () => {
        const employessOnLeave = mockData.employeesOnLeave.map((employee)=>{
const updateEmployeData = mockData?.employeesData.find((data)=>data.id === employee.employeeId)
console.log(updateEmployeData,'updateEmployeData')

return {
    ...employee,
name:updateEmployeData?.name,
department:updateEmployeData?.department,
dob:updateEmployeData?.dateOfBirth
}
        })

        console.log(employessOnLeave,'employessOnLeave')
  return (
    <div>
      <SectionTitle title="Employees on Leave" />
      <div>
        <CustomTable tableHeaders={tableHeader?.employeeOnLeaveTableHeader}>

  {employessOnLeave.map((row) => (
            <TableRow
              key={row.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.name}
              </TableCell>
                 <TableCell component="th" scope="row">
                {row.department}
              </TableCell>
              <TableCell >{row.leaveType}</TableCell>
              <TableCell >{row.startDate}</TableCell>
              <TableCell >{row.endDate}</TableCell>
            </TableRow>
          ))}
        </CustomTable>
      </div>
    </div>
  );
};

export default EmployeesOnLeaveSection;
