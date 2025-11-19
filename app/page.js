"use client";
import { useState } from "react";
import "./globals.css";

export default function Page() {
  const airports = [
    "London Heathrow Airport (LHR)", "London Gatwick Airport (LGW)",
    "London Stansted Airport (STN)", "London Luton Airport (LTN)",
    "London City Airport (LCY)", "Birmingham Airport (BHX)",
    "Manchester Airport (MAN)", "Liverpool John Lennon Airport (LPL)",
    "Newcastle International Airport (NCL)", "East Midlands Airport (EMA)",
    "Bristol Airport (BRS)", "Leeds Bradford Airport (LBA)",
    "Southampton Airport & Port (SOU)", "Doncaster Sheffield Airport",
    "Teesside International Airport (MME)", "Humberside Airport (HUY)"
  ];

  const priceTable = {
    car: {
      "London Heathrow Airport (LHR)": 275, "London Gatwick Airport (LGW)": 325,
      "London Stansted Airport (STN)": 225, "London Luton Airport (LTN)": 225,
      "London City Airport (LCY)": 266, "Birmingham Airport (BHX)": 175,
      "Manchester Airport (MAN)": 160, "Liverpool John Lennon Airport (LPL)": 175,
      "Newcastle International Airport (NCL)": 175, "East Midlands Airport (EMA)": 160,
      "Bristol Airport (BRS)": 300, "Leeds Bradford Airport (LBA)": 110,
      "Southampton Airport & Port (SOU)": 325, "Doncaster Sheffield Airport": 65,
      "Teesside International Airport (MME)": 155, "Humberside Airport (HUY)": 50
    },
    minibus: {
      "London Heathrow Airport (LHR)": 420, "London Gatwick Airport (LGW)": 475,
      "London Stansted Airport (STN)": 350, "London Luton Airport (LTN)": 350,
      "London City Airport (LCY)": 414, "Birmingham Airport (BHX)": 250,
      "Manchester Airport (MAN)": 220, "Liverpool John Lennon Airport (LPL)": 250,
      "Newcastle International Airport (NCL)": 250, "East Midlands Airport (EMA)": 220,
      "Bristol Airport (BRS)": 450, "Leeds Bradford Airport (LBA)": 160,
      "Southampton Airport & Port (SOU)": 475, "Doncaster Sheffield Airport": 120,
      "Teesside International Airport (MME)": 240, "Humberside Airport (HUY)": 75
    }
  };

  // FORM STATE
  const [serviceType, setServiceType] = useState("car");
  const [passengers, setPassengers] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");

  const [outAirport, setOutAirport] = useState(airports[0]);
  const [outDate, setOutDate] = useState("");
  const [outTime, setOutTime] = useState("");
  const [outFlight, setOutFlight] = useState("");

  const [returnRequired, setReturnRequired] = useState(false);
  const [retAirport, setRetAirport] = useState(airports[0]);
  const [retDate, setRetDate] = useState("");
  const [retTime, setRetTime] = useState("");
  const [retFlight, setRetFlight] = useState("");

  const [notes, setNotes] = useState("");
  const [extraPickups, setExtraPickups] = useState([{ id: 1, address: "" }]);
  const [submitted, setSubmitted] = useState(false);

  const addExtraPickup = () =>
    setExtraPickups((prev) => [...prev, { id: Date.now(), address: "" }]);

  const removeExtraPickup = (id) =>
    setExtraPickups((prev) => prev.filter((p) => p.id !== id));

  const updateExtraPickup = (id, value) =>
    setExtraPickups((prev) =>
      prev.map((p) => (p.id === id ? { ...p, address: value } : p))
    );

  const calculatePrice = () => {
    const base = priceTable[serviceType][outAirport] ?? 0;
    const ret = returnRequired ? priceTable[serviceType][retAirport] ?? 0 : 0;
    return base + ret;
  };

  const submitForm = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // ✔ CONFIRMATION SCREEN
  if (submitted) {
    return (
      <main className="card-frosted fade-in">
        <div className="form-panel" style={{ maxWidth: 600, margin: "auto" }}>
          <div style={{ textAlign: "center" }}>
            <h1 style={{ fontWeight: 800, fontSize: "2rem" }}>
              Elite Airport Travel
            </h1>

            <p>
              Thank you <strong>{name}</strong>, your booking has been received.
            </p>
            <p>We will contact you shortly on {phone}.</p>

            <p style={{ fontWeight: 700, marginTop: 20 }}>
              Any bookings made with less than 72 hours notice, please call us
              directly.
            </p>
          </div>
        </div>
      </main>
    );
  }

  // MAIN BOOKING FORM
  return (
    <main className="card-frosted fade-in">
      <div className="form-panel">

        <h1 className="title">Elite Airport Travel</h1>

        <form onSubmit={submitForm}>

          {/* BASIC DETAILS */}
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />

          <label>Mobile Number</label>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} required />

          <label>Passengers</label>
          <input
            type="number"
            min="1"
            max={serviceType === "car" ? "4" : "8"}
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            required
          />

          <label>Vehicle Type</label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
          >
            <option value="car">Car (Up to 4 passengers)</option>
            <option value="minibus">Minibus (Up to 8 passengers)</option>
          </select>

          {/* OUTBOUND */}
          <h2 className="section-title">Outbound Journey</h2>

          <label>Pickup Address</label>
          <input
            value={pickupAddress}
            onChange={(e) => setPickupAddress(e.target.value)}
            required
          />

          <label>Airport</label>
          <select
            value={outAirport}
            onChange={(e) => setOutAirport(e.target.value)}
          >
            {airports.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>

          <label>Date</label>
          <input type="date" value={outDate} onChange={(e) => setOutDate(e.target.value)} required />

          <label>Time</label>
          <input type="time" value={outTime} onChange={(e) => setOutTime(e.target.value)} required />

          <label>Flight / Ship Number (optional)</label>
          <input value={outFlight} onChange={(e) => setOutFlight(e.target.value)} />

          {/* EXTRA PICKUPS */}
          <h2 className="section-title">Extra Pickups</h2>

          {extraPickups.map((p, i) => (
            <div key={p.id} className="pickup-row">
              <input
                value={p.address}
                placeholder={`Pickup ${i + 1}`}
                onChange={(e) => updateExtraPickup(p.id, e.target.value)}
              />
              {i > 0 && (
                <button type="button" onClick={() => removeExtraPickup(p.id)}>
                  Remove
                </button>
              )}
            </div>
          ))}

          <button type="button" onClick={addExtraPickup}>
            Add Extra Pickup
          </button>

          {/* RETURN JOURNEY */}
          <label>
            <input
              type="checkbox"
              checked={returnRequired}
              onChange={(e) => setReturnRequired(e.target.checked)}
            />
            Add Return Journey
          </label>

          {returnRequired && (
            <>
              <h2 className="section-title">Return Journey</h2>

              <label>Return Airport</label>
              <select
                value={retAirport}
                onChange={(e) => setRetAirport(e.target.value)}
              >
                {airports.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>

              <label>Date (land UK)</label>
              <input type="date" value={retDate} onChange={(e) => setRetDate(e.target.value)} />

              <label>Time (land UK)</label>
              <input type="time" value={retTime} onChange={(e) => setRetTime(e.target.value)} />

              <label>Return Flight / Ship Number</label>
              <input value={retFlight} onChange={(e) => setRetFlight(e.target.value)} />
            </>
          )}

          {/* NOTES */}
          <label>Notes</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} />

          {/* PRICE */}
          <h2>Total Price: £{calculatePrice()}</h2>

          <button type="submit" className="submit-btn">
            Confirm Booking
          </button>

        </form>
      </div>
    </main>
  );
}

