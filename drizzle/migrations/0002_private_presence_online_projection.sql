DROP POLICY "Signed-in users can read presence" ON public.user_presence;
CREATE POLICY "Users can read own presence" ON public.user_presence FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE OR REPLACE FUNCTION public.get_online_status(p_user_ids uuid[]) RETURNS TABLE(user_id uuid, is_online boolean) LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Sign in required' USING ERRCODE = '42501'; END IF;
  IF coalesce(cardinality(p_user_ids),0) > 200 THEN RAISE EXCEPTION 'Request at most 200 users' USING ERRCODE = '22023'; END IF;
  RETURN QUERY SELECT p.user_id, p.is_online FROM public.user_presence AS p WHERE p.user_id = ANY(p_user_ids) ORDER BY p.user_id;
END;
$$;
REVOKE ALL ON FUNCTION public.get_online_status(uuid[]) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_online_status(uuid[]) TO authenticated, service_role;
COMMENT ON FUNCTION public.get_online_status(uuid[]) IS 'Signed-in online-only projection; never returns last_seen or updated_at. Full records remain owner/admin only.';