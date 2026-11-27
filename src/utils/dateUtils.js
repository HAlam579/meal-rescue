const parseLocalDate = (dateString) => {
  if (!dateString) return null;

  const [year, month, day] = dateString.split("-").map(Number);

  return new Date(year, month - 1, day);
};

export const getDaysUntilExpiry = (expiryDate) => {
  const expiry = parseLocalDate(expiryDate);

  if (!expiry) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Math.round((expiry - today) / (1000 * 60 * 60 * 24));
};

// British date formatting
export const formatDate = (dateString) => {
  const date = parseLocalDate(dateString);

  if (!date) return "";

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export const getExpiryStatus = (expiryDate) => {
  if (!expiryDate) return "noDate";

  const daysRemaining = getDaysUntilExpiry(expiryDate);

  if (daysRemaining < 0) return "expired";
  if (daysRemaining <= 2) return "useSoon";

  return "fresh";
};

export const getExpiryMessage = (daysRemaining) => {
  if (daysRemaining === null) return "No expiry date";
  if (daysRemaining < 0) return "Expired";
  if (daysRemaining === 0) return "Expires today";
  if (daysRemaining === 1) return "Expires tomorrow";

  return `Expires in ${daysRemaining} day(s)`;
};

export const getDefaultExpiryDate = (daysToAdd = 5) => {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};
