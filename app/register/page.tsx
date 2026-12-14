"use client"
import { registerUser, type RegisterState } from "../actions/users"
import { useActionState } from "react"

const initialState: RegisterState = { error: "" }

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, initialState)
  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input type="text" name="username" required />
          </label>
          {state.error && state.field === "username" && (
            <p data-testid="username-error" style={{ color: "red" }}>{state.error}</p>
          )}
        </div>
        <div>
          <label>
            Name
            <input type="text" name="name" required />
          </label>
        </div>
        <div>
          <label>
            Password
            <input type="password" name="password" required />
          </label>
        </div>
        <div>
          <label>
            Confirm Password
            <input type="password" name="passwordConfirmation" required />
          </label>
          {state.error && state.field === "passwordConfirmation" && (
            <p data-testid="passwordConfirm-error" style={{ color: "red" }}>{state.error}</p>
          )}
        </div>
        {state.error && !state.field && (
          <p style={{ color: "red" }}>{state.error}</p>
        )}
        <button data-testid="register-button" type="submit">Register</button>
      </form>
    </div>
  )
}
