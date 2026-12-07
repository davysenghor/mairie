# Supabase Permission Fix - Complete Guide

## 🔍 Problem Description

**Error**: `permission denied for table actualites`

**Where**: Admin panel at `https://davysenghor.github.io/mairie/admin/actualites`

**Cause**: Row Level Security (RLS) policies were blocking authenticated database operations because:
1. Policies didn't properly separate anonymous vs authenticated access
2. Some policies used inconsistent role checks
3. The app wasn't properly checking authentication state before queries

---

## ✅ Solution Applied

### 1. Code Changes
Updated `src/services/supabaseContent.js` to add authentication checks before all admin database operations.

**What changed:**
- All `fetchAdmin*`, `save*`, `delete*`, and `toggle*` functions now verify the user has an active Supabase session
- Functions throw clear error messages if authentication is missing
- This prevents unauthorized queries and provides better error messages

**Example:**
```javascript
// Before
export async function fetchAdminActualites() {
  const { data, error } = await supabase
    .from("actualites")
    .select("*");
  // ...
}

// After
export async function fetchAdminActualites() {
  // Check authentication first
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Non authentifié. Veuillez vous connecter.");
  }
  
  const { data, error } = await supabase
    .from("actualites")
    .select("*");
  // ...
}
```

### 2. Database Policy Fix
Created `supabase-fix-policies.sql` with corrected RLS policies.

**Key improvements:**
- Clear separation between `anon` and `authenticated` roles
- Explicit policies for each operation (SELECT, INSERT, UPDATE, DELETE)
- Removes conflicting old policies first

**Policy structure:**
```sql
-- Anonymous users can only READ visible items
CREATE POLICY "anon_read_visible_actualites"
ON public.actualites
FOR SELECT TO anon
USING (visible = true);

-- Authenticated users have full access
CREATE POLICY "auth_read_all_actualites"
ON public.actualites
FOR SELECT TO authenticated
USING (true);

-- Similar policies for INSERT, UPDATE, DELETE
```

---

## 🚀 How to Apply the Fix

### Step 1: Update Supabase Policies

1. **Open Supabase Dashboard**
   - Go to https://app.supabase.com
   - Select your project

2. **Run the SQL Fix**
   - Navigate to **SQL Editor**
   - Open `supabase-fix-policies.sql` from your project
   - Copy the entire content
   - Paste in SQL Editor
   - Click **Run** (or press Ctrl+Enter)

3. **Verify Success**
   - You should see "Success. No rows returned"
   - Check **Authentication → Policies** to see the new policies

### Step 2: Configure Environment

1. **Create `.env` file** (if not exists):
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

2. **Get your credentials**:
   - Supabase Dashboard → **Settings** → **API**
   - Copy **Project URL** → `VITE_SUPABASE_URL`
   - Copy **anon public** key → `VITE_SUPABASE_ANON_KEY`

3. **Restart your dev server**:
   ```bash
   npm run dev
   ```

### Step 3: Test the Fix

1. **Clear browser data**:
   ```javascript
   // In browser console (F12)
   localStorage.clear();
   location.reload();
   ```

2. **Login to admin panel**:
   - Go to your login page
   - Enter credentials
   - Should redirect to admin dashboard

3. **Test operations**:
   - ✅ View actualités list
   - ✅ Create new actualité
   - ✅ Edit existing actualité
   - ✅ Delete actualité
   - ✅ Toggle visibility

---

## 🔐 Security Details

### How RLS Works

**Before Authentication (anon role)**:
```
User → Supabase Client (anon key) → Database (anon role)
└─> Can only SELECT where visible = true
```

**After Authentication (authenticated role)**:
```
User → Login → Session Token
  └─> Supabase Client (session) → Database (authenticated role)
      └─> Full CRUD access (SELECT, INSERT, UPDATE, DELETE)
```

### What Each Role Can Do

