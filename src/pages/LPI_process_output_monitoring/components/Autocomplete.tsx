import { Autocomplete, TextField } from "@mui/material";

interface AutocompleteProps {
  options: any[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  disabled?: boolean;
  label?: string;
  optionKey: string;
  displayKey?: string;
  placeholder?: string;
  width?: string;
  multiple?: boolean; // ✅ เพิ่ม prop นี้
}

const Daisyui_autocomplete = ({
  options = [],
  value,
  onChange,
  disabled = false,
  label = "Select Option",
  optionKey,
  placeholder,
  width,
  multiple = false,
}: AutocompleteProps) => {
  const safeOptions = Array.isArray(options) ? options : [];

  // ✅ ไม่เพิ่ม ALL ถ้า multiple
  const optionsWithAll = multiple
    ? safeOptions
    : [{ [optionKey]: "ALL" }, ...safeOptions];

  const getOptionLabel = (option: any) => option?.[optionKey] ?? "";

  const selectedOptions = multiple
    ? optionsWithAll.filter((opt) =>
        (value as string[]).includes(opt?.[optionKey])
      )
    : optionsWithAll.find((opt) => opt?.[optionKey] === value) || null;

  return (
    <Autocomplete
      multiple={multiple}
      options={optionsWithAll}
      getOptionLabel={getOptionLabel}
      value={selectedOptions}
      onChange={(_e, newValue) => {
        console.log(`${label} onChange - newValue:`, newValue);
        if (multiple) {
          onChange(
            (newValue as any[]).map((v) => v?.[optionKey]).filter(Boolean)
          );
        } else {
          onChange(newValue ? newValue[optionKey] : "ALL");
        }
      }}
      sx={{ width: width }}
      disabled={disabled}
      isOptionEqualToValue={(option, val) =>
        option?.[optionKey] === val?.[optionKey]
      }
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          variant="outlined"
          size="small"
          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: "var(--color-base-200)",
              borderRadius: "8px",
              transition: "all 0.2s ease-in-out",
              "& fieldset": {
                borderColor: "var(--color-base-300)",
                borderWidth: "1.5px",
              },
              "&:hover": {
                backgroundColor: "var(--color-base-100)",
                "& fieldset": {
                  borderColor: "var(--color-primary)",
                  borderWidth: "1.5px",
                },
              },
              "&.Mui-focused": {
                backgroundColor: "var(--color-base-100)",
                boxShadow: `0 0 0 3px color-mix(in srgb, var(--color-primary) 15%, transparent)`,
                "& fieldset": {
                  borderColor: "var(--color-primary)",
                  borderWidth: "2px",
                },
              },
              "& input": {
                color: "var(--color-base-content)",
                fontSize: "14px",
                "&::-webkit-calendar-picker-indicator": {
                  filter: "var(--color-base-content) opacity(0.7)",
                  cursor: "pointer",
                  "&:hover": {
                    opacity: 1,
                  },
                },
              },
            },
            "& .MuiInputLabel-root": {
              color: "var(--color-base-content)",
              fontSize: "14px",
              fontWeight: 500,
              opacity: 0.8,
              "&.Mui-focused": {
                color: "var(--color-primary)",
                opacity: 1,
              },
              "&.MuiInputLabel-shrink": {
                backgroundColor: "var(--color-base-100)",
                padding: "0 8px",
                borderRadius: "4px",
                transform: "translate(14px, -9px) scale(0.75)",
              },
            },
            "&.Mui-error": {
              "& .MuiOutlinedInput-root": {
                "& fieldset": {
                  borderColor: "var(--color-error)",
                },
                "&:hover fieldset": {
                  borderColor: "var(--color-error)",
                },
                "&.Mui-focused fieldset": {
                  borderColor: "var(--color-error)",
                },
              },
              "& .MuiInputLabel-root": {
                "&.Mui-focused": {
                  color: "var(--color-error)",
                },
              },
            },
          }}
        />
      )}
    />
  );
};

export default Daisyui_autocomplete;
