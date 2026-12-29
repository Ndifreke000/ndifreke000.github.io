# Personal site

Source for the portfolio of Ndifreke Ekanem, who works with data in Abuja, Nigeria.

It is a plain HTML, CSS and JavaScript site, so there is nothing to install or build. To view it, run `python3 -m http.server` in this folder and open http://localhost:8000.

| File | Contents |
| --- | --- |
| `index.html` | Page structure, text and styles |
| `assets/data.js` | All projects, jobs, education and the Excel cost lines. Edit this file to change them |
| `assets/app.js` | Project cards that rearrange on scroll, the spreadsheet, charts, project details and the chat box |
| `assets/scene.js` | The 15 moving 3D scenes in the background, drawn with WebGL2 |
| `assets/books.js` | Five closest matches for each of 673 books |
| `assets/cities.js` | Yearly averages for eight cities |

The chat box gives prepared answers. It does not use live AI or send messages anywhere.

## Where the numbers come from

- **Excel cost model:** sample figures from [the workbook](https://github.com/Ndifreke000/IT-Cost-Benefit-Analysis-Model-for-Digital-Transformation). They do not describe a real company.
- **Book finder:** a nearest neighbours model trained on 49,136 Book-Crossing ratings.
- **City chart:** synthetic data. It shows a method and is not a finding about Nigeria.
- **HR figures:** a case study of 50 people.
- **Kaduna AMR Watch:** synthetic data about invented patients.

The CV is kept out of this repository because it holds contact details.
