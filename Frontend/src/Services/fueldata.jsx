const url =
  "https://fuel-price-api-india-diesel-petrol-price-api-free.p.rapidapi.com/nixinfo.in/daily-fuel-price-api-india";
const options = {
  method: "POST",
  headers: {
    "x-rapidapi-key": "56bb776d31mshf91b426f0a9d27bp1a3cb4jsnf0ecaf1ea39a",
    "x-rapidapi-host":
      "fuel-price-api-india-diesel-petrol-price-api-free.p.rapidapi.com",
    "Content-Type": "application/json",
  },
  body: {
    key1: "value",
    key2: "value",
  },
};

try {
  const response = await fetch(url, options);
  const result = await response.text();
  console.log(result);
} catch (error) {
  console.error(error);
}
