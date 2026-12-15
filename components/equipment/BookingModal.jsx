// components/equipment/BookingModal.jsx
"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import api from "@/lib/api";
import calcAmount from "@/lib/calcAmount";

export default function BookingModal({ item, dialogRef }) {
  const today = new Date().toLocaleDateString("en-CA"); // "YYYY-MM-DD", the earliest allowed date
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    startDate: "",
    endDate: "",
    quantity: 1,
    phone: "",
    address: "",
    notes: "",
  });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Show the total as soon as both dates are valid (preview only, the server calculates the real amount)
  const datesValid = form.startDate && form.endDate && form.endDate >= form.startDate;
  const preview = datesValid
    ? calcAmount({
        rentalType: item.rentalType,
        rentalPrice: item.rentalPrice,
        startDate: form.startDate,
        endDate: form.endDate,
        quantity: Number(form.quantity) || 1,
      })
    : null;

  const submit = async (e) => {
    e.preventDefault();
    if (!datesValid) return toast.error("End date must be on or after the start date");

    try {
      setLoading(true);
      // The server checks availability, calculates the amount, saves the booking and creates the Stripe session
      const { data } = await api.post("/bookings/checkout", {
        equipmentId: item._id,
        ...form,
        quantity: Number(form.quantity),
      });
      window.location.href = data.url; // go to Stripe Checkout
    } catch (err) {
      // Availability errors ("Only 2 unit(s) available...") show up here
      toast.error(err.response?.data?.message || "Booking failed");
      setLoading(false);
    }
  };

  return (
    <dialog ref={dialogRef} className="modal">
      <div className="modal-box max-w-lg">
        <h3 className="text-xl font-bold">Book {item.name}</h3>

        <form onSubmit={submit} className="mt-4 grid gap-3">
          <div className="grid grid-cols-2 gap-3">
            <label className="form-control">
              <span className="label-text mb-1">Start date</span>
              <input
                type="date" name="startDate" min={today} required
                value={form.startDate} onChange={change}
                className="input input-bordered w-full"
              />
            </label>
            <label className="form-control">
              <span className="label-text mb-1">End date</span>
              <input
                type="date" name="endDate" min={form.startDate || today} required
                value={form.endDate} onChange={change}
                className="input input-bordered w-full"
              />
            </label>
          </div>

          <label className="form-control">
            <span className="label-text mb-1">Quantity (max {item.availableQuantity})</span>
            <input
              type="number" name="quantity" min="1" max={item.availableQuantity} required
              value={form.quantity} onChange={change}
              className="input input-bordered w-full"
            />
          </label>

          <input name="phone" required placeholder="Contact number" value={form.phone} onChange={change} className="input input-bordered w-full" />
          <input name="address" required placeholder="Delivery address" value={form.address} onChange={change} className="input input-bordered w-full" />
          <textarea name="notes" placeholder="Additional notes (optional)" value={form.notes} onChange={change} className="textarea textarea-bordered w-full" />

          {/* Live total */}
          <div className="rounded-lg bg-base-200 p-3 text-sm">
            {preview ? (
              <>
                <p>
                  {preview.days} day(s), billed as {preview.units} x {item.rentalType.toLowerCase()} unit(s)
                </p>
                <p className="mt-1 text-lg font-extrabold text-primary">Total: ${preview.total}</p>
              </>
            ) : (
              <p className="opacity-70">Choose your dates to see the total.</p>
            )}
          </div>

          <div className="modal-action">
            <button type="button" className="btn" onClick={() => dialogRef.current?.close()}>
              Cancel
            </button>
            <button className="btn btn-primary" disabled={loading}>
              {loading ? "Please wait..." : "Confirm and Pay"}
            </button>
          </div>
        </form>
      </div>

      {/* Clicking outside the box closes the modal */}
      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}