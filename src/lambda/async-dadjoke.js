// example of async handler using async-await
// https://github.com/netlify/netlify-lambda/issues/43#issuecomment-444618311

export async function handler(event, context) {
  try {
    const response = await fetch("https://icanhazdadjoke.com", { headers: { Accept: "application/json" } })
    if (!response.ok) throw new Error(`Joke service returned ${response.status}`)
    const data = await response.json()
    return {
      statusCode: 200,
      body: JSON.stringify({ msg: data.joke })
    }
  } catch (err) {
    console.log(err) // output to netlify function log
    return {
      statusCode: 500,
      body: JSON.stringify({ msg: err.message }) // Could be a custom message or object i.e. JSON.stringify(err)
    }
  }
}
