import tallyAPI from "../../core/api/tally";

export async function logoutService() : Promise<void> {
  tallyAPI.put('/v1/auth/logout')
}
