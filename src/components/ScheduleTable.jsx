const schedule = {
  morning: [
    { time: "6:00 – 7:00 AM", program: "Hatha Yoga", trainer: "Kavitha", days: "Mon – Sat", mode: "In-person / Online" },
    { time: "6:30 – 7:15 AM", program: "Pranayama", trainer: "Arjun", days: "Mon, Wed, Fri", mode: "In-person" },
    { time: "7:00 – 8:00 AM", program: "Power Yoga", trainer: "Arjun", days: "Tue, Thu, Sat", mode: "In-person" },
    { time: "7:30 – 8:15 AM", program: "Meditation", trainer: "Kavitha", days: "Mon – Sat", mode: "In-person / Online" },
    { time: "8:00 – 8:50 AM", program: "Senior Citizen Yoga", trainer: "Kavitha", days: "Mon, Wed, Fri", mode: "In-person" },
  ],
  evening: [
    { time: "5:30 – 6:30 PM", program: "Hatha Yoga", trainer: "Deepa", days: "Mon – Fri", mode: "In-person / Online" },
    { time: "6:00 – 7:15 PM", program: "Power Yoga", trainer: "Arjun", days: "Mon, Wed, Fri", mode: "In-person" },
    { time: "6:30 – 7:30 PM", program: "Weight Loss Yoga", trainer: "Arjun", days: "Tue, Thu", mode: "In-person" },
    { time: "7:00 – 7:45 PM", program: "Meditation", trainer: "Kavitha", days: "Mon – Fri", mode: "In-person / Online" },
    { time: "7:30 – 8:30 PM", program: "Therapeutic Yoga", trainer: "Arjun", days: "By Appointment", mode: "In-person" },
  ],
  weekend: [
    { time: "7:00 – 8:00 AM", program: "Hatha Yoga", trainer: "Kavitha", days: "Sat & Sun", mode: "In-person / Online" },
    { time: "8:00 – 9:15 AM", program: "Power Yoga (Weekend Intensive)", trainer: "Arjun", days: "Sat & Sun", mode: "In-person" },
    { time: "9:00 – 9:45 AM", program: "Kids Yoga (5–9 yrs)", trainer: "Deepa", days: "Sat & Sun", mode: "In-person" },
    { time: "10:00 – 10:45 AM", program: "Kids Yoga (10–14 yrs)", trainer: "Deepa", days: "Sat & Sun", mode: "In-person" },
    { time: "10:30 – 11:30 AM", program: "Pregnancy Yoga", trainer: "Deepa", days: "Sat", mode: "In-person" },
    { time: "4:30 – 5:30 PM", program: "Meditation & Yoga Nidra", trainer: "Kavitha", days: "Sun", mode: "In-person / Online" },
  ],
};

function Table({ rows }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-secondary/20">
      <table className="w-full text-sm">
        <thead className="bg-primary text-white">
          <tr>
            {["Time", "Program", "Trainer", "Days", "Mode"].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-medium text-xs uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={`border-t border-secondary/20 ${i % 2 === 0 ? "bg-white" : "bg-bg"}`}>
              <td className="px-4 py-3 font-medium text-dark whitespace-nowrap">{row.time}</td>
              <td className="px-4 py-3 text-primary font-medium">{row.program}</td>
              <td className="px-4 py-3 text-dark/70">{row.trainer}</td>
              <td className="px-4 py-3 text-dark/70 whitespace-nowrap">{row.days}</td>
              <td className="px-4 py-3">
                <span className="text-xs bg-secondary/30 text-primary px-2 py-0.5 rounded-full">{row.mode}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ScheduleTable() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-2xl text-dark mb-4 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-accent" />
          Morning Batches
        </h3>
        <Table rows={schedule.morning} />
      </div>
      <div>
        <h3 className="font-display text-2xl text-dark mb-4 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-primary" />
          Evening Batches
        </h3>
        <Table rows={schedule.evening} />
      </div>
      <div>
        <h3 className="font-display text-2xl text-dark mb-4 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-secondary" />
          Weekend Batches
        </h3>
        <Table rows={schedule.weekend} />
      </div>
    </div>
  );
}
