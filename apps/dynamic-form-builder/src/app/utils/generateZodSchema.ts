import { z } from "zod";
import { FormSchema, Field } from "../types/form";

export function generateZodSchema(form: FormSchema) {
  const shape: Record<string, z.ZodTypeAny> = {};



  const getFieldSchema = (field: Field): z.ZodTypeAny => {
    switch (field.type) {
      case "text":
        return z.string().trim();

      case "email":
        return z.string().email("Invalid email format");

      case "number":
        return z
          .string()
          .refine((v) => !isNaN(Number(v)), "Must be a valid number");

      case "date":
        return z.string();

      case "checkbox":
        return z
          .union([z.boolean(), z.string()])
          .transform((val) => val === true || val === "on");

      case "radio":
      case "select":
        return z.string();

      default:
        return z.string();
    }
  };

  form.sections.forEach((section) => {
    section.rows.forEach((row) => {
      row.fields.forEach((field: Field) => {
        const fieldName = `field_${field.id}`;

        let rule = getFieldSchema(field);

        if (field.required) {
          rule = rule.refine(
            (val) => {
              if (typeof val === "boolean") return val === true;
              return val !== "" && val !== undefined && val !== null;
            },
            {
              message: `${field.label} is required`,
            }
          );
        }

        shape[fieldName] = rule;
      });
    });
  });

  return z.object(shape);
}
