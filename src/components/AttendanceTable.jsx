import React from 'react'
import Table from 'react-bootstrap/Table';
//import { data } from 'react-router';

const AttendanceTable = ({data}) => {
  return (
    <div>
      <Table responsive= "sm">
      <thead>
        <tr>
          <th>content</th>
          
        </tr>
      </thead>
      <tbody>
        {data.map((key, attendance) =>{
          <tr key={key}>
           <td>{key + 1}</td>
           <td>{attendance.content}</td>
          
         </tr>
        })}
      </tbody>
    </Table>
    </div>
  )
}

export default AttendanceTable