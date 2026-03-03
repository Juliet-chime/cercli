import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import React, { Children } from 'react'
import { CustomTableProps } from './type'
import TableBody from '@mui/material/TableBody'
import mockData from '../../data/mockData'

const CustomTable:React.FC<CustomTableProps> = ({tableHeaders,children}) => {

    console.log(tableHeaders,'table')

    
    
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            {tableHeaders?.map((data,index)=>{
                return  <TableCell key={index}>{data}</TableCell>
            })}
          </TableRow>
        </TableHead>
        <TableBody>
            {children}
        </TableBody>
      </Table>
    </TableContainer>

  )
}

export default CustomTable