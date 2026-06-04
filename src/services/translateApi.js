export async function translateText(text, targetLanguage) {

  console.log("KEY:", import.meta.env.VITE_RAPID_API_KEY);

  const response = await fetch(
    "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-RapidAPI-Key": import.meta.env.VITE_RAPID_API_KEY,
        "X-RapidAPI-Host": "google-translate113.p.rapidapi.com",
      },
      body: JSON.stringify({
        from: "auto",
        to: targetLanguage,
        text: text,
      }),
    }
  );

  const data = await response.json();

  console.log("API Response:", data);

  return data.trans;
}