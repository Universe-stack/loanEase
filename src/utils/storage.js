export const AVAILABLE_LOANS_KEY = 'availableLoans';
export const ACCEPTED_LOANS_KEY = 'acceptedLoans';

export function getJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function setJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function seedAvailableLoansIfEmpty(seedLoans) {
  const current = getJson(AVAILABLE_LOANS_KEY, null);
  if (!Array.isArray(current) || current.length === 0) {
    setJson(AVAILABLE_LOANS_KEY, seedLoans);
    return seedLoans;
  }
  return current;
}

export function getAvailableLoans() {
  return getJson(AVAILABLE_LOANS_KEY, []);
}

/**
 * Get all accepted loans from localStorage
 * Returns empty array if no loans have been accepted yet
 * NOTE: This should NEVER be seeded with dummy data - only contains loans the user has actually accepted
 */
export function getAcceptedLoans() {
  return getJson(ACCEPTED_LOANS_KEY, []);
}

export function saveAcceptedLoans(loans) {
  setJson(ACCEPTED_LOANS_KEY, loans);
}

/**
 * Add a loan to accepted loans
 * Prevents duplicates - if loan with same ID already exists, returns existing array
 * Sets status to 'Pending' for newly accepted loans
 */
export function addAcceptedLoan(loan) {
  const accepted = getAcceptedLoans();
  const exists = accepted.some(l => Number(l.id) === Number(loan.id));
  if (exists) return accepted;
  const updated = [...accepted, { ...loan, status: 'Pending' }];
  saveAcceptedLoans(updated);
  return updated;
}

/**
 * Clear all accepted loans (useful for testing/reset)
 */
export function clearAcceptedLoans() {
  setJson(ACCEPTED_LOANS_KEY, []);
}


