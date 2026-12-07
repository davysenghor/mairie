# Deployment Checklist - Permission Fix

Use this checklist to deploy the permission fix to your production environment.

---

## 📋 Pre-Deployment

### 1. Backup Current Data
- [ ] Export actualités from Supabase Dashboard → Table Editor
- [ ] Export agenda events
- [ ] Export documents
- [ ] Download Storage bucket contents (if any)
- [ ] Save current SQL policies (SQL Editor → Policies tab)

**How to backup:**
```sql
-- Run in Supabase SQL Editor to export data
SELECT * FROM public.actualites;
SELECT * FROM public.agenda;
SELECT * FROM public.documents;
```

### 2. Verify Local Testing
- [ ] Fix works in development environment
- [ ] Can login successfully
- [ ] Can view admin dashboard
- [ ] Can create/edit/delete actualités
- [ ] Public pages still work
- [ ] No console errors

### 3. Prepare Environment
- [ ] `.env` file has correct Supabase credentials
- [ ] Code changes committed to git
- [ ] `npm run build` succeeds without errors

---

## 🚀 Deployment Steps

### Step 1: Update Supabase Policies (Production Database)

1. **Login to Supabase Dashboard**
   - URL: https://app.supabase.com
   - Select production project

2. **Backup Current Policies**
   ```sql
   -- Copy output for backup
   SELECT schemaname, tablename, policyname, cmd, qual, with_check
   FROM pg_policies
   WHERE tablename IN ('actualites', 'agenda', 'documents');
   ```

3. **Run Fix Script**
   - Open SQL Editor
   - Copy content from `supabase-fix-policies.sql`
   - Paste and click **Run**
   - Verify: "Success. No rows returned"

4. **Verify Policies Applied**
   ```sql
   -- Should show new policies
   SELECT tablename, policyname, roles
   FROM pg_policies
   WHERE tablename IN ('actualites', 'agenda', 'documents')
   ORDER BY tablename, policyname;
   ```

   Expected output:
   ```
   actualites | anon_read_visible_actualites  | {anon}
   actualites | auth_read_all_actualites      | {authenticated}
   actualites | auth_insert_actualites        | {authenticated}
   actualites | auth_update_actualites        | {authenticated}
   actualites | auth_delete_actualites        | {authenticated}
   ... (similar for agenda and documents)
   ```

### Step 2: Deploy Code Changes

**For GitHub Pages:**

1. **Commit Changes**
   ```bash
   git add .
   git commit -m "fix: resolve Supabase permission denied error for admin operations"
   ```

2. **Build Production Version**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   git push origin main
   ```

4. **Wait for GitHub Actions**
   - Check Actions tab on GitHub
   - Wait for build/deploy to complete
   - Should see green checkmark

**For Other Hosts:**
- Upload `dist/` folder to your hosting service
- Ensure `.env` variables are set in hosting platform

### Step 3: Verify Production Deployment

1. **Clear Browser Cache**
   - Hard refresh: `Ctrl + Shift + R` (Windows/Linux) or `Cmd + Shift + R` (Mac)
   - Or clear cache in browser settings

2. **Test Public Access** (not logged in)
   - [ ] Homepage loads: https://davysenghor.github.io/mairie/
   - [ ] Can view actualités: https://davysenghor.github.io/mairie/actualites
   - [ ] Can view agenda: https://davysenghor.github.io/mairie/agenda
   - [ ] Can view documents: https://davysenghor.github.io/mairie/documents
   - [ ] Only visible items shown
   - [ ] No console errors (F12)

3. **Test Admin Access** (logged in)
   - [ ] Can access login: https://davysenghor.github.io/mairie/admin
   - [ ] Login works with credentials
   - [ ] Dashboard loads: https://davysenghor.github.io/mairie/admin/dashboard
   - [ ] Can view actualités: https://davysenghor.github.io/mairie/admin/actualites
   - [ ] Can create new actualité
   - [ ] Can edit existing actualité
   - [ ] Can delete actualité
   - [ ] Can toggle visibility
   - [ ] Image upload works
   - [ ] Same works for Agenda page
   - [ ] Same works for Documents page

4. **Test Session Handling**
   - [ ] Session persists after page reload
   - [ ] Can logout
   - [ ] Redirects to login when accessing admin while logged out

### Step 4: Monitor for Issues

1. **Check Supabase Logs**
   - Dashboard → Logs → API Logs
   - Look for 403 errors or policy failures
   - Should see successful queries from authenticated users

2. **Check Browser Console**
   - Open admin pages
   - Check Console tab (F12)
   - Should have no errors

3. **Test on Different Browsers**
   - [ ] Chrome/Edge
   - [ ] Firefox
   - [ ] Safari (if available)
   - [ ] Mobile browsers

---

## 🐛 Rollback Plan

If something goes wrong:

### Option 1: Rollback Database Policies

```sql
-- Emergency: Temporarily disable RLS (DO NOT LEAVE THIS WAY)
ALTER TABLE public.actualites DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.agenda DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents DISABLE ROW LEVEL SECURITY;

-- Then restore from backup SQL
-- ... paste your backed up policies here
```

### Option 2: Rollback Code

```bash
# Revert last commit
git revert HEAD
git push origin main

# Or restore specific commit
git checkout <previous-commit-hash>
git push origin main --force
```

### Option 3: Use Supabase Backup

- Dashboard → Database → Backups
- Restore from automatic backup
- Note: This restores ALL data to that point

---

## 📊 Success Metrics

After deployment, verify:

- [ ] Zero "permission denied" errors in Supabase logs
- [ ] Admin users can perform all CRUD operations
- [ ] Public pages still accessible
- [ ] No increase in error rates
- [ ] Session authentication working

---

## 🔧 Post-Deployment

### Documentation
- [ ] Update team documentation
- [ ] Update README if needed
- [ ] Archive troubleshooting docs for future reference

### Monitoring (First 24 Hours)
- [ ] Check Supabase logs hourly
- [ ] Monitor admin user feedback
- [ ] Watch for unusual access patterns

### Cleanup
- [ ] Remove any test data created
- [ ] Update environment variables if changed
- [ ] Clear old local storage in test browsers

---

## ⚠️ Important Notes

1. **Never disable RLS in production** except for emergency debugging, and re-enable immediately
2. **Test authentication flow thoroughly** - this is your security layer
3. **Keep anon key public, never expose service_role key**
4. **Monitor Supabase logs** for first few days after deployment

---

## 📞 Support

If issues occur:

1. Check `SUPABASE_TROUBLESHOOTING.md`
2. Review Supabase Dashboard → Logs
3. Check browser console errors
4. Test authentication state: `supabase.auth.getSession()`

---

## ✅ Sign-off

- [ ] All pre-deployment checks passed
- [ ] Deployment completed successfully
- [ ] All post-deployment tests passed
- [ ] Team notified of changes
- [ ] Documentation updated

**Deployed by**: _________________
**Date**: _________________
**Version**: _________________

---

**Status**: Ready for Production ✅
