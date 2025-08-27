import React, { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

const Student = ({ student }) => {
  const [status, setStatus] = useState("Absent");

  const handleAttendance = () => {
    setStatus("Present");
  };

  return (
    <Card
      sx={{
        margin: 2,
        padding: 1,
        backgroundColor: status === "Present" ? "#d1e7dd" : "#f8d7da", 
        boxShadow: 3,
        borderRadius: 2,
      }}
    >

      <CardContent>
        <Typography data-testid="student-info">
          {student.name} - {student.grade}
        </Typography>
        <Typography data-testid="student-status">
          Status: {status}
        </Typography>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#0d6efd"
          }}
          onClick={handleAttendance}
        >
          MARK ATTENDANCE
        </Button>
      </CardContent>
    </Card>
  );
};

export default Student;