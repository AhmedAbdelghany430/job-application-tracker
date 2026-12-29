# Job Application Tracker (React)

**Live demo:** https://ahmedabdelghany430.github.io/job-application-tracker/

A small React app for keeping track of job applications: add each application you send, see how many are in each stage, and move them along as you hear back. Everything is saved in the browser, so the list is still there when you come back.

![Job Application Tracker](docs/screenshot.png)

I built this while learning React, to practise the parts I use most: components, props, state, events, lists, and a custom hook.

## Features

- Add an application (company, role, status) with a controlled form
- Status per application: Applied, Interview, Offer, Rejected, changeable from the list
- Counters for the total and for each status
- Filter the list by status
- Delete an application
- Data saved in `localStorage`, so a reload keeps your list
- Small responsive layout that works on a phone

## Tech

React 19, Vite, plain CSS and JavaScript (no UI library, no backend).

## Run it

```bash
git clone https://github.com/AhmedAbdelghany430/job-application-tracker.git
cd job-application-tracker
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

To check the production build:

```bash
npm run build     # writes the static site to dist/
npm run preview   # serves dist/ locally
```

## How it is put together

```
src/main.jsx                 entry point: mounts <App /> into index.html
src/App.jsx                  holds the list and the active filter, passes data down
src/constants.js             the four statuses and a few sample rows
src/hooks/useLocalStorage.js custom hook: useState + useEffect + localStorage
src/components/ApplicationForm.jsx  controlled form that calls onAdd
src/components/StatsBar.jsx         one counter per status
src/components/ApplicationList.jsx  filter buttons + the list (or the empty message)
src/components/ApplicationCard.jsx  one row: company, role, date, status, delete
src/App.css / src/index.css         layout, colours, responsive rules
```

Data flow is one way: `App` owns the state and the functions that change it, the components below receive the data as props and call those functions back up. The list is saved under the `job-applications` key in `localStorage` by `useLocalStorage`.

## Notes

- The three sample rows are there so the app is not empty on the first run. Delete them and add your own.
- No backend and no accounts: the data belongs to the browser you use.
- The app is small on purpose, so every file can be read in a couple of minutes.

---

# متتبع طلبات التقديم (React)

**نسخة شغالة للتجربة:** https://ahmedabdelghany430.github.io/job-application-tracker/

تطبيق صغير بـ React لمتابعة طلبات التقديم على الوظايف: تضيف كل طلب بتقدّمه، وتشوف كل مرحلة فيها كام طلب، وتنقل الطلب من مرحلة للتانية لما تيجي الردود. كل حاجة محفوظة في المتصفح، فالقائمة بتفضل موجودة لما ترجع تفتح التطبيق.

بنيت التطبيق ده وأنا بتعلم React، عشان أتدرب على الحاجات اللي بستخدمها أكتر: الكومبوننتس، الـ props، الـ state، الأحداث، القوايم، والـ custom hook.

## المميزات

- إضافة طلب جديد (الشركة، الوظيفة، الحالة) من خلال فورم متحكم فيه (controlled form)
- حالة لكل طلب: Applied و Interview و Offer و Rejected، وتقدر تغيّرها من القائمة
- عدادات للعدد الكلي ولكل حالة
- فلترة القائمة حسب الحالة
- حذف أي طلب
- البيانات محفوظة في `localStorage`، فإعادة تحميل الصفحة مش بتمسح القائمة
- تصميم بسيط بيشتغل على الموبايل

## التقنيات

React 19 و Vite و CSS و JavaScript عادي (من غير مكتبة واجهة، ومن غير باك اند).

## التشغيل

```bash
git clone https://github.com/AhmedAbdelghany430/job-application-tracker.git
cd job-application-tracker
npm install
npm run dev
```

بعد كده افتح العنوان اللي Vite هيطبعه (غالباً http://localhost:5173).

وللتأكد من نسخة الإنتاج:

```bash
npm run build     # بيطلع الموقع الثابت في dist/
npm run preview   # بيشغّل dist/ محلياً
```

## تركيب المشروع

```
src/main.jsx                 نقطة البداية: بيركّب <App /> جوه index.html
src/App.jsx                  فيه القائمة والفلتر، وبيبعت البيانات للكومبوننتس
src/constants.js             الحالات الأربعة وكام صف تجريبي
src/hooks/useLocalStorage.js هوك صغير: useState و useEffect و localStorage
src/components/ApplicationForm.jsx  الفورم المتحكم فيه، بينادي onAdd
src/components/StatsBar.jsx         عداد لكل حالة
src/components/ApplicationList.jsx  أزرار الفلترة والقائمة (أو رسالة إن مفيش حاجة)
src/components/ApplicationCard.jsx  صف واحد: الشركة، الوظيفة، التاريخ، الحالة، الحذف
src/App.css / src/index.css         التنسيق والتصميم وقواعد الموبايل
```

البيانات بتتحرك في اتجاه واحد: `App` هو اللي شايل الـ state والدوال اللي بتغيّره، والكومبوننتس اللي تحته بتاخد البيانات كـ props وبتنادي الدوال دي. القائمة محفوظة تحت المفتاح `job-applications` في `localStorage` عن طريق `useLocalStorage`.

## ملاحظات

- الصفوف التجريبية التلاتة موجودة عشان التطبيق ميبقاش فاضي أول مرة. امسحها وضيف صفوفك.
- مفيش باك اند ولا حسابات: البيانات بتاعة المتصفح اللي بتستخدمه.
- التطبيق صغير بالقصد، عشان كل ملف يتقرأ في دقيقتين.
