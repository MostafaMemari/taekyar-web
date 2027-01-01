"use client";

import { useEffect, useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CommentCaptcha } from "@/components/blog/comments/comment-captcha";
import { useCommentCaptcha } from "@/components/blog/comments/hooks/use-comment-captcha";
import { LOGIN_LABELS } from "@/data/dashboard/ui";
import { login } from "@/lib/admin-actions";
import Link from "next/link";

export function LoginForm({ nextPath }: { nextPath?: string }) {
  const [state, formAction, isPending] = useActionState(login, {});
  const captcha = useCommentCaptcha();

  const captchaError =
    state.error === "captcha_wrong"
      ? LOGIN_LABELS.captchaWrong
      : state.error === "captcha_expired"
        ? LOGIN_LABELS.captchaExpired
        : undefined;

  const refreshCaptcha = captcha.refresh;

  useEffect(() => {
    if (state.error) refreshCaptcha();
  }, [state, refreshCaptcha]);

  const loginFailed = state.error === "invalid";

  return (
    <form action={formAction} noValidate className="mt-6 space-y-4">
      {nextPath ? <input type="hidden" name="next" value={nextPath} /> : null}
      {loginFailed ? (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-[13px] font-bold leading-6 text-destructive">
          {LOGIN_LABELS.invalid}
        </p>
      ) : null}
      <div className="space-y-1.5">
        <Label htmlFor="login-username" className="font-sans text-[13px] font-bold text-card-foreground">
          {LOGIN_LABELS.username}
        </Label>
        <Input
          id="login-username"
          name="username"
          type="text"
          dir="ltr"
          autoComplete="username"
          required
          placeholder={LOGIN_LABELS.usernamePlaceholder}
          className="h-11 rounded-xl bg-card font-sans text-base text-card-foreground placeholder:text-muted-foreground"
          aria-invalid={state.error === "invalid"}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="login-password" className="font-sans text-[13px] font-bold text-card-foreground">
          {LOGIN_LABELS.password}
        </Label>
        <Input
          id="login-password"
          name="password"
          type="password"
          dir="ltr"
          autoComplete="current-password"
          required
          placeholder={LOGIN_LABELS.passwordPlaceholder}
          className="h-11 rounded-xl bg-card font-sans text-card-foreground placeholder:text-muted-foreground"
          aria-invalid={state.error === "invalid"}
        />
      </div>

      <CommentCaptcha
        idPrefix="login"
        imageUrl={captcha.imageUrl}
        status={captcha.status}
        value={captcha.answer}
        onValueChange={captcha.setAnswer}
        onRefresh={captcha.refresh}
        onImageLoad={captcha.onImageLoad}
        onImageError={captcha.onImageError}
        error={captchaError}
      />
      <input type="hidden" name="captchaAnswer" value={captcha.answer} />

      <Button
        type="submit"
        disabled={isPending}
        className="mt-1 h-11 w-full gap-2 rounded-xl font-sans text-[13px] font-black shadow-lg shadow-primary/20 hover:bg-primary/90 motion-reduce:transition-none"
      >
        {isPending ? "در حال ورود…" : LOGIN_LABELS.submit}
      </Button>

      <p className="text-center font-sans text-[11px] leading-5 text-muted-foreground">
        دسترسی فقط برای مدیران تک یار است. در صورت فراموشی گذرواژه از{" "}
        <Link href="/contact" className="font-bold text-primary underline-offset-4 hover:underline">
          صفحه تماس
        </Link>{" "}
        کمک بگیرید.
      </p>
    </form>
  );
}
