// Simple date format: "2022-03-14"
export const dateOnly = (date) => new Date(date).toISOString().slice(0, 10);

// RSS <pubDate> / <lastBuildDate>: "Mon, 14 Mar 2022 00:00:00 GMT"
export const rfc822 = (date) => new Date(date).toUTCString();
