export type PresenceMap = Record<string, { is_online: boolean }>;

// Whitelist fields even if a response accidentally contains private metadata.
export function toOnlineStatusMap(rows: { user_id: string; is_online: boolean }[]): PresenceMap {
  return Object.fromEntries(rows.map(row => [row.user_id, { is_online: row.is_online }]));
}

export function isVisibleOnline(
  companion: { isRealUser?: boolean; ownerUserId?: string },
  presence: PresenceMap,
) {
  if (!companion.isRealUser || !companion.ownerUserId) return true;
  return presence[companion.ownerUserId]?.is_online === true;
}