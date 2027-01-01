<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>{{ $mailSubject }}</title>
</head>
<body style="margin:0;padding:0;background:#FFF9F0;font-family:Georgia,serif;color:#302020;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FFF9F0;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background:#FFFDF9;border:1px solid #D4AF37;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background:#800000;padding:24px;text-align:center;border-bottom:3px solid #D4AF37;">
              <p style="margin:0;color:#E2C15A;font-size:12px;letter-spacing:2px;text-transform:uppercase;">Jai Shri Shyam</p>
              <h1 style="margin:8px 0 0;color:#FFF9F0;font-size:22px;font-weight:600;">Khatu Shyam Geelong</h1>
              <p style="margin:4px 0 0;color:#EFE2B8;font-size:12px;">Cultural and Educational Society, Australia</p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 32px;font-family:Arial,Helvetica,sans-serif;">
              <h2 style="margin:0 0 12px;color:#800000;font-family:Georgia,serif;font-size:20px;">{{ $heading }}</h2>
              <p style="margin:0 0 18px;font-size:14px;line-height:1.65;color:#302020;white-space:pre-line;">{{ $bodyText }}</p>

              @if(!empty($details))
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FFF9F0;border:1px solid #EFE2B8;border-radius:8px;margin-bottom:20px;">
                @foreach($details as $label => $value)
                <tr>
                  <td style="padding:9px 14px;border-bottom:1px solid #EFE2B8;font-size:12px;font-weight:bold;color:#5A4646;width:40%;">{{ $label }}</td>
                  <td style="padding:9px 14px;border-bottom:1px solid #EFE2B8;font-size:13px;color:#302020;">{{ $value }}</td>
                </tr>
                @endforeach
              </table>
              @endif

              @if($ctaUrl && $ctaLabel)
              <p style="margin:18px 0 6px;">
                <a href="{{ $ctaUrl }}" style="display:inline-block;background:#D4AF37;color:#302020;text-decoration:none;font-size:13px;font-weight:bold;padding:10px 22px;border-radius:999px;">{{ $ctaLabel }}</a>
              </p>
              @endif
            </td>
          </tr>
          <tr>
            <td style="background:#FBF2E3;padding:16px 24px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#7D6868;border-top:1px solid #EFE2B8;">
              हारे का सहारा, बाबा श्याम हमारा।<br/>
              Copyright © 2027 Khatu Shyam Geelong – Cultural and Educational Society. Geelong, Victoria, Australia.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
