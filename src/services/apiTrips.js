import supabase from "./supabase";

export async function getTrips() {
  const { data: trips, error } = await supabase.from("Trips").select("*");

  if (error) {
    console.error("Failed to fetch Trips:", error);
    throw new Error(error.message || "Failed to fetch Trips");
  }

  return trips ?? [];
}

export async function createTrip(tripData) {
  const { data, error } = await supabase
    .from("Trips")
    .insert([tripData])
    .select();

  if (error) {
    console.error("Failed to create trip:", error);
    throw new Error(error.message || "Failed to create trip");
  }

  return data?.[0];
}

export async function updateTrip({ id, tripData }) {
  const { data, error } = await supabase
    .from("Trips")
    .update(tripData)
    .eq("id", id)
    .select();

  if (error) {
    console.error("Failed to update trip:", error);
    throw new Error(error.message || "Failed to update trip");
  }

  return data?.[0];
}

export async function deleteTrip(id) {
  const { error } = await supabase.from("Trips").delete().eq("id", id);

  if (error) {
    console.error("Failed to delete trip:", error);
    throw new Error(error.message || "Failed to delete trip");
  }
}
