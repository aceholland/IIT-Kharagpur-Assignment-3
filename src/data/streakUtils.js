export function getTodayStr() {
  return new Date().toISOString().split("T")[0];
}

export function calculateStreaks(checkIns) {
  if (!checkIns || checkIns.length === 0) return { current: 0, longest: 0 };

  const dates = [...new Set(checkIns)].sort();
  let longest = 1, current = 1, streak = 1;

  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const curr = new Date(dates[i]);
    const diff = (curr - prev) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      streak++;
    } else {
      streak = 1;
    }
    if (streak > longest) longest = streak;
  }

  const today = getTodayStr();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yStr = yesterday.toISOString().split("T")[0];

  const lastDate = dates[dates.length - 1];
  current = lastDate === today || lastDate === yStr ? streak : 0;

  return { current, longest };
}