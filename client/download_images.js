const fs = require('fs');
const path = require('path');
const axios = require('axios');

const images = {
    "stranger_things.jpg": "https://upload.wikimedia.org/wikipedia/en/7/78/Stranger_Things_season_4.jpg",
    "the_witcher.jpg": "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Witcher_2019_poster.jpg",
    "the_mandalorian.jpg": "https://upload.wikimedia.org/wikipedia/en/a/a4/The_Mandalorian_S1_Poster.jpg",
    "dark_knight.jpg": "https://upload.wikimedia.org/wikipedia/en/8/8a/Dark_Knight.jpg",
    "godfather.jpg": "https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg",
    "arcane.jpg": "https://upload.wikimedia.org/wikipedia/en/7/77/Arcane_League_of_Legends_poster.jpg",
    "shawshank.jpg": "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg",
    "pulp_fiction.jpg": "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg",
    "matrix.jpg": "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg",
    "interstellar.jpg": "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    "gladiator.jpg": "https://upload.wikimedia.org/wikipedia/en/f/f6/Gladiator_ver1.jpg",
    "parasite.jpg": "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png",
    "joker.jpg": "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg",
    "avengers.jpg": "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg",
    "lion_king.jpg": "https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg"
};

const destDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
}

async function downloadImage(name, url) {
    const filePath = path.join(destDir, name);
    const writer = fs.createWriteStream(filePath);

    try {
        const response = await axios({
            url,
            method: 'GET',
            responseType: 'stream'
        });

        response.data.pipe(writer);

        return new Promise((resolve, reject) => {
            writer.on('finish', resolve);
            writer.on('error', reject);
        });
    } catch (error) {
        console.error(`Failed to download ${name}: ${error.message}`);
    }
}

async function main() {
    for (const [name, url] of Object.entries(images)) {
        await downloadImage(name, url);
        console.log(`Downloaded ${name}`);
    }
}

main();
