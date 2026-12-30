import React, { useState } from "react";
import {
  Button,
  Checkbox,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { propertySquare } from "../../config";

const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: "200px",
    },
  },
};

// chap tomondagi filtr. Hozircha ko'rinishi tayyor, tanlangan qiymatlar ro'yxatga hali ta'sir qilmaydi.
const Filter = () => {
  const [searchText, setSearchText] = useState<string>("");
  const [showMore, setShowMore] = useState<boolean>(false);
  const [squares, setSquares] = useState({ start: 0, end: 500 });
  const [propertyPrice, setPropertyPrice] = useState<any>({
    start: 0,
    end: 250000,
  });

  return (
    <Stack className={"filter-main"}>
      <Stack className={"find-your-home"} mb={"40px"}>
        <Typography className={"title-main"}>Find Your Home</Typography>
        <Stack className={"input-box"}>
          <OutlinedInput
            value={searchText}
            type={"text"}
            className={"search-input"}
            placeholder={"What are you looking?"}
            onChange={(e: any) => setSearchText(e.target.value)}
          />
          <img src={"/img/icons/search_icon.png"} alt={""} />
          <Tooltip title="Reset">
            <IconButton>
              <RefreshIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <p className={"title"} style={{ textShadow: "0px 3px 4px #b9b9b9" }}>
          Location
        </p>
        <Stack
          className={`property-location`}
          style={{ height: showMore ? "253px" : "115px" }}
        >
          {["SEOUL", "BUSAN", "DAEGU"].map((location: string) => {
            return (
              <Stack className={"input-box"} key={location}>
                {/* checked={false} qotirilgan, shuning uchun bosilsa ham belgilanmaydi.  */}
                <Checkbox
                  id={location}
                  className="property-checkbox"
                  color="default"
                  size="small"
                  value={location}
                  checked={false}
                />
                <label htmlFor={location} style={{ cursor: "pointer" }}>
                  <Typography className="property-type">{location}</Typography>
                </label>
              </Stack>
            );
          })}
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Property Type</Typography>
        {/* bu yerda checked yozilmagan, shuning uchun katakcha bosilsa belgilanadi (tanlovni brauzerning o'zi eslab turadi) */}
        {["APARTMENT", "HOUSE", "VILLA"].map((type: string) => (
          <Stack className={"input-box"} key={type}>
            <Checkbox
              id={type}
              className="property-checkbox"
              color="default"
              size="small"
              value={type}
            />
            <label htmlFor={type} style={{ cursor: "pointer" }}>
              <Typography className="property-type">{type}</Typography>
            </label>
          </Stack>
        ))}
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Rooms</Typography>
        <Stack className="button-group">
          {["Any", "1", "2", "3", "4", "5+"].map((item, index) => (
            <Button
              key={item}
              sx={{
                // Chekka tugmalar yumaloq, o'rtadagilar to'g'ri burchakli
                borderRadius:
                  index === 0
                    ? "12px 0 0 12px"
                    : index === 5
                      ? "0 12px 12px 0"
                      : 0,
                border: ["2", "4"].includes(item)
                  ? "2px solid #181A20"
                  : "1px solid #b9b9b9",
              }}
            >
              {item}
            </Button>
          ))}
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Bedrooms</Typography>
        <Stack className="button-group">
          {["Any", "1", "2", "3", "4", "5+"].map((item, index) => (
            <Button
              key={item}
              sx={{
                borderRadius:
                  index === 0
                    ? "12px 0 0 12px"
                    : index === 5
                      ? "0 12px 12px 0"
                      : 0,
                border: ["2"].includes(item)
                  ? "2px solid #181A20"
                  : "1px solid #b9b9b9",
              }}
            >
              {item}
            </Button>
          ))}
        </Stack>
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Options</Typography>
        {["Barter", "Rent"].map((option: string) => (
          <Stack className={"input-box"} key={option}>
            <Checkbox
              id={option}
              className="property-checkbox"
              color="default"
              size="small"
              value={option}
            />
            <label htmlFor={option} style={{ cursor: "pointer" }}>
              <Typography className="property-type">{option}</Typography>
            </label>
          </Stack>
        ))}
      </Stack>
      <Stack className={"find-your-home"} mb={"30px"}>
        <Typography className={"title"}>Square meter</Typography>
        <Stack className="square-year-input">
          <FormControl>
            <InputLabel id="square-start-label">Min</InputLabel>
            <Select
              labelId="square-start-label"
              label="Min"
              value={squares.start}
              onChange={(e: any) =>
                setSquares({ ...squares, start: Number(e.target.value) })
              }
              MenuProps={MenuProps}
              sx={{ width: "122px" }}
            >
              {propertySquare.map((square: number) => (
                <MenuItem value={square} key={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <div className="central-divider"></div>
          <FormControl>
            <InputLabel id="square-end-label">Max</InputLabel>
            <Select
              labelId="square-end-label"
              label="Max"
              value={squares.end}
              onChange={(e: any) =>
                setSquares({ ...squares, end: Number(e.target.value) })
              }
              MenuProps={MenuProps}
              sx={{ width: "122px" }}
            >
              {propertySquare.map((square: number) => (
                <MenuItem value={square} key={square}>
                  {square}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Stack>
      <Stack className={"find-your-home"}>
        <Typography className={"title"}>Price Range</Typography>
        <Stack className="square-year-input">
          {/* (Ustazda basqasha): e.target.value har doim matn ("100"), backend esa Int kutadi. To'g'risi: Number(e.target.value) */}
          <input
            type="number"
            placeholder="$ min"
            min={0}
            value={propertyPrice?.start ?? 0}
            onChange={(e: any) => {
              if (e.target.value >= 0) {
                setPropertyPrice({
                  ...propertyPrice,
                  start: Number(e.target.value),
                });
              }
            }}
          />
          <div className="central-divider"></div>
          <input
            type="number"
            placeholder="$ max"
            value={propertyPrice?.end ?? 0}
            onChange={(e: any) => {
              if (e.target.value >= 0) {
                setPropertyPrice({ ...propertyPrice, end: e.target.value });
              }
            }}
          />
        </Stack>
      </Stack>
    </Stack>
  );
};

export default Filter;
