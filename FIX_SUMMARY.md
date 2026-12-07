# Fix Summary: Supabase Permission Denied Error

## Problem
Getting "permission denied for table actualites" when accessing admin panel at https://davysenghor.github.io/mairie/admin/actualites

## Root Cause
Row Level Security (RLS) policies were blocking authenticated users from accessing tables. The policies weren't properly configured to distinguish between:
- **Anonymous users** (anon key) - should only read visible items
- **Authenticated users** (after login) - should have full CRUD access

## Changes Made

### 1. Code Changes (`src/services/supabaseContent.js`)
Added authentication checks to all admin functions:
- ✅ `fetchAdminActualites()` 
- ✅ `saveActualite()`
- ✅ `deleteActualite()`
- ✅ `toggleActualiteVisible()`
- ✅ `fetchAdminAgenda()`
- ✅ `saveAgendaEvent()`
- ✅ `deleteAgendaEvent()`
- ✅ `toggleAgendaVisible()`
- ✅ `fetchAdminDocuments()`
- ✅ `saveDocument()`
- ✅ `deleteDocument()`
- ✅ `toggleDocumentVisible()`

Each function now:
1. Checks if Supabase is configured
2. Verifies the user has an active session
3. Throws a clear error if not authenticated
4. Proceeds with the database operation

### 2. Database Fix (`supabase-fix-policies.sql`)
Created a SQL script to fix RLS policies:
- Drops all old/conflicting policies
- Creates separate policies for `anon` and `authenticated` roles
- Grants proper CRUD permissions to authenticated users
- Maintains security by restricting anonymous access to visible items only

## Action Required

### Step 1: Run SQL Script in Supabase
1. Open your Supabase project dashboard
2. Go to **SQL Editor**
3. Open the file `supabase-fix-policies.sql`
4. Copy and paste the entire content
5. Click **Run**

### Step 2: Verify Environment Variables
Create `.env` file if missing:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Get these from: Supabase Dashboard → Settings → API

### Step 3: Test the Fix
1. Clear browser cache and local storage
2. Restart dev server: `npm run dev`
3. Log in to admin panel
4. Try creating/editing an actualité

## Expected Behavior

### Before Fix
- ❌ "permission denied for table actualites"
- ❌ Unable to load admin data
- ❌ Unable to create/update/delete items

### After Fix
- ✅ Admin panel loads successfully
- ✅ Can view all actualités (visible and hidden)
- ✅ Can create new items
- ✅ Can edit existing items
- ✅ Can delete items
- ✅ Can toggle visibility
- ✅ Public users still only see visible items

## Troubleshooting

If still not working, see `SUPABASE_TROUBLESHOOTING.md` for detailed debugging steps.

### Quick Checks
1. Are you logged in? Check browser console: `supabase.auth.getSession()`
2. Is RLS enabled? Run in SQL Editor: `SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND rowsecurity = true;`
3. Are policies active? Check Supabase Dashboard → Authentication → Policies

## Security Notes

✅ **Secure**: Anonymous users can only read visible items
✅ **Secure**: Only authenticated users can modify data
✅ **Secure**: RLS remains enabled
❌ **Never disable RLS in production**

## Files Modified
- `src/services/supabaseContent.js` - Added auth checks
- `supabase-fix-policies.sql` - New SQL script
- `SUPABASE_TROUBLESHOOTING.md` - Troubleshooting guide
- `FIX_SUMMARY.md` - This file
