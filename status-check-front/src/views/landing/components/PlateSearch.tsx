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
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        Sprawdź
      </Button>
    </form>
  );
};

export default PlateSearch;
