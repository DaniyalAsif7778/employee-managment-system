import Button from '../../components/ui/Button.js'
import Input from '../../components/ui/Input.js'
import { ArrowLeft, Info, UserPlus } from 'lucide-react'
import PageHeader from '../../components/ui/PageHeader.js'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useLoginSlice } from '../../store/LoginSlice.js'

type InviteForm = {
  firstName: string
  lastName: string
  email: string
  department: string
  role: string
}

export default function InviteEmployee() {
  const userId = useLoginSlice((state) => state.userId)
  const employeesPath = userId
    ? `/dashboard/admins/${encodeURIComponent(userId)}/employees`
    : '/login'
  const [form, setForm] = useState<InviteForm>({
    firstName: '',
    lastName: '',
    email: '',
    department: 'Engineering',
    role: 'Employee',
  })
  const [showPreview, setShowPreview] = useState(false)

  const handlePreview = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setShowPreview(true)
  }

  return (
    <section className="mx-auto w-full max-w-3xl text-text-primary">
      <PageHeader
        title="Invite employee"
        description="Review the employee details before connecting invitation delivery."
        icon={UserPlus}
        action={
          <Link
            to={employeesPath}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-text-secondary transition-colors hover:border-primary/50 hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Back to employees
          </Link>
        }
      />
      {showPreview ? (
        <section
          aria-live="polite"
          className="rounded-xl border border-border bg-surface p-5 sm:p-6"
        >
          <h2 className="text-lg font-semibold text-text-primary">Review invitation details</h2>
          <p className="mt-1 text-sm text-text-secondary">
            Check the details below before an invitation workflow is connected.
          </p>

          <dl className="mt-5 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">
                Employee
              </dt>
              <dd className="mt-1 text-sm text-text-primary">
                {`${form.firstName.trim()} ${form.lastName.trim()}`.trim()}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">
                Work email
              </dt>
              <dd className="mt-1 break-all text-sm text-text-primary">{form.email.trim()}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">
                Department
              </dt>
              <dd className="mt-1 text-sm text-text-primary">{form.department}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">
                Role
              </dt>
              <dd className="mt-1 text-sm text-text-primary">{form.role}</dd>
            </div>
          </dl>

          <p className="mt-5 flex items-start gap-2 text-sm text-text-secondary">
            <Info aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-primary" />
            <span>
              This is a local preview only. No invitation will be sent until the backend supports
              creating employee invitations.
            </span>
          </p>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button
              type="button"
              onClick={() => setShowPreview(false)}
              className="min-h-11 rounded-lg border border-border px-4 text-sm font-medium text-text-primary transition-colors hover:bg-navbar"
            >
              Edit details
            </Button>
            <Link
              to={employeesPath}
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
            >
              Return to employees
            </Link>
          </div>
        </section>
      ) : (
        <form
          onSubmit={handlePreview}
          className="grid gap-5 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2 sm:p-6"
        >
          <div className="grid gap-1.5">
            <label htmlFor="invite-first-name">First name</label>
            <Input
              type="text"
              name="invite-first-name"
              value={form.firstName}
              onChange={(event) => setForm((current) => ({ ...current, firstName: event.target.value }))}
              required
              autoComplete="given-name"
              className="min-h-11 rounded-lg border border-border bg-bg px-3 text-text-primary"
              placeholder="First name"
            />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="invite-last-name">Last name</label>
            <Input
              type="text"
              name="invite-last-name"
              value={form.lastName}
              onChange={(event) => setForm((current) => ({ ...current, lastName: event.target.value }))}
              required
              autoComplete="family-name"
              className="min-h-11 rounded-lg border border-border bg-bg px-3 text-text-primary"
              placeholder="Last name"
            />
          </div>
          <div className="grid gap-1.5 sm:col-span-2">
            <label htmlFor="invite-email">Work email</label>
            <Input
              type="email"
              name="invite-email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              required
              autoComplete="email"
              className="min-h-11 rounded-lg border border-border bg-bg px-3 text-text-primary"
              placeholder="name@company.com"
            />
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="invite-department">Department</label>
            <select
              id="invite-department"
              value={form.department}
              onChange={(event) => setForm((current) => ({ ...current, department: event.target.value }))}
              className="min-h-11 rounded-lg border border-border bg-bg px-3 text-text-primary"
            >
              <option>Engineering</option>
              <option>Human Resources</option>
              <option>Finance</option>
              <option>Marketing</option>
            </select>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="invite-role">Role</label>
            <select
              id="invite-role"
              value={form.role}
              onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
              className="min-h-11 rounded-lg border border-border bg-bg px-3 text-text-primary"
            >
              <option>Employee</option>
              <option>Manager</option>
              <option>HR</option>
            </select>
          </div>
          <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-end">
            <Link
              to={employeesPath}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium text-text-primary transition-colors hover:bg-navbar"
            >
              Cancel
            </Link>
            <Button
              type="submit"
              className="min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
            >
              Review invitation
            </Button>
          </div>
        </form>
      )}
    </section>
  )
}
