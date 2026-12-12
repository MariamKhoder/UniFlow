# Campus Flow 🎓

## About The Project

Campus Flow هو تطبيق لإدارة الحياة الجامعية، بيساعد الطلاب ينظموا الكورسات والمهام الدراسية ويتابعوا تفاصيل كل Course وTask من مكان واحد.

المشروع معمول باستخدام React.js، ومتقسم بين 5 أعضاء، وكل عضو مسؤول عن جزء معين من التطبيق.

---

# 📑 Table of Contents

1. [Team Members & Responsibilities](#1-team-members--responsibilities)
2. [Technologies Used](#2-technologies-used)
3. [Project Structure](#3-project-structure)
4. [Member 1 – Infrastructure, Profile & Theme](#4-member-1--infrastructure-profile--theme)
5. [Member 2 – Layout & Dashboard](#5-member-2--layout--dashboard)
6. [Member 3 – Courses Management](#6-member-3--courses-management)
7. [Member 4 – Tasks Management](#7-member-4--tasks-management)
8. [Member 5 – Details, Search & Shared Components](#8-member-5--details-search--shared-components)
9. [How to Run the Project](#9-how-to-run-the-project)

---

# 1. Team Members & Responsibilities

المشروع متقسم على 5 أعضاء، وكل عضو مسؤول عن مجموعة Features معينة.

| Member | Responsibilities |
|---|---|
| Member 1 | Infrastructure, Profile, Theme & Bonus |
| Member 2 | Layout, Navigation, Routing & Dashboard |
| Member 3 | Courses CRUD |
| Member 4 | Tasks CRUD & Status Management |
| Member 5 | Details Pages, Search, Filter, Sort & Shared Components |

---

# 2. Technologies Used

| Technology | الاستخدام |
|---|---|
| React.js | بناء واجهة المستخدم |
| JavaScript | كتابة منطق التطبيق |
| React Hooks | إدارة الحالة والتعامل مع الـ Components |
| React Router | التنقل بين صفحات المشروع |
| Axios | التعامل مع الـ API |
| JSON Server | إنشاء Mock API |
| Context API | مشاركة البيانات بين أجزاء التطبيق |
| CSS | تنسيق الواجهة |
| CSS Modules | تنظيم وعزل تنسيقات الـ Components |

---

# 3. Project Structure

التنظيم العام لملفات المشروع:

```text
campus-flow/
│
├── db.json
├── package.json
├── package-lock.json
├── index.html
│
└── src/
    │
    ├── api/
    │   ├── axiosClient.js
    │   └── testApi.js
    │
    ├── assets/
    │
    ├── components/
    │   ├── common/
    │   │   ├── Button.jsx
    │   │   ├── ConfirmModal.jsx
    │   │   ├── ConfirmModal.module.css
    │   │   ├── Input.jsx
    │   │   └── Modal.jsx
    │   │
    │   └── layout/
    │       ├── MainLayout.jsx
    │       ├── Navbar.jsx
    │       └── Sidebar.jsx
    │
    ├── context/
    │   └── AppContext.jsx
    │
    ├── hooks/
    │   └── useDashboardData.js
    │
    ├── pages/
    │   ├── Dashboard/
    │   │   └── ...
    │   │
    │   ├── Profile/
    │   │   ├── Profile.jsx
    │   │   └── Profile.module.css
    │   │
    │   └── NotFound/
    │       └── ...
    │
    ├── routes/
    │   ├── AppRoutes.jsx
    │   └── Placeholder.jsx
    │
    ├── services/
    │
    ├── App.jsx
    ├── App.css
    ├── main.jsx
    └── index.css

```

كل عضو مسؤول عن تنظيم الملفات الخاصة بالجزء بتاعه بالتنسيق مع باقي الفريق.

---

# 4. Member 1 – Infrastructure, Profile & Theme

**المسؤوليات:** تجهيز أساس المشروع، إدارة البيانات المشتركة، صفحة المستخدم، والـ Theme.

## 4.1 Mock API – JSON Server

استخدمنا JSON Server عشان نعمل API تجريبي نقدر نتعامل معاه أثناء تطوير المشروع من غير Backend حقيقي.

**Installation:**

```bash
npm install -D json-server@0.17.4
```

أضفنا الأمر ده في `package.json`:

```json
"server": "json-server --watch db.json --port 3000"
```

**تشغيل السيرفر:**

```bash
npm run server
```

ملف `db.json` بيحتوي على:

- `profile`: بيانات المستخدم والـ Theme.
- `courses`: بيانات الكورسات.
- `tasks`: بيانات المهام.

## 4.2 Axios Configuration

**File:** `src/api/axiosClient.js`

عملنا Axios Instance واحدة عشان نستخدمها في الاتصال بالـ API بدل تكرار الإعدادات في كل ملف.

```jsx
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
```

## 4.3 Global State Management – Context API

**File:** `src/context/AppContext.jsx`

استخدمنا Context API عشان البيانات المشتركة تبقى متاحة لأي Component من غير ما نفضل نبعت Props بين مستويات كتير.

الـ Context مسؤول عن:

- بيانات Profile.
- بيانات Courses وTasks.
- وظائف إضافة وتعديل وحذف العناصر.
- تحديث بيانات المستخدم.
- إدارة الـ Theme.

ربطنا الـ Provider بالتطبيق في `main.jsx`:

```jsx
<AppProvider>
  <App />
</AppProvider>
```

وللوصول للبيانات بنستخدم:

```jsx
import { useApp } from "../context/AppContext";

const { profile, updateProfile, theme, toggleTheme } = useApp();
```

## 4.4 User Profile

**Files:**
- `src/pages/Profile.jsx`
- `src/pages/Profile.module.css`

عملنا صفحة Profile تسمح للمستخدم إنه:

- يشوف بياناته.
- يعدل الاسم.
- يعدل البريد الإلكتروني.
- يعدل اسم الجامعة.
- يحفظ التعديلات في الـ Mock API.

**طريقة التعديل:**

1. بنجيب البيانات من Context.
2. بنعرضها داخل Form.
3. بنحدث الـ State لما المستخدم يغير أي Input.
4. بنستدعي `updateProfile()` عند الضغط على Save Changes.
5. التعديلات بتتحفظ في JSON Server.

## 4.5 Light & Dark Theme

أضفنا إمكانية التبديل بين الوضع الفاتح والداكن.

استخدمنا CSS Variables في `index.css` عشان نتحكم في الألوان من مكان واحد.

مثال:

```css
:root {
  --bg-color: #f8fafc;
  --text-color: #1e293b;
  --card-color: #ffffff;
}

:root[data-theme="dark"] {
  --bg-color: #0f172a;
  --text-color: #f1f5f9;
  --card-color: #1e293b;
}
```

الـ Theme بيتدار من Context، والاختيار بيتحفظ في بيانات المستخدم.

## 4.6 CSS Modules

استخدمنا CSS Modules عشان كل Component يبقى ليه Styles خاصة بيه، ونتجنب تعارض أسماء الـ Classes بين الصفحات.

مثال:

```jsx
import styles from "./Profile.module.css";

<section className={styles.profilePage}>
```

## 4.7 Bonus – Reusable Confirmation Modal

**Files:**
- `src/components/common/ConfirmModal.jsx`
- `src/components/common/ConfirmModal.module.css`

عملنا Confirmation Modal قابلة لإعادة الاستخدام قبل تنفيذ العمليات اللي محتاجة تأكيد، زي حذف Course أو Task.

**التقنيات المستخدمة:**

- `createPortal`: لعرض الـ Modal داخل `document.body`.
- `useRef`: للوصول لزرار Confirm.
- `useEffect`: لعمل Auto Focus على زرار Confirm عند فتح النافذة.
- CSS Modules: لتنسيق الـ Modal بشكل مستقل.

### Component Props

| Prop | الوظيفة |
|---|---|
| `isOpen` | التحكم في ظهور النافذة |
| `title` | عنوان النافذة |
| `message` | الرسالة المعروضة |
| `onConfirm` | الوظيفة اللي تتنفذ عند التأكيد |
| `onCancel` | الوظيفة اللي تتنفذ عند الإلغاء |

### How to Use ConfirmModal

**1. Import:**

```jsx
import ConfirmModal from "../components/common/ConfirmModal";
```

**2. Create State:**

```jsx
const [showModal, setShowModal] = useState(false);
```

**3. Open Modal:**

```jsx
<button onClick={() => setShowModal(true)}>
  Delete
</button>
```

**4. Create Delete Handler:**

```jsx
const handleDelete = async () => {
  await deleteItem(id);
  setShowModal(false);
};
```

`deleteItem` هنا مثال، وكل عضو هيستخدم دالة الحذف الموجودة في صفحته.

**5. Render Modal:**

```jsx
<ConfirmModal
  isOpen={showModal}
  title="Delete Item"
  message="Are you sure you want to delete this item?"
  onConfirm={handleDelete}
  onCancel={() => setShowModal(false)}
/>
```

كده أي عضو مسؤول عن Courses أو Tasks يقدر يستخدم نفس الـ Component بدل ما يعمل Confirmation Modal جديدة.

---

# 5. Member 2 – Layout & Dashboard

**المسؤوليات:** تنظيم شكل التطبيق والتنقل بين الصفحات.

## 5.1 Layout

- إنشاء Layout الأساسي للتطبيق.
- إنشاء Navbar.
- إنشاء Sidebar.
- تنظيم شكل الصفحات داخل الـ Layout.

## 5.2 Routing

- إعداد React Router.
- تحديد Routes الخاصة بالصفحات.
- إنشاء Not Found Page للتعامل مع الروابط غير الموجودة.

## 5.3 Dashboard

إنشاء Dashboard تعرض ملخصًا عن بيانات المشروع وتساعد المستخدم يتنقل للوظائف المختلفة.

### Files

- `components/layout/`
- `pages/Dashboard.jsx`
- `pages/NotFound.jsx`

### Implementation Details

*يتم إضافة شرح التنفيذ، الكود، وصور النتيجة هنا بواسطة Member 2.*

---

# 6. Member 3 – Courses Management

**المسؤوليات:** تنفيذ عمليات إدارة الكورسات.

## 6.1 Courses CRUD

- عرض كل الكورسات.
- إضافة Course جديد.
- تعديل بيانات Course.
- حذف Course.

## 6.2 Course Information

عرض البيانات الأساسية لكل Course، زي الاسم والكود والمدرس والوصف.

### Files

*يتم إضافة أسماء الملفات الفعلية هنا بواسطة Member 3.*

### Implementation Details

*يتم إضافة شرح التنفيذ، الكود، وصور النتيجة هنا بواسطة Member 3.*

---

# 7. Member 4 – Tasks Management

**المسؤوليات:** تنفيذ وإدارة المهام الدراسية.

## 7.1 Tasks CRUD

- عرض كل المهام.
- إضافة Task جديدة.
- تعديل بيانات Task.
- حذف Task.

## 7.2 Task Status Management

إمكانية تغيير حالة المهمة، زي:

- To Do
- In Progress
- Completed

### Files

*يتم إضافة أسماء الملفات الفعلية هنا بواسطة Member 4.*

### Implementation Details

*يتم إضافة شرح التنفيذ، الكود، وصور النتيجة هنا بواسطة Member 4.*

---

# 8. Member 5 – Details, Search & Shared Components

**المسؤوليات:** تنفيذ صفحات التفاصيل والبحث والمكونات المشتركة.

## 8.1 Course Details

عرض تفاصيل كل Course بشكل منفصل.

## 8.2 Task Details

عرض تفاصيل كل Task بشكل منفصل.

## 8.3 Search, Filter & Sort

- البحث عن العناصر.
- تصفية النتائج حسب معايير معينة.
- ترتيب النتائج حسب البيانات المطلوبة.

## 8.4 Shared Components

إنشاء Components قابلة لإعادة الاستخدام، مثل:

- Loader
- Error Message
- Empty State
- Badges

### Files

*يتم إضافة أسماء الملفات الفعلية هنا بواسطة Member 5.*

### Implementation Details

*يتم إضافة شرح التنفيذ، الكود، وصور النتيجة هنا بواسطة Member 5.*

---

# 9. How to Run the Project

لتشغيل المشروع على جهازك:

## Step 1 – Install Dependencies

```bash
npm install
```

## Step 2 – Start JSON Server

افتح Terminal وشغل:

```bash
npm run server
```

السيرفر هيشتغل على:

`http://localhost:3000`

## Step 3 – Start React Application

افتح Terminal تاني وشغل:

```bash
npm run dev
```

افتح الرابط اللي Vite هيظهره.

---

# Final Notes

- كل عضو مسؤول عن تحديث الجزء الخاص بيه في الـ README.
- لازم نتفق على أسماء الـ API والـ Functions المشتركة قبل استخدامها.
- يفضل استخدام المكونات المشتركة بدل تكرار نفس الكود.
- أي تعديل على الملفات المشتركة لازم يتنسق مع باقي الفريق.

**Project:** Campus Flow

**Team Size:** 5 Members
