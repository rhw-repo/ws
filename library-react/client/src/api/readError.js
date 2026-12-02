// Gets a readable message from a failed response. The server replies with
// { errors: [{ msg }] } for validation failures and { error } otherwise.
// A missing or non-JSON body falls back to the given message.
export async function readError(res, fallback) {
  const data = await res.json().catch(() => null);
  return data?.errors?.[0]?.msg ?? data?.error ?? fallback;
}
