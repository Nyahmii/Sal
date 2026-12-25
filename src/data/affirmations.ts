export const affirmations = [
  "You're doing well, one step at a time 🤍",
  "Small things count. You did one today",
  "Rest is part of growing 🌙",
  "Be as gentle with yourself as you'd be with a friend",
  "No flower blooms all year, and that's fine 🤍",
  "Take a slow breath. You have time 🌊",
  "Progress, not perfection",
  "You're allowed to start again at any hour 🌅",
  "Drink some water, then carry on 💧",
  "Roots grow where nobody can see them 🌱",
  "Your feelings are allowed to be here",
  "A quiet day is still a good day ☁️",
  "Unclench your jaw and drop your shoulders 🍃",
  "Go and stand in some daylight ☀️",
  "You don't have to earn your rest",
  "One kind thought for yourself, right now 🤍",
  "Slow is still moving 🐢",
  "You showed up today, and that matters",
  "Let one thing go today 🌊",
  "Look how far you've come",
  "It's okay to ask for help 💙",
  "Do the next small thing, and only that",
  "Clouds pass. You stay ☁️",
  "You can take up space here",
  "Message someone you like today 💙",
  "Make something, even a tiny thing 🎨",
  "Your pace is the right pace",
  "Tomorrow gets a fresh page 📖",
  "Notice one lovely thing today 🤍",
  "Sal is proud of you 🤍",
];

export function getDailyAffirmation(): string {
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000);
  return affirmations[dayOfYear % affirmations.length];
}
