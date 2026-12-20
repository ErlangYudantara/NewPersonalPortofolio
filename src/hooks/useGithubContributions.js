import { useEffect, useState } from "react";

// Kelompokkan per minggu (kolom), mulai hari Minggu
function toWeeks(days) {
  const weeks = [];
  let week = new Array(new Date(days[0].date + "T00:00:00").getDay()).fill(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);
  return weeks;
}

export default function useGithubContributions(username) {
  const [state, setState] = useState({ status: "loading", weeks: [], total: 0 });

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then((data) => {
        const days = data.contributions ?? [];
        if (!days.length) throw new Error("Empty");
        const total = days.reduce((sum, d) => sum + d.count, 0);
        setState({ status: "ready", weeks: toWeeks(days), total });
      })
      .catch((err) => {
        if (err.name !== "AbortError") setState({ status: "error", weeks: [], total: 0 });
      });

    return () => controller.abort();
  }, [username]);

  return state;
}