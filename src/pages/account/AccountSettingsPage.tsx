import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  CircleUserRound,
  KeyRound,
  Save,
  ShieldCheck,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Container } from "../../components/layout/Container";
import { useCurrentUser } from "../../features/auth/auth.queries";
import {
  useChangePassword,
  useUpdateMe,
} from "../../features/auth/auth.mutations";

export default function AccountSettingsPage() {
  const navigate = useNavigate();
  const userQuery = useCurrentUser();
  const updateMutation = useUpdateMe();
  const passwordMutation = useChangePassword();
  const user = userQuery.data;

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    if (user) {
      setFullName(user.fullName || "");
      setPhone(user.phone || "");
    }
  }, [user?.id, user?.fullName, user?.phone]);

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateMutation.mutate({
      fullName: fullName.trim(),
      phone: phone.trim() || null,
    });
  };

  const handlePasswordSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordError("");

    if (newPassword !== confirmPassword) {
      setPasswordError("The new password and confirmation do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setPasswordError("Choose a password different from your current password.");
      return;
    }

    passwordMutation.mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          navigate("/auth/login", { replace: true });
        },
      },
    );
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
        <div className="mx-auto max-w-3xl py-7 sm:py-10">
          <Link to="/account" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--brand)]">
            <ArrowLeft size={16} /> Back to account
          </Link>
          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">Profile and security</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">Account settings</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">Manage the details we use to identify and contact you about your orders.</p>
          </div>

          <form onSubmit={handleProfileSubmit} className="mt-6 overflow-hidden rounded-xl border border-[var(--border)] bg-white">
            <div className="flex items-start gap-3 border-b border-[var(--border)] px-5 py-5 sm:px-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]"><CircleUserRound size={20} /></span>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Personal information</h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Edit the details associated with your customer profile.</p>
              </div>
            </div>
            <div className="space-y-5 px-5 py-6 sm:px-6">
              {updateMutation.isSuccess && <div role="status" className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800"><CheckCircle2 size={17} /> Your profile has been updated.</div>}
              {updateMutation.isError && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">{updateMutation.error instanceof Error ? updateMutation.error.message : "We couldn't save your changes. Please try again."}</p>}
              <div>
                <label htmlFor="account-full-name" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">Full name</label>
                <input id="account-full-name" name="fullName" autoComplete="name" required minLength={2} maxLength={100} value={fullName} onChange={(event) => setFullName(event.target.value)} className="min-h-12 w-full rounded-lg border border-[var(--border)] bg-white px-3.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15" />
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

          <form onSubmit={handlePasswordSubmit} className="mt-5 overflow-hidden rounded-xl border border-[var(--border)] bg-white">
            <div className="flex items-start gap-3 border-b border-[var(--border)] px-5 py-5 sm:px-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-soft)] text-[var(--brand)]"><KeyRound size={20} /></span>
              <div>
                <h3 className="font-semibold text-[var(--text-primary)]">Change password</h3>
                <p className="mt-1 text-sm leading-5 text-[var(--text-secondary)]">Confirm your current password before choosing a new one.</p>
              </div>
            </div>
            <div className="space-y-5 px-5 py-6 sm:px-6">
              <div>
                <label htmlFor="current-password" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">Current password</label>
                <input id="current-password" type="password" autoComplete="current-password" required maxLength={100} value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} className="min-h-12 w-full rounded-lg border border-[var(--border)] px-3.5 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15" />
              </div>
              <div>
                <label htmlFor="new-password" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">New password</label>
                <input id="new-password" type="password" autoComplete="new-password" required minLength={8} maxLength={100} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} className="min-h-12 w-full rounded-lg border border-[var(--border)] px-3.5 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15" />
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">Use at least 8 characters.</p>
              </div>
              <div>
                <label htmlFor="confirm-password" className="mb-1.5 block text-sm font-medium text-[var(--text-primary)]">Confirm new password</label>
                <input id="confirm-password" type="password" autoComplete="new-password" required minLength={8} maxLength={100} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className="min-h-12 w-full rounded-lg border border-[var(--border)] px-3.5 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15" />
              </div>
              {(passwordError || passwordMutation.isError) && (
                <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
                  {passwordError || (passwordMutation.error instanceof Error ? passwordMutation.error.message : "We couldn't change your password. Please try again.")}
                </p>
              )}
              <div className="rounded-lg bg-[var(--surface)] px-3.5 py-3 text-sm text-[var(--text-secondary)]">
                Changing your password signs you out on this device and revokes your other active refresh sessions. You will need to sign in again.
              </div>
            </div>
            <div className="flex flex-col gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]"><ShieldCheck size={15} /> Your current password is never displayed.</div>
              <button type="submit" disabled={passwordMutation.isPending || !currentPassword || newPassword.length < 8 || !confirmPassword} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-hover)] disabled:cursor-not-allowed disabled:opacity-50">
                <KeyRound size={16} /> {passwordMutation.isPending ? "Updating…" : "Update password"}
              </button>
            </div>
          </form>
        </div>
      </Container>
    </main>
  );
}
