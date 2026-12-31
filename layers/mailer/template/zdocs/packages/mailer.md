# Transactional Email (Nodemailer)

`src/lib/mailer.ts` creates a lazy SMTP transporter validated from environment variables and exposes a typed `sendEmail()` helper.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `sendEmail({ to, subject, text, html })` with both `text` and `html` | HTML-only emails without plain-text fallback | Improves deliverability and accessibility across mail clients |
| Local Mailpit (`SMTP_HOST=127.0.0.1`, `SMTP_PORT=1025`, empty auth) | Pointing local dev at production SMTP credentials | Prevents accidentally emailing real users during testing |
| Env-injected `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Hardcoded provider keys or personal email addresses | Keeps templates portable across SES, Postmark, Resend SMTP, and self-hosted relays |
