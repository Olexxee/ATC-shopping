import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, CircleUserRound, LockKeyhole, Save } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../../components/layout/Container";
import { useCurrentUser } from "../../features/auth/auth.queries";
import { useUpdateMe } from "../../features/auth/auth.mutations";

export default function AccountSettingsPage() {
  const userQuery = useCurrentUser();
  const updateMutation = useUpdateMe();
  const user = userQuery.data;
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setPhone(user.phone || "");
    }
  }, [user?.id, user?.fullName, user?.phone]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateMutation.mutate({ fullName: fullName.trim(), phone: phone.trim() || null });
  };

  if (userQuery.isLoading || !user) {
    return (
      <main className="min-h-[60vh] bg-[var(--surface)]">
        <Container>
          <div className="mx-auto max-w-3xl py-10">
            {userQuery.isError ? (
              <>
                <h1 className="text-2xl font-bold text-[var(--text-primary)]">Account settings unavailable</h1>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">We couldn't load your profile. Please try again.</p>
                <button type="button" onClick={() => userQuery.refetch()} className="mt-5 rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white">Try again</button>
              </>
            ) : (
              <div className="h-72 animate-pulse rounded-xl bg-white" />
            )}
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[var(--surface)]">
      <Container>
        <div className="mx-auto max-w-3xl py-8 sm:py-12">
          <Link to="/account" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--brand)]">
            <ArrowLeft size={16} /> Back to account
          </Link>
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Your account</p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">Account settings</h1>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">Keep your contact details up to date for order communication and delivery.</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-7 overflow-hidden rounded-xl border border-[var(--border)] bg-white">
            <div className="flex items-start gap-3 border-b border-[var(--border)] px-5 py-5 sm:px-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]"><CircleUserRound size={20} /></span>
              <div>
                <h2 className="font-semibold text-[var(--text-primary)]">Personal information</h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Edit the details associated with your customer profile.</p>
              </div>
            </div>
            <div className="space-y-5 px-5 py-6 sm:px-6">
              {updateMutation.isSuccess && <div role="status" className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800"><CheckCircle2 size={17} /> Your profile has been updated.</div>}
              {updateMutation.isError && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">{updateMutation.error instanceof Error ? updateMutation.error.message : "We couldn't save your changes. Please try again."}</p>}
              <div>
                <label htmlFor="account-full-name" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">Full name</label>
                <input id="account-full-name" name="fullName" autoComplete="name" required minLength={2} maxLength={120} value={fullName} onChange={(event) => setFullName(event.target.value)} className="min-h-12 w-full rounded-lg border border-[var(--border)] bg-white px-3.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15" />
              </div>
              <div>
                <label htmlFor="account-email" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">Email address</label>
                <input id="account-email" value={user.email} readOnly aria-describedby="account-email-help" className="min-h-12 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm text-[var(--text-secondary)]" />
                <p id="account-email-help" className="mt-1.5 text-xs text-[var(--text-muted)]">Your email is used to sign in and cannot be changed here.</p>
              </div>
              <div>
                <label htmlFor="account-phone" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">Phone number</label>
                <input id="account-phone" name="phone" type="tel" autoComplete="tel" maxLength={30} value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Add a contact number" className="min-h-12 w-full rounded-lg border border-[var(--border)] bg-white px-3.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15" />
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">Used when we need to contact you about an order.</p>
              </div>
            </div>
            <div className="flex flex-col-reverse gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <Link to="/account" className="inline-flex min-h-11 items-center justify-center rounded-lg px-3 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Cancel</Link>
              <button type="submit" disabled={updateMutation.isPending || !fullName.trim()} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-hover)] disabled:cursor-not-allowed disabled:opacity-50">
                <Save size={16} /> {updateMutation.isPending ? "Saving…" : "Save changes"}
              </button>
            </div>
          </form>

          <section className="mt-5 rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--text-muted)]"><LockKeyhole size={19} /></span>
              <div>
                <h2 className="font-semibold text-[var(--text-primary)]">Sign-in and security</h2>
                <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">Password changes and multi-factor authentication are not currently available in this storefront. We have not added inactive controls that imply otherwise.</p>
              </div>
            </div>
          </section>
        </div>
      </Container>
    </main>
  );
}
