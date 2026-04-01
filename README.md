# HotFlix - Монголын кино стриминг платформ

HotFlix бол Монголын шилдэг кино стриминг платформ юм. Next.js, Supabase, Tailwind CSS ашиглан хөгжүүлсэн бөгөөд орчин үеийн дизайн, гишүүнчлэлийн систем, админ хянах хэсэгтэй.

## Технологи

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend/Database**: Supabase (PostgreSQL + Auth + Storage)
- **UI Components**: shadcn/ui + Lucide React
- **Styling**: Tailwind CSS (Dark mode)
- **Language**: Монгол (UI, buttons, labels)

## Үндсэн боломжууд

### 🎬 Нийтийн хуудаснууд

- **Нүүр хуудас**: Онцлох кино, тренд кино, төрлүүд
- **Кино жагсаалт**: Grid view, төрөлөөр шүүх, хайлт
- **Кино дэлгэрэнгүй**: Video player, тайлбар, үнэлгээ
- **Нэвтрэх/Бүртгүүлэх**: Supabase auth

### 👥 Гишүүнчлэлийн систем

- Нэвтрээгүй хэрэглэгч: "Нэвтэрч орно уу"
- Нэвтэрсэн гишүүн биш: "Гишүүн болоод үзнэ үү"
- Идэвхитэй гишүүн: Бүх кинонуудыг үзэх боломж

### 🛡️ Админ хянах хэсэг

- **Dashboard**: Нийт кино, хэрэглэгч, үзэлтийн статистик
- **Кино CRUD**: Нэмэх, засварлах, устгах
- **Хэрэглэгч удирдлага**: Роль өөрчлөх, гишүүнчлэл олгох
- **Sidebar navigation**: Dashboard, Movies, Users, Settings

### 🎨 UI/UX

- Netflix-style dark theme
- Responsive design (mobile + desktop)
- Smooth animations & hover effects
- Loading skeletons
- Toast notifications

## Database Schema

```sql
users (id, email, role, created_at)
movies (id, title, description, image_url, video_url, category, created_at)
memberships (id, user_id, is_active, expires_at, created_at)
```

## Суулгах заавар

### 1. Repository clone хийх

```bash
git clone <repository-url>
cd hotflix
```

### 2. Dependencies суулгах

```bash
npm install
```

### 3. Supabase тохируулах

1. [Supabase](https://supabase.com) дээр шинэ проект үүсгэнэ
2. `database/schema.sql` файлын агуулгыг Supabase SQL Editor-д оруулж ажиллуулна
3. `database/storage-setup.sql` файлын агуулгыг Supabase SQL Editor-д оруулж ажиллуулна
4. Supabase төслийнхөө тохиргооос API keys-г авна
5. `.env.local` файл үүсгээд дараах мөрийг нэмнэ:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Development сервер эхлүүлэх

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) дээр нээж үзнэ үү.

## Хэрэглээний заавар

### Админ хэрэглэгч болох

1. Системд анх удаа нэвтрэх
2. Supabase дээр `users` хүснэгтээс өөрийн `role`-г `admin` болгох
3. Системд дахин нэвтрэх
4. `/admin` хуудас руу орох боломжтой болно

### Кино нэмэх

1. Админ хэсэгт нэвтрэх
2. "Кинонууд" → "Шинэ кино" товчлах
3. Киноны мэдээллийг оруулах (нэр, тайлбар, төрөл)
4. Зураг файлыг шууд upload хийх
5. Видео-ны URL-г оруулах

### Гишүүнчлэл олгох

1. Админ хэсэгт нэвтрэх
2. "Хэрэглэгчид" хуудас руу орох
3. Хэрэглэгчийн "Олгох" товчийг дарах

## Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── admin/          # Админ хэсэг
│   ├── auth/           # Нэвтрэх хуудас
│   ├── movies/         # Кино хуудаснууд
│   └── layout.tsx      # Үндсэн layout
├── components/
│   ├── Admin/          # Админ компонентүүд
│   ├── Auth/           # Нэвтрэх компонентүүд
│   ├── Layout/         # Navbar, Footer
│   ├── Movie/          # Кино компонентүүд
│   └── ui/             # shadcn/ui компонентүүд
├── contexts/
│   └── AuthContext.tsx # Authentication context
└── lib/
    └── supabase.ts     # Supabase client
```

## Features

- ✅ Next.js 14 App Router
- ✅ TypeScript
- ✅ Supabase Authentication & Database
- ✅ Supabase Storage (Image Upload)
- ✅ Tailwind CSS + Dark mode
- ✅ Responsive design
- ✅ Admin panel with CRUD
- ✅ Membership system
- ✅ Mongolian language UI
- ✅ Modern Netflix-like design
- ✅ Image upload with progress indicators
- ✅ Image preview

## Deploy

### Vercel дээр deploy хийх

1. GitHub-д repository push хийх
2. [Vercel](https://vercel.com) дээр шинэ проект үүсгэх
3. GitHub repository-г холбох
4. Environment variables-г тохируулах
5. Deploy хийх

### Бусад platform

- Railway, Netlify, AWS Amplify зэрэг платформууд дээр ч deploy хийх боломжтой.
