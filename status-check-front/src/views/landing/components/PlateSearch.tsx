import { Button } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import "./PlateSearch.scss";
import { useState } from "react";

type PlateSearchPropsType = {
  isPending: boolean;
  onSearch: (value: string) => void;
};

const PlateSearch = ({ isPending, onSearch }: PlateSearchPropsType) => {
  const [plateNumberInputValue, setPlateNumberInputValue] = useState("");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(plateNumberInputValue);
  };

  return (
    <form className="plate-search" onSubmit={handleSubmit}>
      <label className="plate-search__field" htmlFor="plate-number-input">
        <span className="plate-eu" aria-hidden="true">
          <span className="plate-eu__stars" />
          PL
        </span>
        <input
          id="plate-number-input"
          className="plate-search__input"
          aria-label="Numer rejestracyjny"
          placeholder="WA 12345"
          autoComplete="off"
          spellCheck={false}
          value={plateNumberInputValue}
          onChange={(e) => setPlateNumberInputValue(e.target.value)}
          disabled={isPending}
        />
      </label>
      <Button
        type="submit"
        variant="contained"
        disabled={isPending || !plateNumberInputValue.trim()}
        loading={isPending}
        endIcon={<SearchIcon />}
        sx={{
          flexShrink: 0,
          minHeight: 56,
          px: 3.5,
          borderRadius: "12px",
          textTransform: "none",
          fontSize: 16,
          fontWeight: 700,
          boxShadow: "0 8px 20px -6px rgba(217, 109, 55, 0.6)",
          "&:hover": {
            boxShadow: "0 10px 24px -6px rgba(217, 109, 55, 0.7)",
          },
          "&.Mui-disabled": {
            boxShadow: "none",
          },
        }}
      >
        Sprawdź
      </Button>
    </form>
  );
};

export default PlateSearch;
