"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Mail,
  Smartphone,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmailChip } from "@/components/auth/email-chip";
import { ROUTES } from "@/lib/constants/routes";
import {
  authenticateDemoAccount,
  authenticateDemoPhone,
  authenticateDemoProvider,
  beginDemoRegistration,
  isExistingAccount,
  isDemoUsernameTaken,
  registerDemoAccount,
  saveOnboardingProfile,
  setDemoRegistrationPassword,
} from "@/lib/repositories/mock-creator-repository";
import type { AuthMethod } from "@/types/creator";
import { cn } from "@/lib/utils";

type FlowStage =
  | "identify"
  | "existing-password"
  | "new-password"
  | "reset-request"
  | "reset-sent"
  | "verify-otp"
  | "profile";

interface AuthFlowModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AuthFlowModal({ open, onOpenChange }: AuthFlowModalProps) {
  const router = useRouter();
  const [stage, setStage] = React.useState<FlowStage>("identify");
  const [authMethod, setAuthMethod] = React.useState<AuthMethod>("email");

  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const [otpDigits, setOtpDigits] = React.useState<string[]>(Array(6).fill(""));
  const [otpSecondsLeft, setOtpSecondsLeft] = React.useState(30);
  const otpRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [username, setUsername] = React.useState("");
  const [avatarUrl, setAvatarUrl] = React.useState<string | null>(null);
  const [photoError, setPhotoError] = React.useState<string | null>(null);
  const [pendingCropUrl, setPendingCropUrl] = React.useState<string | null>(
    null,
  );
  const [zoom, setZoom] = React.useState(1);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);

  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (pendingCropUrl) setPendingCropUrl(null);
        else onOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, pendingCropUrl, onOpenChange]);

  React.useEffect(() => {
    if (!open || stage !== "verify-otp" || otpSecondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setOtpSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [open, stage, otpSecondsLeft]);

  if (!open) return null;

  const resetToIdentify = () => {
    setStage("identify");
    setPassword("");
    setError(null);
  };

  const handleIdentifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (authMethod === "email") {
      const trimmed = email.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        setError("Please enter a valid email address.");
        return;
      }
      if (isExistingAccount(trimmed)) {
        setStage("existing-password");
      } else {
        beginDemoRegistration(trimmed);
        saveOnboardingProfile({ email: trimmed });
        setStage("new-password");
      }
      return;
    }

    const trimmedPhone = phone.trim();
    if (trimmedPhone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid mobile number.");
      return;
    }
    if (!isExistingAccount(trimmedPhone)) {
      beginDemoRegistration(trimmedPhone);
      saveOnboardingProfile({ phone: trimmedPhone });
    }
    setOtpDigits(Array(6).fill(""));
    setOtpSecondsLeft(30);
    setStage("verify-otp");
  };

  const handleExistingPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    if (!authenticateDemoAccount(email, password)) {
      setError("Incorrect password. Please try again.");
      return;
    }
    onOpenChange(false);
    router.push(ROUTES.dashboard.bookings);
  };

  const handleNewPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (
      password.length < 8 ||
      !/[a-z]/i.test(password) ||
      !/\d/.test(password) ||
      !/[^a-z\d\s]/i.test(password)
    ) {
      setError("Use 8+ characters with a mix of letters, numbers & symbols.");
      return;
    }
    setDemoRegistrationPassword(password);
    setStage("profile");
  };

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[index] = clean;
    setOtpDigits(next);
    if (error) setError(null);
    if (clean && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otpDigits.join("");
    if (code.length < 6) {
      setError("Please enter the 6-digit verification code.");
      return;
    }
    if (code === "000000") {
      setError("Incorrect verification code. Please try again.");
      return;
    }
    if (isExistingAccount(phone)) {
      if (!authenticateDemoPhone(phone)) {
        setError("Incorrect verification code. Please try again.");
        return;
      }
      onOpenChange(false);
      router.push(ROUTES.dashboard.bookings);
    } else {
      beginDemoRegistration(phone);
      saveOnboardingProfile({ phone });
      setStage("profile");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setPhotoError("Please upload a valid PNG or JPG image.");
      e.target.value = "";
      return;
    }
    setPhotoError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPendingCropUrl(reader.result);
        setZoom(1);
      } else {
        setPhotoError("Unable to upload this photo. Please try again.");
      }
    };
    reader.onerror = () => {
      setPhotoError("Unable to upload this photo. Please try again.");
    };
    reader.onabort = () => {
      setPhotoError("Unable to upload this photo. Please try again.");
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleanUsername = username.trim().toLowerCase();
    if (isDemoUsernameTaken(cleanUsername)) {
      setError("This username is already taken.");
      return;
    }
    const account = registerDemoAccount({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: cleanUsername,
      avatarUrl: avatarUrl ?? undefined,
    });
    if (!account) {
      setError("Unable to create your account. Please try again.");
      return;
    }
    onOpenChange(false);
    router.push(ROUTES.onboarding.website);
  };

  const isLightBlur = stage === "identify";
  const isProfileStage = stage === "profile";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Creator Sign In and Onboarding"
      className="fixed inset-0 z-40 flex items-center justify-center px-4 py-8"
    >
      {/* Blurred Backdrop over Home Screen */}
      <div
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 transition-all",
          isLightBlur
            ? "bg-[var(--backdrop-auth-light)] backdrop-blur-[2px]"
            : "bg-[var(--backdrop-auth-heavy)] backdrop-blur-[9.3px]",
        )}
      />

      {/* Modal Card */}
      <div
        className={cn(
          "relative z-10 w-full overflow-hidden border border-[var(--border-default)] bg-[var(--surface-raised)]",
          isProfileStage
            ? "max-w-[440px] rounded-[var(--radius-lg)] shadow-[var(--shadow-card-sm)]"
            : "max-w-[560px] rounded-[var(--radius-2xl)] shadow-[var(--shadow-elevation-md)]",
        )}
      >
        {/* 3a — Identify (Email / Phone) */}
        {stage === "identify" && (
          <>
            <form
              onSubmit={handleIdentifySubmit}
              className="flex flex-col items-center gap-6 px-12 pb-8 pt-12"
            >
              <div
                aria-hidden="true"
                className="flex size-[72px] items-center justify-center rounded-[36px] bg-[var(--neutral-900)] text-xl font-bold text-[var(--text-inverse)]"
              >
                C
              </div>

              <div className="flex w-full flex-col gap-1 text-center">
                <h2 className="text-[20px] font-semibold leading-7 text-[var(--text-primary)]">
                  Welcome to Creators.app
                </h2>
                <p className="text-base font-normal leading-6 text-[var(--text-secondary)]">
                  Please sign in or sign up below.
                </p>
              </div>

              <div className="flex w-full items-center justify-between">
                <label
                  htmlFor="modal-auth-identifier"
                  className="text-base font-semibold leading-6 text-[var(--text-primary)]"
                >
                  {authMethod === "email" ? "Email" : "Mobile number"}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMethod((prev) =>
                      prev === "email" ? "phone" : "email",
                    );
                    setError(null);
                  }}
                  className="flex items-center gap-1.5 text-base font-semibold leading-6 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  {authMethod === "email" ? (
                    <>
                      <Smartphone className="size-4" />
                      <span>Use Mobile Number</span>
                    </>
                  ) : (
                    <>
                      <Mail className="size-4" />
                      <span>Use Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex w-full flex-col gap-2">
                <Input
                  id="modal-auth-identifier"
                  type={authMethod === "email" ? "email" : "tel"}
                  placeholder={
                    authMethod === "email" ? "you@email.com" : "+91 00000 00000"
                  }
                  value={authMethod === "email" ? email : phone}
                  hasError={Boolean(error)}
                  onChange={(e) => {
                    if (authMethod === "email") setEmail(e.target.value);
                    else setPhone(e.target.value);
                    if (error) setError(null);
                  }}
                />
                {error ? <InlineError message={error} /> : null}
              </div>

              <Button
                type="submit"
                disabled={
                  authMethod === "email"
                    ? email.trim().length === 0
                    : phone.trim().length === 0
                }
                className="w-full"
              >
                {authMethod === "email" ? "Continue with Email" : "Send Code"}
              </Button>
            </form>

            {authMethod === "email" ? (
              <>
                <div className="h-px w-full bg-[var(--border-subtle)]" />
                <div className="flex flex-col gap-3 px-12 pb-12 pt-8">
                  <Button
                    type="button"
                    variant="social"
                    size="social"
                    onClick={() => {
                      authenticateDemoProvider();
                      onOpenChange(false);
                      router.push(ROUTES.dashboard.bookings);
                    }}
                    className="w-full"
                  >
                    <span className="text-base font-bold">G</span>
                    <span>Sign in with Google</span>
                  </Button>
                  <Button
                    type="button"
                    variant="social"
                    size="social"
                    onClick={() => {
                      authenticateDemoProvider();
                      onOpenChange(false);
                      router.push(ROUTES.dashboard.bookings);
                    }}
                    className="w-full"
                  >
                    <span className="text-base font-bold"></span>
                    <span>Sign in with Apple</span>
                  </Button>
                </div>
              </>
            ) : (
              <div className="h-px w-full bg-[var(--border-subtle)]" />
            )}
          </>
        )}

        {/* 3b — Existing Account Password */}
        {stage === "existing-password" && (
          <form
            onSubmit={handleExistingPasswordSubmit}
            className="flex flex-col gap-6 p-12"
          >
            <button
              type="button"
              onClick={resetToIdentify}
              aria-label="Go back"
              className="w-fit text-[var(--icon-primary)] hover:opacity-75"
            >
              <ArrowLeft className="size-4" />
            </button>

            <EmailChip value={email} onEdit={resetToIdentify} />

            <div className="flex flex-col gap-1">
              <h2 className="text-[18px] font-medium leading-7 text-[var(--text-primary)]">
                Enter your password
              </h2>
              <p className="text-base font-normal leading-6 text-[var(--text-secondary)]">
                Welcome back! Enter your password to continue.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  hasError={Boolean(error)}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  className="pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--icon-secondary)] hover:text-[var(--icon-primary)]"
                >
                  {showPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}
                </button>
              </div>
              {error ? <InlineError message={error} /> : null}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setStage("reset-request");
                  }}
                  className="text-base font-semibold leading-6 text-[var(--neutral-900)] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={password.length === 0}
              className="w-full"
            >
              Log In
            </Button>
          </form>
        )}

        {/* 3b-recovery-1 — Reset Password Request */}
        {stage === "reset-request" && (
          <div className="flex flex-col gap-6 p-12">
            <button
              type="button"
              onClick={() => setStage("existing-password")}
              aria-label="Go back"
              className="w-fit text-[var(--icon-primary)] hover:opacity-75"
            >
              <ArrowLeft className="size-4" />
            </button>
            <EmailChip value={email} onEdit={resetToIdentify} />
            <div className="flex flex-col gap-1">
              <h2 className="text-[18px] font-medium leading-7 text-[var(--text-primary)]">
                Reset your password
              </h2>
              <p className="text-base font-normal leading-6 text-[var(--text-secondary)]">
                We&apos;ll send a reset link to the email above.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => setStage("reset-sent")}
              className="w-full"
            >
              Send Reset Link
            </Button>
          </div>
        )}

        {/* 3b-recovery-2 — Check Your Inbox */}
        {stage === "reset-sent" && (
          <div className="flex flex-col gap-6 p-12">
            <button
              type="button"
              onClick={() => setStage("reset-request")}
              aria-label="Go back"
              className="w-fit text-[var(--icon-primary)] hover:opacity-75"
            >
              <ArrowLeft className="size-4" />
            </button>
            <EmailChip value={email} onEdit={resetToIdentify} />
            <div className="flex flex-col gap-1">
              <h2 className="text-[18px] font-medium leading-7 text-[var(--text-primary)]">
                Check your inbox
              </h2>
              <p className="text-base font-normal leading-6 text-[var(--text-secondary)]">
                We&apos;ve sent a password reset link to {email}.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => setStage("existing-password")}
              className="w-full"
            >
              Back to Log In
            </Button>
            <button
              type="button"
              onClick={() => setStage("reset-sent")}
              className="text-center text-[13px] font-normal text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            >
              Didn&apos;t get it? Resend link
            </button>
          </div>
        )}

        {/* 3c — New Account Password */}
        {stage === "new-password" && (
          <form
            onSubmit={handleNewPasswordSubmit}
            className="flex flex-col gap-6 p-12"
          >
            <button
              type="button"
              onClick={resetToIdentify}
              aria-label="Go back"
              className="w-fit text-[var(--icon-primary)] hover:opacity-75"
            >
              <ArrowLeft className="size-4" />
            </button>

            <EmailChip value={email} onEdit={resetToIdentify} />

            <div className="flex flex-col gap-1">
              <h2 className="text-[18px] font-medium leading-7 text-[var(--text-primary)]">
                Create a password
              </h2>
              <p className="text-base font-normal leading-6 text-[var(--text-secondary)]">
                You&apos;re creating a new Creators.app account.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  hasError={Boolean(error)}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  className="pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--icon-secondary)] hover:text-[var(--icon-primary)]"
                >
                  {showPassword ? (
                    <EyeOff className="size-5" />
                  ) : (
                    <Eye className="size-5" />
                  )}
                </button>
              </div>
              {error ? (
                <InlineError message={error} />
              ) : (
                <p className="text-xs leading-normal text-[var(--text-tertiary)]">
                  Use 8+ characters with a mix of letters, numbers &amp;
                  symbols.
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={password.length === 0}
              className="w-full"
            >
              Create Account
            </Button>
          </form>
        )}

        {/* 3e — OTP Verification */}
        {stage === "verify-otp" && (
          <form onSubmit={handleVerifyOtp} className="flex flex-col gap-6 p-12">
            <button
              type="button"
              onClick={resetToIdentify}
              aria-label="Go back"
              className="w-fit text-[var(--icon-primary)] hover:opacity-75"
            >
              <ArrowLeft className="size-4" />
            </button>

            <div className="flex flex-col gap-1">
              <h2 className="text-[18px] font-medium leading-7 text-[var(--text-primary)]">
                Enter verification code
              </h2>
              <p className="text-base font-normal leading-6 text-[var(--text-secondary)]">
                We sent a 6-digit code to {phone}.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    aria-label={`Digit ${idx + 1}`}
                    className={cn(
                      "size-14 rounded-[var(--radius-sm)] bg-[var(--surface-raised)] text-center text-lg font-semibold text-[var(--text-primary)] focus-visible:outline-none",
                      error
                        ? "border-[1.5px] border-[var(--border-error)]"
                        : "border border-[var(--border-default)] focus-visible:border-[var(--neutral-900)]",
                    )}
                  />
                ))}
              </div>
              {error ? <InlineError message={error} /> : null}
            </div>

            <div className="flex items-center justify-center gap-1 text-xs leading-4">
              <span className="text-[var(--text-secondary)]">
                Didn&apos;t get a code?
              </span>
              {otpSecondsLeft > 0 ? (
                <span className="text-[var(--text-primary)]">
                  Resend in 00:{String(otpSecondsLeft).padStart(2, "0")}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setOtpSecondsLeft(30)}
                  className="font-semibold text-[var(--text-primary)] hover:underline"
                >
                  Resend code
                </button>
              )}
            </div>

            <Button
              type="submit"
              disabled={!otpDigits.every((d) => d.length === 1)}
              className="w-full"
            >
              Verify
            </Button>
          </form>
        )}

        {/* 3f — Profile Completion */}
        {stage === "profile" && (
          <form
            onSubmit={handleProfileSubmit}
            className="flex flex-col items-center gap-6 px-10 py-12"
          >
            <div className="flex flex-col items-center gap-2 text-center">
              <h2 className="text-[28px] font-bold leading-tight text-[var(--text-primary)]">
                Complete your profile
              </h2>
              <p className="text-sm font-normal text-[var(--text-secondary)]">
                This is how fans will see you.
              </p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload profile photo"
                className="relative flex size-[90px] items-center justify-center rounded-full bg-[#d9d9d9]"
              >
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt="Profile avatar"
                    className="size-full rounded-full object-cover"
                  />
                ) : (
                  <User className="size-11 text-[var(--text-secondary)]" />
                )}

                {!avatarUrl ? (
                  <span className="absolute bottom-0 right-0 flex size-[22px] items-center justify-center rounded-full bg-[var(--text-primary)] text-sm font-bold text-[var(--text-inverse)]">
                    +
                  </span>
                ) : null}
              </button>

              {avatarUrl ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-[13px] font-medium text-[var(--text-secondary)] underline hover:text-[var(--text-primary)]"
                >
                  Replace Photo
                </button>
              ) : null}
              {photoError ? <InlineError message={photoError} /> : null}
            </div>

            <div className="flex w-full gap-3">
              <div className="flex flex-1 flex-col gap-1.5">
                <label
                  htmlFor="modal-first-name"
                  className="text-[13px] font-medium text-[var(--text-secondary)]"
                >
                  First Name
                </label>
                <Input
                  id="modal-first-name"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5">
                <label
                  htmlFor="modal-last-name"
                  className="text-[13px] font-medium text-[var(--text-secondary)]"
                >
                  Last Name
                </label>
                <Input
                  id="modal-last-name"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="flex w-full flex-col gap-1.5">
              <label
                htmlFor="modal-username"
                className="text-[13px] font-medium text-[var(--text-secondary)]"
              >
                Username
              </label>
              <Input
                id="modal-username"
                placeholder="Choose a username"
                value={username}
                hasError={Boolean(error)}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (error) setError(null);
                }}
              />
              {error ? <InlineError message={error} /> : null}
            </div>

            <p className="text-xs font-normal text-[var(--text-tertiary)]">
              creators.app/{username.trim() || "username"}
            </p>

            <Button
              type="submit"
              variant="brand"
              disabled={
                firstName.trim().length === 0 ||
                lastName.trim().length === 0 ||
                username.trim().length === 0
              }
              className="w-full"
            >
              Continue
            </Button>
          </form>
        )}
      </div>

      {/* 3f Crop Photo Sub-Modal */}
      {pendingCropUrl ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--scrim-crop)] backdrop-blur-xs">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Crop your photo"
            className="flex w-full max-w-[440px] flex-col items-center gap-5 rounded-[var(--radius-xl)] bg-[var(--surface-raised)] p-8 shadow-[var(--shadow-modal-lg)]"
          >
            <h3 className="text-[22px] font-bold text-[var(--text-primary)]">
              Crop your photo
            </h3>
            <p className="text-center text-[13px] font-normal text-[var(--text-secondary)]">
              For best results, use a PNG or JPG image at least 300 × 300px.
            </p>

            <div className="relative flex size-[376px] items-center justify-center overflow-hidden rounded-[var(--radius-md)] bg-[#18171d]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pendingCropUrl}
                alt="Crop preview"
                style={{ transform: `scale(${zoom})` }}
                className="size-full object-cover transition-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-[280px] rounded-full border-2 border-white shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]"
              />
            </div>

            <div className="flex w-full items-center gap-3">
              <ImageIcon className="size-4 shrink-0 text-[var(--icon-secondary)]" />
              <input
                type="range"
                min={1}
                max={2.5}
                step={0.05}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                aria-label="Zoom"
                className="h-1 w-full cursor-pointer accent-[var(--neutral-900)]"
              />
              <ImageIcon className="size-5 shrink-0 text-[var(--icon-primary)]" />
            </div>

            <div className="flex w-full items-center gap-3">
              <button
                type="button"
                onClick={() => setPendingCropUrl(null)}
                className="flex-1 py-3.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                Cancel
              </button>
              <Button
                type="button"
                onClick={() => {
                  setAvatarUrl(pendingCropUrl);
                  setPendingCropUrl(null);
                  setPhotoError(null);
                }}
                className="flex-1"
              >
                Save Photo
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function InlineError({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-[var(--text-error)]">
      <AlertTriangle className="size-3.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
