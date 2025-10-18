import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../src/App";

describe("React Form Validation App", () => {
  test("renders all form elements", () => {
    render(<App />);
    
    // Check if all form fields are present
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
  });

  test("shows validation errors for empty fields", async () => {
    render(<App />);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/please enter your name/i)).toBeInTheDocument();
      expect(screen.getByText(/please enter your email/i)).toBeInTheDocument();
      expect(screen.getByText(/please enter your password/i)).toBeInTheDocument();
    });
  });

  test("validates email format", async () => {
    render(<App />);
    const emailInput = screen.getByLabelText(/email/i);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/please enter valid email/i)).toBeInTheDocument();
    });
  });

  test("validates password strength", async () => {
    render(<App />);
    const passwordInput = screen.getByLabelText(/^password/i);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    
    fireEvent.change(passwordInput, { target: { value: "weak" } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/please enter valid password/i)).toBeInTheDocument();
    });
  });

  test("validates password confirmation", async () => {
    render(<App />);
    const passwordInput = screen.getByLabelText(/^password/i);
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    
    fireEvent.change(passwordInput, { target: { value: "StrongPass123!" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "DifferentPass123!" } });
    fireEvent.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/password do not match/i)).toBeInTheDocument();
    });
  });

  test("form submission with valid data", async () => {
    render(<App />);
    const nameInput = screen.getByLabelText(/name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const passwordInput = screen.getByLabelText(/^password/i);
    const confirmPasswordInput = screen.getByLabelText(/confirm password/i);
    const submitButton = screen.getByRole("button", { name: /submit/i });
    
    fireEvent.change(nameInput, { target: { value: "John Doe" } });
    fireEvent.change(emailInput, { target: { value: "john@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "StrongPass123!" } });
    fireEvent.change(confirmPasswordInput, { target: { value: "StrongPass123!" } });
    
    fireEvent.click(submitButton);
    
    // Form should reset after successful submission
    await waitFor(() => {
      expect(nameInput.value).toBe("");
      expect(emailInput.value).toBe("");
      expect(passwordInput.value).toBe("");
      expect(confirmPasswordInput.value).toBe("");
    });
  });
});

