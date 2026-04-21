# Calibration Document Generator

This project is a Next.js app that fills a Microsoft Word template from a structured form and returns a generated `.docx` file for instant download.

## What It Does

- Collects values for the fields in your calibration form
- Replaces exact placeholders in the Word template, such as `[serial_num]`
- Preserves the existing Word formatting, including Hebrew / RTL text
- Auto-calculates `avg_1` and `avg_2` from the measurement groups

## Run It Locally

```bash
npm install
npm run dev
```

Then open the app in your browser and fill in the form.

## Template File

The server reads this template:

`public/templates/calibration-template.docx`

To replace the template, overwrite that file with your own `.docx` document and keep the same placeholder names in square brackets.

Example:

- `[serial_num]`
- `[owner]`
- `[date]`
- `[calibrator_serial_num]`

## API Flow

1. The user fills the form
2. The frontend sends JSON to `POST /api/generate`
3. The backend loads the DOCX template
4. Placeholders are replaced using exact `[field_name]` matching
5. The generated file is returned as a downloadable `.docx`

## Notes

- Required fields: `serial_num`, `owner`, `date`
- Numeric fields are validated as numbers
- Dates use the browser date input format `YYYY-MM-DD`
- Multiple occurrences of the same placeholder are all replaced

## Files To Know

- [Form UI](./src/components/document-generator.jsx)
- [API Route](./src/app/api/generate/route.js)
- [Template Schema](./src/lib/document-fields.js)
- [Next Layout](./src/app/layout.jsx)
