import userEvent from '@testing-library/user-event';
import Student from '../src/components/Student';
import {render,screen} from '@testing-library/react'


const student = { name: 'Alice', grade: 'A' };

describe('Student Component - Attendance', () => {

  it('renders student name and grade', () => {
    render(<Student student={student} />);
    const info = screen.getByTestId('student-info');
    expect(info).toHaveTextContent('Alice - A');
  });

  it('marks student as present when button is clicked', async () => {
    render(<Student student={student} />);
    
    const status = screen.getByTestId('student-status');
    expect(status).toHaveTextContent('Status: Absent');
    
    const button = screen.getByRole('button', { name: /mark attendance/i });
    await userEvent.click(button);

    expect(screen.getByTestId('student-status')).toHaveTextContent('Status: Present');
   });

});