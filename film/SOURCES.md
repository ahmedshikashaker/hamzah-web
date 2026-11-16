# One Day — sources

Every clip in the film, the hero loop and the per-product loops, with where it came from.
`film/raw/` is not in the repo (about 900 MB); `python3 film/cast/fetch.py` downloads it again from `picks.txt`.

## Footage

Stock clips are from [Pexels](https://www.pexels.com/license/), whose licence allows free commercial use,
modification and use without attribution. It does not allow presenting identifiable people as endorsing a
product: the film shows moments, and no title names a person or claims they use the software.

| Clip | Title on source | Source | Licence | Used in |
|---|---|---|---|---|
| `18338777` | Kuwait Liberation Tower, Kuwait City [ برج التحرير] | https://www.pexels.com/video/kuwait-liberation-tower-kuwait-city-18338777/ | Pexels License | open, site hero loop |
| `10794810` | Sun over Dunes during Sunset | https://www.pexels.com/video/sun-over-dunes-during-sunset-10794810/ | Pexels License | open, site hero loop |
| `34617039` | Aerial View of Kuwait City Urban Highways | https://www.pexels.com/video/aerial-view-of-kuwait-city-urban-highways-34617039/ | Pexels License | open |
| `18338776` | Kuwait Liberation Tower, Kuwait City | https://www.pexels.com/video/kuwait-liberation-tower-kuwait-city-18338776/ | Pexels License | end, site hero loop |
| `5184346` | A Boy Waving His Good Bye Going To School | https://www.pexels.com/video/a-boy-waving-his-good-bye-going-to-school-5184346/ | Pexels License | wasal |
| `5183521` | A Kid Walking With a back Pack | https://www.pexels.com/video/a-kid-walking-with-a-back-pack-5183521/ | Pexels License | wasal |
| `34786893` | Closeup of Mobile with Green Text Bubble | https://www.pexels.com/video/closeup-of-mobile-with-green-text-bubble-34786893/ | Pexels License | wasal |
| `bambini-hero` | Bambini hero film | https://getbambini.com/experience/cinema/hero.mp4 | Hamzah's own product site | bambini |
| `3677022` | Child Playing Building Blocks | https://www.pexels.com/video/child-playing-building-blocks-3677022/ | Pexels License | bambini |
| `40097080` | Busy Metro Station in Dubai Commute | https://www.pexels.com/video/busy-metro-station-in-dubai-commute-40097080/ | Pexels License | hrms |
| `39617498` | Modern Subway Turnstile Entry Scene | https://www.pexels.com/video/modern-subway-turnstile-entry-scene-39617498/ | Pexels License | hrms |
| `7975468` | Businessman on the Phone | https://www.pexels.com/video/businessman-on-the-phone-7975468/ | Pexels License | crm |
| `8921925` | Close Up Video of People Shaking Hands | https://www.pexels.com/video/close-up-video-of-people-shaking-hands-8921925/ | Pexels License | crm |
| `8572177` | Businessman Looking Through a Glass Window | https://www.pexels.com/video/businessman-looking-through-a-glass-window-8572177/ | Pexels License | zacircle |
| `34504411` | Silhouette of Contemplative Man by Window | https://www.pexels.com/video/silhouette-of-contemplative-man-by-window-34504411/ | Pexels License | zacircle |
| `13217151` | Highway Traffic in the City of Riyadh, Saudi Arabia Free ... | https://www.pexels.com/video/highway-traffic-in-the-city-of-riyadh-saudi-arabia-13217151/ | Pexels License | sarj |
| `39425747` | Close-up of Hands on Laptop in Dim Light ... | https://www.pexels.com/video/close-up-of-hands-on-laptop-in-dim-light-39425747/ | Pexels License | sarj |
| `8430960` | Close up of a Barista Making Coffee | https://www.pexels.com/video/close-up-of-a-barista-making-coffee-8430960/ | Pexels License | loyalty-cards |
| `6602062` | A Person Paying Bills Using Smartphone | https://www.pexels.com/video/a-person-paying-bills-using-smartphone-6602062/ | Pexels License | loyalty-cards |
| `28174743` | A woman is sitting at a desk in front of a window | https://www.pexels.com/video/a-woman-is-sitting-at-a-desk-in-front-of-a-window-28174743/ | Pexels License | lms |
| `10396265` | Learning and Taking Notes | https://www.pexels.com/video/learning-and-taking-notes-10396265/ | Pexels License | lms |
| `13643113` | Close up of Cleaning Car | https://www.pexels.com/video/close-up-of-cleaning-car-13643113/ | Pexels License | kingwash |
| `6159207` | Polishing a Black Car | https://www.pexels.com/video/polishing-a-black-car-6159207/ | Pexels License | kingwash |
| `16818471` | A car with water droplets on it | https://www.pexels.com/video/a-car-with-water-droplets-on-it-16818471/ | Pexels License | kingwash |
| `4152442` | Person Walking With A Dog | https://www.pexels.com/video/nature-sky-sunset-person-4152442/ | Pexels License | petlife |
| `4196647` | A Girl With Her Pet Dog Enjoying Nature | https://www.pexels.com/video/nature-sky-sunset-blue-4196647/ | Pexels License | petlife |
| `16062907` | Time Lapse of a Sunset in the City | https://www.pexels.com/video/time-lapse-of-a-sunset-in-the-city-16062907/ | Pexels License | dusk |
| `29813315` | Bustling City Traffic at Twilight | https://www.pexels.com/video/bustling-city-traffic-at-twilight-29813315/ | Pexels License | dusk |
| `28615172` | Dynamic Aerial View of City Night Traffic | https://www.pexels.com/video/dynamic-aerial-view-of-city-night-traffic-28615172/ | Pexels License | dusk |
| `13522169` | Close up of Programming | https://www.pexels.com/video/close-up-of-programming-13522169/ | Pexels License | dusk |
| `5495781` | A Person Working Hard On A Computer Laptop | https://www.pexels.com/video/a-person-working-hard-on-a-computer-laptop-5495781/ | Pexels License | dusk |
| `4190835` | A Shot of the Full Moon | https://www.pexels.com/video/a-shot-of-the-full-moon-4190835/ | Pexels License | end |

## Music

Original. `film/score.py` synthesises the score (FM keys, pad, bass, light percussion at 96 BPM, so one beat is
15 frames and every cut lands on one). Nothing is sampled or licensed. To replace it, write a different
`film/work/score.wav` of the same length and run `python3 film/build.py film`.

## Titles

Rendered from `film/titles/titles.html` with the site's own typefaces (Fraunces, Plus Jakarta Sans, Markazi Text,
IBM Plex Sans Arabic — all SIL Open Font License) and saved as transparent PNGs in `film/titles/png/<lang>/`.

## Rebuild

```
python3 film/cast/fetch.py      # source clips -> film/raw
python3 film/score.py           # score -> film/work/score.wav
python3 film/build.py all       # segments, master, both language cuts, web loops
```
