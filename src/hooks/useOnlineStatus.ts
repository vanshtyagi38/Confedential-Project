import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toOnlineStatusMap, type PresenceMap } from "@/lib/online-status";

export async function fetchOnlineStatus(userIds: string[]): Promise<PresenceMap> {
  const ids = [...new Set(userIds)].sort();
  const rows: { user_id: string; is_online: boolean }[] = [];
  for (let offset = 0; offset < ids.length; offset += 200) {
    const { data, error } = await supabase.rpc("get_online_status", { p_user_ids: ids.slice(offset, offset + 200) });
    if (error) throw error;
    rows.push(...(data || []));
  }
  return toOnlineStatusMap(rows);
}

export function useOnlineStatus(userIds: string[]): PresenceMap {
  const { session } = useAuth();
  const ids = [...new Set(userIds)].sort();
  const { data, isError } = useQuery({
    queryKey: ["online-status", session?.user.id, ids],
    queryFn: () => fetchOnlineStatus(ids),
    enabled: !!session?.user && ids.length > 0,
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
    staleTime: 15_000,
  });
  return session?.user && !isError ? data || {} : {};
}