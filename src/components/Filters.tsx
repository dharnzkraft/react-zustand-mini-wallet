import FormField from "./FormField";
import Input from "./Input";
import Select from "./Select";

type Props = {
  search: string;
  onSearchChange: (v: string) => void;
  category: string;
  onCategoryChange: (v: string) => void;
  fromDate: string;
  toDate: string;
  onFromDateChange: (v: string) => void;
  onToDateChange: (v: string) => void;
};

const Filters = ({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange
}: Props) => {
  return (
    <form
  className="py-5 grid gap-3 my-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
  aria-label="Transaction filters"
>
  <FormField label="Search Merchant">
    <Input
      type="text"
      value={search}
      onChange={e => onSearchChange(e.target.value)}
    />
  </FormField>

  <FormField label="Category">
    <Select
      value={category}
      onChange={onCategoryChange}
      options={[
        { label: "All", value: "All" },
        { label: "Food", value: "Food" },
        { label: "Transport", value: "Transport" },
        { label: "Transfer", value: "Transfer" }
      ]}
    />
  </FormField>

  <FormField label="From">
    <Input
      type="date"
      value={fromDate}
      onChange={e => onFromDateChange(e.target.value)}
    />
  </FormField>

  <FormField label="To">
    <Input
      type="date"
      value={toDate}
      onChange={e => onToDateChange(e.target.value)}
    />
  </FormField>
</form>
  );
};

export default Filters;
