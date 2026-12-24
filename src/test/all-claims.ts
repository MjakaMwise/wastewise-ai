/** A content file with every `confirmed` switch in the same position. */
export const switchAll = <T,>(all: T, confirmed: boolean): T =>
  JSON.parse(JSON.stringify(all), (key, value) => (key === "confirmed" ? confirmed : value));

/** Everything that the unconfirmed statements would put on a page. */
export const claimed =
  /\d\+|years of|hundreds|trusted by|wwf|transformed our|certifica|tracking|24\/7|within \d/i;
