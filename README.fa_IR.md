<div align="center">

<img src="./media/v2x-ui-logo.svg" alt="v2x-ui Logo" width="720" />

<br/><br/>

[![GitHub Release](https://img.shields.io/github/v/release/v2hype/v2x-ui?style=for-the-badge&color=2563eb&labelColor=090c14)](https://github.com/v2hype/v2x-ui/releases/latest)
[![Telegram Channel](https://img.shields.io/badge/Telegram-@v2hype-26A5E4?style=for-the-badge&logo=telegram&logoColor=white&labelColor=090c14)](https://t.me/v2hype)
[![GitHub](https://img.shields.io/badge/GitHub-v2hype-181717?style=for-the-badge&logo=github&logoColor=white&labelColor=090c14)](https://github.com/v2hype)
[![License](https://img.shields.io/github/license/v2hype/v2x-ui?style=for-the-badge&color=3b82f6&labelColor=090c14)](./LICENSE)

**پنل کنترل مدرن، سریع و حرفه‌ای مدیریت پروکسی بر پایه Xray-core — با طراحی جدید مشکی-آبی / سفید-آبی، پشتیبانی از تمامی پروتکل‌های روز، مدیریت چندنود و ربات تلگرام و دیسکورد داخلی.**

[English](./README.md) • [فارسی](./README.fa_IR.md)

</div>

---

<div dir="rtl">

## نصب سریع (تک‌خطی)

برای نصب روی سرور لینوکس (Ubuntu 20+، Debian 11+، CentOS/Alma/Rocky 8+، Fedora یا Arch) دستور زیر را با دسترسی `root` اجرا کنید:

</div>

```bash
bash <(curl -Ls https://raw.githubusercontent.com/v2hype/v2x-ui/main/install.sh)
```

<div dir="rtl">

### نصب نسخه مشخص

</div>

```bash
VERSION=v1.0.0 bash <(curl -Ls "https://raw.githubusercontent.com/v2hype/v2x-ui/main/install.sh") "$VERSION"
```

---

<div dir="rtl">

## ویژگی‌های کلیدی

- **طراحی ظاهری جدید و روان:** تم اختصاصی **مشکی و آبی** در دارک‌مود و **سفید و آبی** در لایت‌مود، صفحه لاگین شیشه‌ای جدید، منوی کناری بازطراحی‌شده با جستجوی سریع (`⌘K` / `Ctrl+K`) و نمایش یکدست و غیررنگی پروتکل‌ها.
- **پشتیبانی کامل از پروتکل‌ها:**
  - `VLESS` (Vision، Reality، XHTTP، gRPC، WS، TCP، KCP)
  - `VMess` و `Trojan`
  - `Shadowsocks` (همراه با نسخه 2022)
  - `AmneziaWG` و `WireGuard`
  - `Hysteria2` و `TUIC v5`
  - `MTProto`، `MASQUE`، `HTTP`، `Mixed`، `Tunnel`
- **مدیریت چند سرور (Multi-Node):** کنترل چندین سرور از یک پنل مرکزی با پشتیبانی از mTLS، Pin گواهی SSL و همگام‌سازی خودکار ترافیک.
- **اعمال آنی تغییرات (Hot-Reload):** اعمال تغییرات کلاینت‌ها و اینباندها از طریق gRPC بدون قطع شدن اتصالات فعال کاربران.
- **مدیریت دقیق ترافیک و محدودیت‌ها:** محاسبه مصرف آپلود/دانلود، تاریخ انقضا (همراه با تقویم شمسی)، محدودیت IP، ریست دوره‌ای (ساعتی/روزانه/هفتگی/ماهیانه) و گروه‌بندی کلاینت‌ها.
- **سرور سابسکریپشن اختصاصی:** خروجی لینک‌های Raw، JSON و Clash/Mihomo با قابلیت تغییر دامنه و SNI برای هر اینباند.
- **ربات و هشدارها:** ربات تلگرام پیشرفته، ربات دیسکورد و اطلاع‌رسانی ایمیلی برای مصرف، انقضا، وضعیت CPU/RAM و ورود به پنل.
- **پشتیبانی از دیتابیس:** SQLite به‌صورت پیش‌فرض و پشتیبانی اختیاری از PostgreSQL.

---

## نصب با داکر (Docker)

</div>

```bash
mkdir -p v2x-ui && cd v2x-ui
curl -fsSL https://raw.githubusercontent.com/v2hype/v2x-ui/main/docker-compose.yml -o docker-compose.yml
docker compose up -d
```

---

<div dir="rtl">

## منوی مدیریتی ترمینال (`x-ui`)

پس از نصب، با اجرای دستور `x-ui` در ترمینال سرور به کنسول مدیریتی **v2x-ui** دسترسی خواهید داشت:

- آپدیت مستقیم پنل و هسته Xray از مخزن گیتهاب (`v2hype/v2x-ui`)
- ریست نام کاربری، رمز عبور، پورت و مسیر ورود پنل
- دریافت و تمدید گواهی SSL (ACME / Cloudflare)
- فعال‌سازی BBR، مدیریت فایروال، محدودیت IP و مشاهده لاگ‌ها

---

## سازنده و پشتیبانی

- **کانال تلگرام:** [@v2hype](https://t.me/v2hype)
- **گیتهاب:** [github.com/v2hype](https://github.com/v2hype)

---

## لایسنس

این پروژه تحت لایسنس [GPL-3.0](./LICENSE) منتشر شده است.

</div>
