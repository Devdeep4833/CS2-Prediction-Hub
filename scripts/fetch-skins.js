const fs = require('fs');
const path = require('path');
const https = require('https');

const API_URL = 'https://bymykel.github.io/CSGO-API/api/en/skins.json';
const OUTPUT_PATH = path.join(__dirname, '../public/data/skins.json');

const recommendations = ["Buy Now", "Hold", "Sell", "High Risk", "Good Investment"];

function fetchSkins() {
  return new Promise((resolve, reject) => {
    https.get(API_URL, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve(parsed);
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', (e) => {
      reject(e);
    });
  });
}

async function main() {
  try {
    console.log(`Fetching skins from ${API_URL}...`);
    const skinsData = await fetchSkins();
    console.log(`Fetched ${skinsData.length} skins. Processing...`);

    // Ensure directory exists
    const dir = path.dirname(OUTPUT_PATH);
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir, { recursive: true });
    }

    const processedSkins = skinsData.map((item, index) => {
      // Create mock data for prices and predictions
      const price = Number((Math.random() * 500 + 5).toFixed(2));
      const predictionPercent = Number((Math.random() * 25).toFixed(1));
      const trend = Math.random() > 0.5 ? "up" : "down";
      const recommendation = recommendations[Math.floor(Math.random() * recommendations.length)];
      const confidence = Math.floor(Math.random() * 40) + 60; // 60-100

      return {
        id: item.id || `skin-${index}`,
        name: item.name,
        weapon: item.weapon || "Unknown",
        category: "Weapon Skin", // All from this API endpoint are weapon skins
        image: item.image,
        price,
        predictionPercent,
        trend,
        recommendation,
        confidence
      };
    });

    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(processedSkins, null, 2));
    console.log(`Successfully wrote ${processedSkins.length} skins to ${OUTPUT_PATH}`);
  } catch (error) {
    console.error("Error fetching or processing skins:", error);
  }
}

main();
