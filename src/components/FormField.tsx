import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  children: ReactNode;
};

const FormField = ({ label, children }: FormFieldProps) => {
  return (
    <label className="flex flex-col gap-1 text-sm dark:text-white">
      <span className="font-medium text-gray-700">{label}</span>
      {children}
    </label>
  );
};

export default FormField;
