# سامانه حاضری مکتب

ثبت روزانه حضور شاگردان به تفکیک صنف، گزارش ماهانه، چاپ و ذخیرهٔ ابری با Firebase. بدون سرور؛ کافی است `index.html` روی یک آدرس HTTPS باز شود (مثلاً GitHub Pages).

## امکانات

- داشبورد: نرخ حضور امروز، روند ۱۴ روزه، غایبان امروز، هشدار غیبت‌های متوالی و آخرین فعالیت‌ها
- حاضری روزانه: حاضر، دیرآمده، غایب، رخصت، یادداشت جلسه، فیلتر و جستجو، کپی از روز قبل، حاضری گروهی و متن غایبان
- گزارش ماهانه: ماتریس شاگردان و روزها، خروجی CSV، چاپ، و PDF رسمی A4 با فونت وزیرمتن تعبیه‌شده در دو نسخهٔ فارسی («PDF رسمی») و عربی («كشف الحضور»)
- صنف‌ها و شاگردان: ساخت، ویرایش و حذف صنف؛ افزودن تکی یا گروهی؛ انتقال شاگرد به صنف دیگر
- معلمان: حساب جدا برای هر معلم با صنف‌های مجاز و مجوزهای خروجی و «فقط امروز»
- تنظیمات: نام مکتب، پشتیبان JSON و بازیابی
- حالت روشن و تاریک
- طراحی واکنش‌گرا: منوی پایین و کارت‌های لمسی در موبایل، منوی کناری و جدول‌ها در کامپیوتر

## ذخیره‌سازی

- داده‌ها در Firestore ذخیره می‌شوند:
  - `teachers/{uid مدیر}` شامل همه صنف‌ها، شاگردان و سوابق حاضری (به صورت JSON)
  - `profiles/{uid}` شامل نقش (مدیر یا معلم)، صنف‌های مجاز و مجوزها
- هر حساب یک نسخهٔ محلی جدا در مرورگر دارد تا برنامه بدون اینترنت هم نمایش داده شود.

## قانون‌های امنیتی Firestore

در Firebase Console، بخش Firestore Database، تب Rules، این متن را قرار دهید و Publish کنید:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function myOwner() {
      return exists(/databases/$(database)/documents/profiles/$(request.auth.uid))
        ? get(/databases/$(database)/documents/profiles/$(request.auth.uid)).data.owner
        : null;
    }
    match /teachers/{owner} {
      allow read, write: if request.auth != null
        && (request.auth.uid == owner || myOwner() == owner);
    }
    match /profiles/{uid} {
      allow read: if request.auth != null
        && (request.auth.uid == uid || resource.data.owner == request.auth.uid);
      allow create, update: if request.auth != null
        && (request.auth.uid == uid || request.resource.data.owner == request.auth.uid);
    }
  }
}
```

## انتشار در GitHub Pages

۱. در مخزن، بخش **Settings ← Pages** را باز کنید.
۲. Source را **Deploy from a branch** و شاخه **main** با پوشهٔ **/ (root)** انتخاب کنید.
۳. پس از چند دقیقه، سامانه روی `https://<نام-کاربری>.github.io/<نام-مخزن>/` در دسترس است.

## ساختار فایل‌ها

- `index.html`: ساختار صفحه
- `styles.css`: ظاهر، رنگ‌ها و چیدمان
- `core.js`: تقویم شمسی، مدل داده، محاسبات، همگام‌سازی Firestore و حساب‌ها
- `app.js`: صفحه‌ها، دکمه‌ها، پنجره‌ها و راه‌اندازی برنامه
- `pdf.js`: ساخت PDF برداری (شکل‌دهی حروف فارسی و عربی، چیدمان A4)؛ فقط هنگام گرفتن PDF بارگذاری می‌شود
- `pdf-data.js`: فونت وزیرمتن (سه وزن) و لوگوی چاپ در PDF؛ همراه `pdf.js` بارگذاری می‌شود
