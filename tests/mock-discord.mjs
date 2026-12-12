// An isolated fetch implementation for backend tests only. Never loaded by
// npm start or npm run dev.
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, options) => {
  const url = String(input);
  if (url === "https://discord.com/api/v10/channels/12345") {
    return Response.json({
      id: "12345",
      name: "test-channel",
      type: 0,
      guild_id: "test",
      last_message_id: "sca-test-fixture",
    });
  }
  if (url === "https://discord.com/api/v10/channels/12345/messages?limit=20") {
    return Response.json([
      {
        id: "sca-test-fixture",
        type: 0,
        content: "Test message <@123>",
        timestamp: "2025-12-26T00:00:00.000000+00:00",
        attachments: [
          {
            url: "https://example.invalid/test.txt",
            content_type: "text/plain",
            filename: "test.txt",
          },
        ],
        embeds: [],
      },
    ]);
  }
  if (url === "https://example.invalid/test.txt")
    return new Response("test attachment");
  return realFetch(input, options);
};
