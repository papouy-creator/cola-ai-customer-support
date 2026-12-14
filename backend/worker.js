
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    };

    if (request.method === "GET" && url.pathname === "/health") {
      return new Response(
        JSON.stringify({
          success: true,
          service: "COLA AI CUSTOMER SUPPORT",
          status: "online",
          version: "0.1.0",
          message: "Backend is responding."
        }),
        { status: 200, headers }
      );
    }

    if (url.pathname === "/") {
      return new Response(
        JSON.stringify({
          service: "COLA AI CUSTOMER SUPPORT",
          message: "Welcome to COLA AI API.",
          health_endpoint: "/health"
        }),
        { status: 200, headers }
      );
    }

    return new Response(
      JSON.stringify({
        success: false,
        error: "Endpoint not found."
      }),
      { status: 404, headers }
    );
  }
};
