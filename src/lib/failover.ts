/** A small model of partition ownership, for the figure at the top of the page. */

export const SERVERS = ["A", "B", "C", "D"] as const;
export const PARTITIONS = 12;

/** Index is the partition, value is the server that owns it. Null means nobody is reading it. */
export type Owners = readonly (number | null)[];

export const fixedOwners: Owners = Array.from({ length: PARTITIONS }, (_, partition) => partition % SERVERS.length);

/** Shares the partitions evenly between the servers that are up, moving as few as possible. */
export function rebalance(owners: Owners, up: readonly boolean[]): Owners {
  const live = SERVERS.flatMap((_, server) => (up[server] ? [server] : []));
  if (live.length === 0) return owners.map(() => null);

  const share = PARTITIONS / live.length; // 12 divides evenly between 1, 2, 3 or 4 servers
  const load = new Map(live.map((server) => [server, 0]));
  const claim = (server: number | null | undefined) => {
    const held = server == null ? undefined : load.get(server);
    if (server == null || held === undefined || held >= share) return null;
    load.set(server, held + 1);
    return server;
  };

  const kept = owners.map(claim);
  return kept.map((owner) => owner ?? claim(live.find((server) => (load.get(server) ?? 0) < share)));
}