| Role           | Read Visible | Read Hidden | Create | Update | Delete |
|----------------|-------------|-------------|--------|--------|--------|
| `anon`         | ✅          | ❌          | ❌     | ❌     | ❌     |
| `authenticated`| ✅          | ✅          | ✅     | ✅     | ✅     |

### Why This Is Secure

1. **Anonymous users** (public website):
   - Can only see items marked as `visible = true`
   - Cannot modify any data
   - Cannot see drafts or hidden items

2. **Authenticated admins**:
   - Can manage all content
   - Can create drafts (visible = false)
   - Can toggle visibility
   - Session tokens expire automatically

3. **RLS always enforced**:
   - No bypassing security at database level
   - Even if someone gets your anon key, they can't modify data
   - Policies run on every query

---

## 🐛 Troubleshooting

### Issue: Still getting "permission denied"

**Check 1: Are you logged in?**
```javascript
// Browser console
const { data } = await supabase.auth.getSession();
console.log(data.session);
// Should show session object, not null
```

**Check 2: Are policies active?**
```sql
-- Run in Supabase SQL Editor
SELECT schemaname, tablename, policyname, roles
FROM pg_policies
WHERE tablename IN ('actualites', 'agenda', 'documents');
-- Should show your new policies
```

**Check 3: Is RLS enabled?**
```sql
-- Run in Supabase SQL Editor
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
  AND tablename IN ('actualites', 'agenda', 'documents');
-- rowsecurity should be 't' (true)
```

### Issue: "Non authentifié" error message

**Cause**: Session expired or not logged in

**Fix**:
1. Go to login page
2. Log in again
3. Session tokens last 1 hour by default

### Issue: Policies not applying

**Fix**: Drop all policies and re-run `supabase-fix-policies.sql`

```sql
-- Emergency reset (run in SQL Editor)
DROP POLICY IF EXISTS "anon_read_visible_actualites" ON public.actualites;
DROP POLICY IF EXISTS "auth_read_all_actualites" ON public.actualites;
-- ... (see full script in supabase-fix-policies.sql)
```

---

## 📚 Additional Resources

- **Full troubleshooting guide**: See `SUPABASE_TROUBLESHOOTING.md`
- **Quick summary**: See `FIX_SUMMARY.md`
- **SQL script**: See `supabase-fix-policies.sql`

---

## 🧪 Testing Checklist

After applying the fix, test these scenarios:

### Public Access (not logged in)
- [ ] Can view actualités on public pages
- [ ] Only sees items with `visible = true`
- [ ] Cannot access `/admin/actualites` (redirects to login)
- [ ] Cannot modify database via browser console

### Admin Access (logged in)
- [ ] Can view admin dashboard
- [ ] Can view all actualités (visible and hidden)
- [ ] Can create new actualité
- [ ] Can edit existing actualité
- [ ] Can delete actualité
- [ ] Can toggle visibility
- [ ] Can upload images
- [ ] Same works for Agenda and Documents

### Session Handling
- [ ] Login works
- [ ] Logout works
- [ ] Session persists on page reload
- [ ] Gets "Non authentifié" if session expires

---

## 📝 Notes

- **Backup first**: Before running SQL, export your data from Supabase
- **Test locally**: Test in development before deploying
- **Monitor logs**: Check Supabase Dashboard → Logs for any errors
- **Cache issues**: Clear browser cache if changes don't appear

---

## 🎯 Expected Results

**Before Fix:**
```
Error: permission denied for table actualites
```

**After Fix:**
```
✅ Admin panel loads successfully
✅ All CRUD operations work
✅ Public pages still work
✅ Security maintained
```

---

## Need Help?

If you're still experiencing issues:

1. Check browser console for errors (F12 → Console)
2. Check Network tab for failed requests (F12 → Network)
3. Check Supabase Logs (Dashboard → Logs → API Logs)
4. Review `SUPABASE_TROUBLESHOOTING.md` for detailed debugging

---

**Last Updated**: January 2025
**Status**: ✅ Ready to deploy
