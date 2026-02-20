# PowerShell script to generate all SVG placeholder images
$imgDir = "c:\Users\Minta\.gemini\antigravity\playground\rapid-ride\images"

# --- HERO ---
@'
<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3A2830"/><stop offset="0.5" stop-color="#2A1E24"/><stop offset="1" stop-color="#1A1215"/></linearGradient>
<radialGradient id="g1" cx="0.4" cy="0.5"><stop offset="0" stop-color="#C9A87C" stop-opacity="0.25"/><stop offset="1" stop-color="transparent"/></radialGradient>
<radialGradient id="g2" cx="0.7" cy="0.3"><stop offset="0" stop-color="#E8C4B8" stop-opacity="0.15"/><stop offset="1" stop-color="transparent"/></radialGradient>
</defs>
<rect width="1600" height="900" fill="url(#bg)"/>
<ellipse cx="640" cy="450" rx="500" ry="350" fill="url(#g1)"/>
<ellipse cx="1100" cy="300" rx="400" ry="280" fill="url(#g2)"/>
<circle cx="700" cy="380" r="150" fill="none" stroke="#C9A87C" stroke-width="0.5" opacity="0.15"/>
<circle cx="700" cy="380" r="220" fill="none" stroke="#C9A87C" stroke-width="0.3" opacity="0.1"/>
<circle cx="900" cy="500" r="100" fill="#E8C4B8" opacity="0.04"/>
</svg>
'@ | Set-Content "$imgDir\hero.jpg" -Encoding UTF8

# --- Collection: Silk ---
@'
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#F5E6E0"/><stop offset="1" stop-color="#E8C4B8"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#C9A87C" stop-opacity="0.2"/><stop offset="1" stop-color="transparent"/></radialGradient>
</defs>
<rect width="600" height="800" fill="url(#bg)"/>
<ellipse cx="300" cy="400" rx="200" ry="200" fill="url(#g)"/>
<circle cx="300" cy="350" r="80" fill="#C9A87C" opacity="0.15"/>
<circle cx="300" cy="350" r="120" fill="none" stroke="#C9A87C" stroke-width="0.5" opacity="0.2"/>
<text x="300" y="600" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#292526" opacity="0.2" letter-spacing="6">SILK CLASSICS</text>
</svg>
'@ | Set-Content "$imgDir\collection-silk.jpg" -Encoding UTF8

# --- Collection: Satin ---
@'
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#DCC9A8"/><stop offset="1" stop-color="#C9A87C"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity="0.15"/><stop offset="1" stop-color="transparent"/></radialGradient>
</defs>
<rect width="600" height="800" fill="url(#bg)"/>
<ellipse cx="300" cy="400" rx="200" ry="200" fill="url(#g)"/>
<circle cx="300" cy="350" r="80" fill="#fff" opacity="0.08"/>
<text x="300" y="600" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#292526" opacity="0.2" letter-spacing="6">SATIN DREAMS</text>
</svg>
'@ | Set-Content "$imgDir\collection-satin.jpg" -Encoding UTF8

# --- Collection: Limited ---
@'
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#292526"/><stop offset="1" stop-color="#121111"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#C9A87C" stop-opacity="0.3"/><stop offset="1" stop-color="transparent"/></radialGradient>
</defs>
<rect width="600" height="800" fill="url(#bg)"/>
<ellipse cx="300" cy="400" rx="200" ry="200" fill="url(#g)"/>
<circle cx="300" cy="350" r="80" fill="#C9A87C" opacity="0.1"/>
<text x="300" y="600" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#C9A87C" opacity="0.3" letter-spacing="6">LIMITED EDITION</text>
</svg>
'@ | Set-Content "$imgDir\collection-limited.jpg" -Encoding UTF8

# --- Product images function ---
function New-ProductSVG($file, $color1, $color2, $accentColor) {
@"
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="$color1"/><stop offset="1" stop-color="$color2"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="$accentColor" stop-opacity="0.2"/><stop offset="1" stop-color="transparent"/></radialGradient>
<filter id="blur"><feGaussianBlur stdDeviation="2"/></filter>
</defs>
<rect width="600" height="800" fill="url(#bg)"/>
<ellipse cx="300" cy="350" rx="160" ry="160" fill="url(#g)"/>
<ellipse cx="300" cy="340" rx="90" ry="85" fill="$accentColor" opacity="0.12" filter="url(#blur)"/>
<circle cx="300" cy="340" r="65" fill="none" stroke="$accentColor" stroke-width="8" opacity="0.2"/>
<circle cx="300" cy="340" r="55" fill="none" stroke="$accentColor" stroke-width="12" opacity="0.08"/>
<circle cx="300" cy="340" r="75" fill="none" stroke="$accentColor" stroke-width="4" opacity="0.15"/>
</svg>
"@ | Set-Content "$imgDir\$file" -Encoding UTF8
}

