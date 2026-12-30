import type { FormEvent } from "react";
import type { Driver, Ride } from "./types";

export function OfferRide({ driver, onOffer }: { driver: Driver; onOffer: (ride: Ride) => void }) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const readText = (name: string) => {
      const value = fields.get(name);
      return typeof value === "string" ? value.trim() : "";
    };
    const pickup = readText("pickup");
    const destination = readText("destination");
    const vehicle = readText("vehicle");
    const date = readText("date");
    const time = readText("time");
    const seatsInput = readText("seats");
    const expenseInput = readText("expenseShare");
    const seats = Number(seatsInput);
    const expenseShare = Number(expenseInput);

    if ([pickup, destination, vehicle].some((value) => !value || value.length > 60)) return;
    if (!date || !time || !event.currentTarget.reportValidity()) return;
    if (!seatsInput || !Number.isInteger(seats) || seats < 1 || seats > 6) return;
    if (!expenseInput || !Number.isInteger(expenseShare) || expenseShare < 0 || expenseShare > 999) return;

    onOffer({
      id: crypto.randomUUID(), driver, pickup, destination, vehicle,
      date, time, seats, expenseShare,
    });
  }

  return (
    <form className="panel grid max-w-2xl gap-4 p-5 sm:grid-cols-2" onSubmit={submit}>
      <label className="field-label">Pickup city<span className="field"><input name="pickup" defaultValue="College Station" required maxLength={60} pattern={String.raw`.*\S.*`} /></span></label>
      <label className="field-label">Destination city<span className="field"><input name="destination" required maxLength={60} pattern={String.raw`.*\S.*`} /></span></label>
      <label className="field-label">Travel date<span className="field"><input name="date" type="date" required /></span></label>
      <label className="field-label">Departure time<span className="field"><input name="time" type="time" required /></span></label>
      <label className="field-label">Available seats<span className="field"><input name="seats" type="number" min="1" max="6" step="1" required /></span></label>
      <label className="field-label">Estimated share per passenger ($)<span className="field"><input name="expenseShare" type="number" min="0" max="999" step="1" required /></span></label>
      <label className="field-label sm:col-span-2">Vehicle<span className="field"><input name="vehicle" placeholder="Make and model" required maxLength={60} pattern={String.raw`.*\S.*`} /></span></label>
      <div className="sm:col-span-2"><button className="primary">Post demo ride</button></div>
    </form>
  );
}
