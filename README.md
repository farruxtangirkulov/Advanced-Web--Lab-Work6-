# My Student Portal

Two-page student portal for **CSIT248 · Web Technologies · Module IV**, built with plain HTML, CSS and JavaScript (no libraries, no jQuery).

## Author

| Field | Value |
| --- | --- |
| Name | Tangirkulov Farrux |
| Enrolment number | A85204925010 |
| Repository | `csit248-portal-5010` |

## My values (Part 2)

The last four digits of my enrolment number `A85204925010` are **5010**, so:

**D1 = 5, D2 = 0, D3 = 1, D4 = 0**

| Value | Meaning | Formula | My value |
| --- | --- | --- | --- |
| P | minimum password length | 6 + (D4 mod 4) = 6 + (0 mod 4) | **6** |
| M | maximum full-name length | 20 + D1 = 20 + 5 | **25** |
| S | number of students in students.json | 5 + (D3 mod 3) = 5 + (1 mod 3) | **6** |
| K | my own marks | (D1 + D2 + D3 + D4) × 4 = 6 × 4, capped at 100 | **24** |
| T | pass mark | 40 + D4 = 40 + 0 | **40** |
| C | accent colour | CSS colour starting with the first letter of my surname (Tangirkulov) | **teal** |

Note: with K = 24 my own grade on the board is **Fail** (24 is below T = 40) — that is simply what the formula gives; requirement R8 only says my entry must carry the K marks and stand last in the file.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page 1 — registration form (R1–R5) |
| `board.html` | Page 2 — marks board loaded from JSON (R6–R10) |
| `style.css` | single external stylesheet, teal accent, `.invalid` state, mobile-friendly table |
| `app.js` | all logic in one external script, loaded with `defer` |
| `students.json` | S = 6 students; my own entry is last with K = 24 marks |

## How to run

`fetch` does not work from `file://` pages, so serve the folder over HTTP first:

- VS Code: right-click `index.html` → **Open with Live Server**, or
- Python: `python3 -m http.server 8000` in this folder, then open `http://localhost:8000/index.html`

## The bug that took me longest

The bug that cost me the most time was a submit handler that seemed to ignore `preventDefault()`, because I had attached the listener to the submit button instead of to the `<form>` element. I only found it after putting `console.log("submit fired")` on the first line of the handler and seeing nothing appear in the console when I clicked the button. With one more hour I would add a live search box above the marks table that filters the rows by student name while you type.
