const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY")

const HOSTEMAIL = "lalunebrecho.oficial@gmail.com"
const FROM = `La Lune Brecho <${HOSTEMAIL}>`

export async function ResendEmail( to: string, subject: string, html: string ): Promise<boolean> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: FROM,
        to,
        subject,
        html
      })
    })

    if (!res.ok) {
      const error = await res.text()
      console.error("Resend error:", error)
      return false
    }

    return true
  } catch (error: any) {
    console.error("Error on send e-mail:", error.message)
    return false
  }
}