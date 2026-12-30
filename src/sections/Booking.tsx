import { useState, type FormEvent } from "react";
import { artist } from "../data/artist";

const inputStyles =
  "w-full border border-white/20 bg-graphite px-4 py-3 text-paper outline-none focus:border-gold";

const labelStyles = "flex flex-col gap-2 text-sm font-medium";

export default function Booking() {
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const get = (name: string) => String(formData.get(name) ?? "").trim();

    const body = [
      "Hi Maj,",
      "",
      "I'm interested in booking your DJ services.",
      "",
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Event type: ${get("eventType")}`,
      `Date: ${get("date") || "TBD"}`,
      `Location: ${get("location")}`,
      `Duration: ${get("duration") || "TBD"}`,
      `Equipment: ${get("equipment") || "TBD"}`,
      `Budget: ${get("budget") || "TBD"}`,
      "",
      `Additional details: ${get("details")}`,
    ].join("\n");

    setDraft(body);

    // Netlify Forms requires a hosted deployment.
    if (
      import.meta.env.DEV ||
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1"
    ) {
      setStatus("Local test complete. Live submissions require deployment.");
      return;
    }

    setIsSubmitting(true);
    setStatus("Sending your inquiry...");

    const submission = new URLSearchParams();

    formData.forEach((value, key) => {
      submission.append(key, String(value));
    });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: submission.toString(),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setStatus("Your booking inquiry has been received. I'll be in touch!");

      form.reset();
      setDraft("");
    } catch {
      setStatus(
        "Unable to send your inquiry. Please use the copy option and email me directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyInquiry() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus("Inquiry copied. Paste it into your email.");
    } catch {
      setStatus("Unable to copy. Please use the booking email address above.");
    }
  }

  return (
    <section
      id="booking"
      className="mx-auto grid max-w-360 gap-12 px-6 py-20 lg:grid-cols-2 lg:px-12 lg:py-28"
    >
      <div>
        <p className="mb-5 font-mono text-xs uppercase tracking-widest text-gold">
          Booking & Collaborations
        </p>

        <h2 className="font-display text-6xl font-extrabold leading-[0.85] md:text-8xl">
          LET'S MAKE
          <br />
          SOME
          <br />
          <span className="text-gold">NOISE.</span>
        </h2>

        <p className="mt-8 max-w-md text-xl leading-relaxed">
          Planning an event? Let's talk about the music, the energy and what you
          have in mind.
        </p>

        <p className="mt-4 max-w-md leading-relaxed text-muted">
          Available for nightlife, residencies, festivals, brand activations,
          private events and creative collaborations.
        </p>

        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(artist.email);
              setEmailStatus("Email address copied!");
            } catch {
              setEmailStatus("Please copy the email address manually.");
            }
          }}
          className="mt-8 inline-block break-all border-b border-gold pb-2 text-gold hover:text-paper"
        >
          {artist.email} · Copy
        </button>

        <p role="status" className="mt-2 text-xs text-muted">
          {emailStatus}
        </p>

        <p className="mt-5 font-mono text-xs uppercase text-muted">
          NYC based · Available for travel
        </p>

        <img
        src="/images/madam-maj-boston-pride-mic.webp"
        alt="DJ Madam Maj engaging the crowd on the microphone at Boston Black Pride"
        loading="lazy"
        className="mt-8 w-full max-w-72"
        />
      </div>

      <form
        name="booking"
        method="POST"
        onSubmit={handleSubmit}
        className="space-y-5 border border-white/15 p-6 md:p-8"
      >
        <input type="hidden" name="form-name" value="booking" />

        <div hidden>
          <label>
            Leave this empty:
            <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelStyles}>
            Name *
            <input
              name="name"
              autoComplete="name"
              className={inputStyles}
              required
              maxLength={100}
            />
          </label>

          <label className={labelStyles}>
            Email *
            <input
              name="email"
              type="email"
              autoComplete="email"
              className={inputStyles}
              required
              maxLength={150}
            />
          </label>

          <label className={labelStyles}>
            Event type *
            <select
              name="eventType"
              className={inputStyles}
              defaultValue=""
              required
            >
              <option value="" disabled>
                Select event type
              </option>
              <option>Nightlife / Club</option>
              <option>Brand Activation</option>
              <option>Corporate Event</option>
              <option>Private Celebration</option>
              <option>Festival / Community Event</option>
              <option>School Event</option>
              <option>Residency</option>
              <option>Creative Collaboration</option>
              <option>Other</option>
            </select>
          </label>

          <label className={labelStyles}>
            Event date
            <input
              type="date"
              name="date"
              className={`${inputStyles} scheme-dark`}
            />
          </label>

          <label className={labelStyles}>
            Event location *
            <input
              name="location"
              placeholder="City or venue"
              className={inputStyles}
              required
              maxLength={150}
            />
          </label>

          <label className={labelStyles}>
            Performance duration
            <input
              name="duration"
              placeholder="e.g. 3 hours"
              className={inputStyles}
              maxLength={100}
            />
          </label>

          <label className={labelStyles}>
            Equipment needs
            <select name="equipment" className={inputStyles}>
              <option>Not sure yet</option>
              <option>Venue provides equipment</option>
              <option>DJ controller required</option>
              <option>Full sound system required</option>
            </select>
          </label>

          <label className={labelStyles}>
            Estimated budget
            <input
              name="budget"
              placeholder="Optional"
              className={inputStyles}
              maxLength={50}
            />
          </label>
        </div>

        <label className={labelStyles}>
          Tell me about your event
          <textarea
            name="details"
            rows={4}
            maxLength={800}
            placeholder="Guest count, event vibe, music preferences..."
            className={inputStyles}
          />
        </label>

        <button
          type="submit"
          className="w-full bg-gold px-6 py-4 text-sm font-semibold text-ink transition-colors hover:bg-paper disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : "Send Booking Inquiry ↗"}
        </button>

        <p className="text-xs leading-relaxed text-muted">
          Your information will be used to respond to your booking inquiry.
        </p>

        {draft && (
          <button
            type="button"
            onClick={copyInquiry}
            className="text-sm text-gold underline"
          >
            Copy inquiry instead
          </button>
        )}

        <p role="status" className="text-sm text-muted">
          {status}
        </p>
      </form>
    </section>
  );
}
