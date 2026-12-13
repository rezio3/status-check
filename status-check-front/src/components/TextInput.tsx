import { TextField } from "@mui/material";

type TextInputPropsType = {
  inputValue: string;
  setInputValue: (value: string) => void;
  isPending: boolean;
  label: string;
  icon?: React.ReactNode;
};

const TextInput = ({
  inputValue,
  setInputValue,
  isPending,
  label,
  icon,
}: TextInputPropsType) => {
  return (
    <TextField
      id="outlined-basic"
      sx={{
        width: "300px",
        "& .MuiInputBase-input": {
          backgroundColor: "transparent !important",
        },
      }}
      label={
        <div className="d-flex align-items-center gap-2">
          {icon && icon}
          <span>{label}</span>
        </div>
      }
      variant="outlined"
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      disabled={isPending}
    />
  );
};

export default TextInput;
