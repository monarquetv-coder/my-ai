export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const { messages } = await request.json();

        const result = await env.AI.run(
          "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
          {
            messages: [
              {
                role: "system",
                content: "You are My AI, a helpful assistant. Give concise, natural answers. Avoid unnecessary explanations."
              },
              ...messages
            ],
            max_tokens: 512
          }
        );

        return Response.json({
          reply: result.response
        });

      } catch (error) {
        return Response.json({
          error: "Something went wrong. Please try again."
        }, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
