"use client"
import { registerUser } from "../actions/users"
import { useActionState } from "react"
export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, { error: "" })
  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input type="text" name="username" required  minLength={4}/>
          </label>
        </div>
        <div>
          <label>
            Name
            <input type="text" name="name" required minLength={4}/>
          </label>
        </div>
        <div>
          <label>
            Password
            <input type="password" name="password" required minLength={4}/>
          </label>
        </div>
        <div>
          <label>
            Password Confirmation
            <input type="password" name="passwordConfirmation" required minLength={4}/>
          </label>
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  )
}