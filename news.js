export default async function handler(req, res) {
  const API_KEY = process.env.GNEWS_API_KEY
  if (!API_KEY) return res.status(500).json({ error: "Missing API key" })

  const url = `https://gnews.io/api/v4/search?q=finance OR crypto OR AI OR insurance&country=us&lang=en&max=10&token=${API_KEY}`

  try {
    const response = await fetch(url)
    const data = await response.json()
    res.status(200).json(data)
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch news" })
  }
}