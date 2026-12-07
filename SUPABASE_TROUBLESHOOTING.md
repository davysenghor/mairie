# Supabase Permission Error - Troubleshooting Guide

## Problem: "permission denied for table actualites"

This error occurs when Row Level Security (RLS) policies block database access. Here's how to fix it.

---

## Solution Steps

### 1. Verify You're Logged In

Make sure you're properly authenticated in the admin panel:
- Go to your login page
- Sign in with your Supabase credentials
- Check the browser console for any authentication errors

### 2. Run the SQL Fix Script

Go to your Supabase dashboard:
1. Open **SQL Editor**
2. Copy and paste the content of `supabase-fix-policies.sql`
3. Click **Run**

This will:
- Remove old, conflicting policies
- Create new policies that properly separate anonymous and authenticated access
- Ensure authenticated users have full CRUD access

### 3. Verify Your Environment Variables

Create a `.env` file in your project root (if it doesn't exist):

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

**Where to find these:**
- Go to your Supabase project
- Click **Settings** → **API**
- Copy the **Project URL** and **anon public** key

### 4. Clear Browser Cache and Restart

After making changes:
```bash
# Clear local storage in browser console
localStorage.clear()

# Restart your dev server
npm run dev
```

### 5. Test Authentication Flow

1. Open browser DevTools (F12)
2. Go to **Application** → **Local Storage**
3. After logging in, you should see authentication tokens
4. In the **Console**, check: `supabase.auth.getSession()`

---

## Understanding the Fix

### What Changed

**Before:** Policies used inconsistent role checks
```sql
-- Old policies mixed different approaches
to authenticated
auth.role() = 'authenticated'
```

**After:** Clear separation with proper role-based policies
```sql
-- Anonymous users: read visible items only
TO anon USING (visible = true)

-- Authenticated users: full access
TO authenticated USING (true)
```

### How RLS Works

1. **Anonymous requests** (using anon key) → `anon` role → can only read visible items
2. **Authenticated requests** (after login) → `authenticated` role → full CRUD access
3. The Supabase client automatically uses the session token after `signInWithPassword()`

---

## Debugging Checklist

If still not working, check:

- [ ] RLS is enabled on the table: `ALTER TABLE actualites ENABLE ROW LEVEL SECURITY;`
- [ ] You're logged in (check `supabase.auth.getSession()` in console)
- [ ] The session token is being sent with requests
- [ ] No conflicting policies exist (drop old ones first)
- [ ] Environment variables are correct
- [ ] No typos in table names (actualites vs actualités)

---

## Quick Test in Supabase SQL Editor

Run this as an authenticated user:

```sql
-- Should return all rows if logged in
SELECT * FROM public.actualites;

-- Should work if authenticated
INSERT INTO public.actualites (titre, extrait, contenu, categorie, date, visible)
VALUES ('Test', 'Test extrait', 'Test contenu', 'Actualité', '01 janvier 2025', true);
```

If this fails, the issue is with authentication, not policies.

---

## Alternative: Disable RLS (NOT RECOMMENDED for production)

**Only for local testing:**

```sql
ALTER TABLE public.actualites DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.agenda DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents DISABLE ROW LEVEL SECURITY;
```

⚠️ **Warning:** This removes all access control. Only use for debugging.

---

## Code Changes Made

The following functions now check for authentication before making requests:

- `fetchAdminActualites()`
- `saveActualite()`
- `deleteActualite()`
- `toggleActualiteVisible()`

They will throw an error if the session is missing, prompting you to log in again.

---

## Need More Help?

Check:
- Supabase logs: Dashboard → Logs → API Logs
- Browser console for detailed error messages
- Network tab to see the actual request headers
