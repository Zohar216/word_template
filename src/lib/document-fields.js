import { z } from "zod";

const emptyToUndefined = (value) => (value === "" || value === null || value === undefined ? undefined : value);

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

const optionalText = z.preprocess(emptyToUndefined, z.string().trim().optional());
const requiredText = z.string().trim().min(1, "שדה חובה");
const optionalDate = z.preprocess(emptyToUndefined, z.string().regex(datePattern, "יש להזין תאריך תקין").optional());
const requiredDate = z.string().regex(datePattern, "יש להזין תאריך תקין");
const optionalNumber = z.preprocess((value) => {
  const normalized = emptyToUndefined(value);

  if (normalized === undefined) {
    return undefined;
  }

  const numericValue = typeof normalized === "number" ? normalized : Number(normalized);
  return Number.isNaN(numericValue) ? Number.NaN : numericValue;
}, z.number({ invalid_type_error: "יש להזין מספר תקין" }).finite().optional());

export const documentFieldGroups = [
  {
    key: "general",
    title: "פרטים כלליים",
    description: "פרטי המסמך והלקוח שממלאים את החלק העליון בתבנית.",
    fields: ["serial_num", "machine", "owner", "date"],
  },
  {
    key: "device",
    title: "מכשיר הכיול",
    description: "פרטי הציוד, המדבקה והכיול עצמו.",
    fields: ["calibrator", "calibrator_serial_num", "expaired_date", "place_checked"],
  },
  {
    key: "measurements",
    title: "מדידות",
    description: "הערכים שנכנסים לטבלה ולסיכומים בתבנית.",
    fields: ["c1", "c2", "c3", "avg_1", "cc1", "cc2", "cc3", "avg_2"],
  },
];

export const documentFields = [
  {
    name: "serial_num",
    label: "מספר סידורי",
    placeholder: "[serial_num]",
    type: "text",
    required: true,
    group: "general",
  },
  {
    name: "machine",
    label: "מכשיר",
    placeholder: "[machine]",
    type: "text",
    required: false,
    group: "general",
  },
  {
    name: "owner",
    label: "בעלים",
    placeholder: "[owner]",
    type: "text",
    required: true,
    group: "general",
  },
  {
    name: "date",
    label: "תאריך",
    placeholder: "[date]",
    type: "date",
    required: true,
    group: "general",
  },
  {
    name: "calibrator",
    label: "מכשיר כיול",
    placeholder: "[calibrator]",
    type: "text",
    required: false,
    group: "device",
  },
  {
    name: "calibrator_serial_num",
    label: "מספר סידורי של מכשיר הכיול",
    placeholder: "[calibrator_serial_num]",
    type: "text",
    required: false,
    group: "device",
  },
  {
    name: "expaired_date",
    label: "תאריך תפוגה",
    placeholder: "[expaired_date]",
    type: "date",
    required: false,
    group: "device",
  },
  {
    name: "place_checked",
    label: "מקום הבדיקה",
    placeholder: "[place_checked]",
    type: "text",
    required: false,
    group: "device",
  },
  {
    name: "c1",
    label: "C1",
    placeholder: "[c1]",
    type: "number",
    required: false,
    group: "measurements",
  },
  {
    name: "c2",
    label: "C2",
    placeholder: "[c2]",
    type: "number",
    required: false,
    group: "measurements",
  },
  {
    name: "c3",
    label: "C3",
    placeholder: "[c3]",
    type: "number",
    required: false,
    group: "measurements",
  },
  {
    name: "avg_1",
    label: "ממוצע קבוצה 1",
    placeholder: "[avg_1]",
    type: "number",
    required: false,
    group: "measurements",
    helper: "מחושב אוטומטית מ-C1 עד C3, וניתן גם לעריכה ידנית.",
  },
  {
    name: "cc1",
    label: "CC1",
    placeholder: "[cc1]",
    type: "number",
    required: false,
    group: "measurements",
  },
  {
    name: "cc2",
    label: "CC2",
    placeholder: "[cc2]",
    type: "number",
    required: false,
    group: "measurements",
  },
  {
    name: "cc3",
    label: "CC3",
    placeholder: "[cc3]",
    type: "number",
    required: false,
    group: "measurements",
  },
  {
    name: "avg_2",
    label: "ממוצע קבוצה 2",
    placeholder: "[avg_2]",
    type: "number",
    required: false,
    group: "measurements",
    helper: "מחושב אוטומטית מ-CC1 עד CC3, וניתן גם לעריכה ידנית.",
  },
];

export const documentDefaults = Object.fromEntries(documentFields.map((field) => [field.name, ""]));

export const documentSchema = z.object({
  serial_num: requiredText,
  machine: optionalText,
  owner: requiredText,
  date: requiredDate,
  calibrator: optionalText,
  calibrator_serial_num: optionalText,
  expaired_date: optionalDate,
  place_checked: optionalText,
  c1: optionalNumber,
  c2: optionalNumber,
  c3: optionalNumber,
  avg_1: optionalNumber,
  cc1: optionalNumber,
  cc2: optionalNumber,
  cc3: optionalNumber,
  avg_2: optionalNumber,
});

export const numericFieldNames = ["c1", "c2", "c3", "avg_1", "cc1", "cc2", "cc3", "avg_2"];

export const requiredFieldNames = ["serial_num", "owner", "date"];

export const textFieldNames = ["serial_num", "machine", "owner", "calibrator", "calibrator_serial_num", "place_checked"];

export const dateFieldNames = ["date", "expaired_date"];

export function buildDocxPayload(values) {
  return documentFields.reduce((accumulator, field) => {
    const value = values?.[field.name];
    accumulator[field.name] = value === undefined || value === null ? "" : value;
    return accumulator;
  }, {});
}

export function averageOf(values) {
  const numbers = values
    .map((value) => (value === "" || value === undefined || value === null ? undefined : Number(value)))
    .filter((value) => Number.isFinite(value));

  if (numbers.length !== values.length || numbers.length === 0) {
    return "";
  }

  const average = numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
  return Number.isInteger(average) ? average : Number(average.toFixed(2));
}
