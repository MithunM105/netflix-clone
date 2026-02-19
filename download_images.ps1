[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$images = @{
    "stranger_things.jpg" = "https://upload.wikimedia.org/wikipedia/en/7/78/Stranger_Things_season_4.jpg";
    "the_witcher.jpg" = "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Witcher_2019_poster.jpg";
    "the_mandalorian.jpg" = "https://upload.wikimedia.org/wikipedia/en/a/a4/The_Mandalorian_S1_Poster.jpg";
    "dark_knight.jpg" = "https://upload.wikimedia.org/wikipedia/en/8/8a/Dark_Knight.jpg";
    "godfather.jpg" = "https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg";
    "arcane.jpg" = "https://upload.wikimedia.org/wikipedia/en/7/77/Arcane_League_of_Legends_poster.jpg";
    "shawshank.jpg" = "https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg";
    "pulp_fiction.jpg" = "https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg";
    "matrix.jpg" = "https://upload.wikimedia.org/wikipedia/en/c/c1/The_Matrix_Poster.jpg";
    "interstellar.jpg" = "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg";
    "gladiator.jpg" = "https://upload.wikimedia.org/wikipedia/en/f/f6/Gladiator_ver1.jpg";
    "parasite.jpg" = "https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png";
    "joker.jpg" = "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg";
    "avengers.jpg" = "https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg";
    "lion_king.jpg" = "https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg"
}

$destDir = "client/public/images"
if (-not (Test-Path -Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir | Out-Null
}

foreach ($name in $images.Keys) {
    try {
        $outPath = Join-Path $destDir $name
        Invoke-WebRequest -Uri $images[$name] -OutFile $outPath
        Write-Host "Downloaded $name"
    } catch {
        Write-Host "Failed to download $name : $_"
    }
}
