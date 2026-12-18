ALTER TABLE public.wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_activity_profiles ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.wallets, public.user_activity_profiles FROM anon;
GRANT SELECT ON public.wallets, public.user_activity_profiles TO authenticated;
GRANT ALL ON public.wallets, public.user_activity_profiles TO service_role;
CREATE POLICY wallets_read_owner_admin ON public.wallets FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()) OR (SELECT public.is_admin()));
CREATE POLICY activity_read_owner_admin ON public.user_activity_profiles FOR SELECT TO authenticated USING (user_id = (SELECT auth.uid()) OR (SELECT public.is_admin()));