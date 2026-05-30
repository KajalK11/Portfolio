# EmailJS Setup Guide

Follow these steps so your portfolio contact form delivers messages to **kajalkatiyar2005@gmail.com**.

## 1. Create an EmailJS account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/) and sign up (free tier is enough).
2. Verify your email address.

## 2. Add an email service

1. Open **Email Services** → **Add New Service**.
2. Choose **Gmail** (recommended) and connect **kajalkatiyar2005@gmail.com**.
3. Copy the **Service ID** (e.g. `service_xxxxxxx`).

## 3. Create an email template

1. Open **Email Templates** → **Create New Template**.
2. Set **To Email** to: `{{to_email}}` or directly `kajalkatiyar2005@gmail.com`
3. Set **Reply To**: `{{reply_to}}`
4. Use this template body:

**Subject:**
```
Portfolio: {{subject}}
```

**Content:**
```
New message from your portfolio

Name: {{from_name}}
Email: {{reply_to}}

Subject: {{subject}}

Message:
{{message}}
```

5. Save and copy the **Template ID** (e.g. `template_xxxxxxx`).

## 4. Get your public key

1. Go to **Account** → **API Keys**.
2. Copy the **Public Key**.

## 5. Configure the project

1. Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

2. Fill in your values:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

3. Restart the dev server:

```bash
npm run dev
```

## 6. Test the form

1. Open [http://localhost:5173](http://localhost:5173) → **Contact**.
2. Submit a test message.
3. Check your Gmail inbox (and spam folder).

## Troubleshooting

| Issue | Fix |
|-------|-----|
| "Email service is not configured" | Ensure `.env` exists and variable names start with `VITE_` |
| 400 / template error | Template variable names must match: `from_name`, `reply_to`, `subject`, `message`, `to_email` |
| Gmail blocks sends | Re-authorize Gmail in EmailJS dashboard |
| Works locally, not on deploy | Add the same `VITE_*` env vars in Vercel/Netlify project settings |

## Production (Vercel example)

1. Project → **Settings** → **Environment Variables**
2. Add all three `VITE_EMAILJS_*` variables
3. Redeploy
