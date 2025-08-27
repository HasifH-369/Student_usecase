import { render,screen } from "@testing-library/react";
import Header from "../src/components/Header";

test('',()=>{
    render(<Header/>)
    const title=screen.getByText(/Student's Dashboard/i)
    expect(title).toBeInTheDocument()
})