New-ProductSVG "product-1.jpg" "#FAF4F2" "#F5E6E0" "#E8C4B8"
New-ProductSVG "product-2.jpg" "#F5F3F3" "#E8E5E5" "#292526"
New-ProductSVG "product-3.jpg" "#FAF6F0" "#F0E8DA" "#C9A87C"
New-ProductSVG "product-4.jpg" "#F8F0F4" "#F0E0E8" "#C48B9F"
New-ProductSVG "product-5.jpg" "#FAFAFA" "#F2F0ED" "#C8C4BC"
New-ProductSVG "product-6.jpg" "#F5F0EC" "#E8DDD5" "#4A3728"
New-ProductSVG "product-7.jpg" "#F4F0F8" "#E8DEF0" "#B8A9C9"
New-ProductSVG "product-8.jpg" "#F0F4F0" "#E0E8E0" "#A8B5A0"

# --- Lookbook images ---
@'
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F5E6E0"/><stop offset="0.5" stop-color="#E8D5CC"/><stop offset="1" stop-color="#DCC9A8"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#C9A87C" stop-opacity="0.15"/><stop offset="1" stop-color="transparent"/></radialGradient>
</defs>
<rect width="800" height="1000" fill="url(#bg)"/>
<ellipse cx="400" cy="450" rx="300" ry="300" fill="url(#g)"/>
<circle cx="350" cy="400" r="100" fill="none" stroke="#C9A87C" stroke-width="0.5" opacity="0.2"/>
<circle cx="450" cy="500" r="60" fill="#C9A87C" opacity="0.05"/>
<text x="400" y="750" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#787676" opacity="0.15" letter-spacing="8">LOOKBOOK</text>
</svg>
'@ | Set-Content "$imgDir\lookbook-1.jpg" -Encoding UTF8

@'
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#292526"/><stop offset="0.5" stop-color="#3A2E30"/><stop offset="1" stop-color="#1A1518"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#C9A87C" stop-opacity="0.2"/><stop offset="1" stop-color="transparent"/></radialGradient>
</defs>
<rect width="800" height="1000" fill="url(#bg)"/>
<ellipse cx="400" cy="450" rx="280" ry="280" fill="url(#g)"/>
<circle cx="380" cy="420" r="80" fill="none" stroke="#C9A87C" stroke-width="0.5" opacity="0.15"/>
<text x="400" y="750" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#C9A87C" opacity="0.1" letter-spacing="8">EDITORIAL</text>
</svg>
'@ | Set-Content "$imgDir\lookbook-2.jpg" -Encoding UTF8

# --- About ---
@'
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stop-color="#FAF8F5"/><stop offset="1" stop-color="#F0E8DA"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#C9A87C" stop-opacity="0.15"/><stop offset="1" stop-color="transparent"/></radialGradient>
</defs>
<rect width="800" height="1000" fill="url(#bg)"/>
<ellipse cx="400" cy="450" rx="250" ry="250" fill="url(#g)"/>
<circle cx="400" cy="400" r="100" fill="none" stroke="#C9A87C" stroke-width="0.5" opacity="0.2"/>
<circle cx="400" cy="400" r="150" fill="none" stroke="#C9A87C" stroke-width="0.3" opacity="0.1"/>
<text x="400" y="700" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#787676" opacity="0.12" letter-spacing="8">OUR STORY</text>
</svg>
'@ | Set-Content "$imgDir\about.jpg" -Encoding UTF8

# --- Instagram images ---
$instaColors = @(
  @("#F5E6E0","#E8C4B8"),
  @("#DCC9A8","#C9A87C"),
  @("#292526","#3A2E30"),
  @("#F0E8DA","#DCC9A8"),
  @("#E8DEF0","#B8A9C9"),
  @("#E0E8E0","#A8B5A0")
)

for ($i = 1; $i -le 6; $i++) {
  $c = $instaColors[$i-1]
@"
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="$($c[0])"/><stop offset="1" stop-color="$($c[1])"/></linearGradient>
<radialGradient id="g"><stop offset="0" stop-color="#C9A87C" stop-opacity="0.15"/><stop offset="1" stop-color="transparent"/></radialGradient>
</defs>
<rect width="400" height="400" fill="url(#bg)"/>
<ellipse cx="200" cy="200" rx="120" ry="120" fill="url(#g)"/>
<circle cx="200" cy="180" r="40" fill="none" stroke="#C9A87C" stroke-width="6" opacity="0.12"/>
<circle cx="200" cy="180" r="50" fill="none" stroke="#C9A87C" stroke-width="3" opacity="0.08"/>
</svg>
"@ | Set-Content "$imgDir\insta-$i.jpg" -Encoding UTF8
}

Write-Output "All SVG images generated!"
