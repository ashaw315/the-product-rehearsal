// A metric for a server render. A metric that can't be read shows 0, so a page
// still renders when the database is unreachable. The read is lazy so a missing
// export fails here, inside the guard, and not while the page is assembled.
export async function readMetric(read: () => Promise<number>): Promise<number> {
  try {
    return await read();
  } catch {
    return 0;
  }
}
