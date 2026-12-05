export async function submitContactForm(formData) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const tokenResponse = await fetch("/api/csrf/", {
      signal: controller.signal,
      credentials: "same-origin",
    });
    if (
      !tokenResponse.ok ||
      !tokenResponse.headers.get("content-type")?.includes("application/json")
    )
      throw new Error(
        "The contact service is unavailable. Please email me directly.",
      );
    const { csrfToken } = await tokenResponse.json();
    const response = await fetch("/api/contact/", {
      method: "POST",
      credentials: "same-origin",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", "X-CSRFToken": csrfToken },
      body: JSON.stringify(formData),
    });
    if (!response.headers.get("content-type")?.includes("application/json"))
      throw new Error(
        "The contact service is unavailable. Please email me directly.",
      );
    const result = await response.json();
    if (!response.ok)
      throw new Error(
        result.message || "Unable to send your message. Please try again.",
      );
    return result;
  } catch (error) {
    if (error.name === "AbortError")
      throw new Error(
        "The request timed out. Please try again or email me directly.",
      );
    if (error instanceof TypeError)
      throw new Error(
        "Could not connect. Check your connection or email me directly.",
      );
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
