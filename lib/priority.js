export function calculatePriority(item) {
  let score = 0;

  // Ignore done items
  if (item.status === "done") return -1;

  // Snooze logic
  if (item.snoozed_until) {
    const today = new Date();
    const snoozeDate = new Date(item.snoozed_until);

    if (snoozeDate > today) {
      return -1; // hidden until snooze expires
    }
  }

  // Importance
  score += item.importance || 2;

  // Due date logic
  if (item.due_date) {
    score += 2;

    const today = new Date();
    const due = new Date(item.due_date);

    if (due < today) {
      score += 3;
    }
  }

  return score;
}
export function getPriorityReason(item) {
  const reasons = [];

  if (item.importance === 3) {
    reasons.push("marked as high importance");
  } else if (item.importance === 2) {
    reasons.push("marked as important");
  }

  if (item.due_date) {
    const today = new Date();
    const due = new Date(item.due_date);

    if (due < today) {
      reasons.push("overdue");
    } else {
      reasons.push("due soon");
    }
  }

  if (reasons.length === 0) {
    return "needs a quick review";
  }

  return reasons.join(" and ");
}
