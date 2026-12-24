/** The web address of the site without a slash at the end, or "" when it is not set. */
export const cleanSiteUrl = (value = "") => {
  const address = value.trim().replace(/\/+$/, "");
  if (!address) return "";
  return /^https?:\/\//.test(address) ? address : `https://${address}`;
};
