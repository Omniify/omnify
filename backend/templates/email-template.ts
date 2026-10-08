export const EmailTemplate = (resetToken: string) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Password Change Verification</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f6f8; font-family: Arial, sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">

        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; margin:40px 0; border-radius:10px; padding:40px;">
          
          <tr>
            <td align="center" style="padding-bottom:20px;">
              <h2 style="margin:0; color:#0f172a;">Healvora</h2>
              <p style="margin:5px 0 0 0; color:#64748b; font-size:14px;">
                Secure Healthcare Management
              </p>
            </td>
          </tr>

          <tr>
            <td align="center">
              <h3 style="color:#111827;">Password Change Verification</h3>
              <p style="color:#6b7280; font-size:14px;">
                Use the verification code below to confirm your password change request.
              </p>
            </td>
          </tr>

          <!-- OTP -->
          <tr>
            <td align="center" style="padding:30px 0;">
              <div style="
                display:inline-block;
                background:#0f172a;
                color:#ffffff;
                font-size:28px;
                letter-spacing:8px;
                padding:15px 30px;
                border-radius:8px;
                font-weight:bold;">
                ${resetToken}
              </div>
            </td>
          </tr>

          <!-- Reset Button -->
          <tr>
            <td align="center" style="padding:20px 0;">
              <a href="https://omnify.com/reset-password"
                 style="
                 background-color:#2563eb;
                 color:#ffffff;
                 text-decoration:none;
                 padding:12px 25px;
                 border-radius:6px;
                 font-size:14px;
                 font-weight:bold;
                 display:inline-block;">
                 Change Password
              </a>
            </td>
          </tr>

          <!-- Info -->
          <tr>
            <td align="center">
              <p style="color:#6b7280; font-size:13px;">
                This code will expire in 10 minutes.
              </p>
              <p style="color:#6b7280; font-size:13px;">
                If you did not request this, please ignore this email.
              </p>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding-top:30px; border-top:1px solid #e5e7eb;">
              <p style="font-size:12px; color:#9ca3af;">
                © 2026 OmniFy · 
              </p>
            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>

</body>
</html>
`;
};