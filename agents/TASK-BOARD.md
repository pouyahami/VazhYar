# تخته کار واژیار — Agent Task Board

آخرین به‌روزرسانی: ۱۶ دسامبر ۲۰۲۶ (بعد از اضافه شدن Orchestrator + Learners + Lesson Teacher)

## اولویت فوری

| ID | تسک | نقش مسئول | اولویت | وضعیت | خروجی مورد انتظار |
|----|-----|-----------|--------|-------|-------------------|
| T01 | ساخت سیستم ایجنت‌ها (پایه) | Site Manager | P0 | Done | پوشه agents/ اولیه |
| T01b | اضافه کردن Orchestrator + ۴ زبان‌آموز + استاد پایانی | Orchestrator / Site Manager | P0 | Done | نقش‌های جدید |
| T02 | استخراج فهرست رسمی ۱۰۴ درس A0+A1 | Curriculum Expert | P0 | Done | docs/A0-A1-LESSON-INVENTORY-DETAILED.md |
| T03 | بازنویسی کامل ۳ درس نمونه A1 طبق استاندارد | Curriculum Expert | P0 | Done | src/data/a1FullSampleLessons.ts |
| T08 | تست مسیر A0 توسط زبان‌آموز مبتدی و گزارش مشکلات | Learner A0 | P0 | Todo | گزارش در outputs/ |
| T09 | تست ۲–۳ درس A1 توسط زبان‌آموز A1 | Learner A1 | P1 | Todo | گزارش مشکلات محتوا/قالبی |
| T04 | تقویت صفحه /method و /features | Content Writer | P1 | Done | متن آماده + meta |
| T05 | برنامه کلمات کلیدی فارسی + انگلیسی | SEO Specialist | P1 | Done | docs/SEO-KEYWORDS.md |
| T06 | بررسی LTR/RTL مسیر A0 | Product & UX + Tech | P1 | In progress | گزارش + پیشنهاد |
| T10 | تعریف پروتکل اتصال Lesson Teacher به انتهای درس‌ها | Tech + Curriculum | P2 | Todo | پیشنهاد پیاده‌سازی |

## Backlog

- یکپارچه‌سازی دو مسیر A0
- تست توسط Learner B1 و B2
- Structured data
- استراتژی retention
- اتصال واقعی Lesson Teacher به UI درس

## قوانین

- وقتی فقط «ادامه بده» گفته شود، Orchestrator تصمیم می‌گیرد بعدی چه باشد.
- گزارش‌های زبان‌آموزان شبیه‌سازی‌شده اولویت بالا دارند.
- Site Manager تخته را مرتب نگه می‌دارد.
