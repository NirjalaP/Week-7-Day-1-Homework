import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { TOOGLE_DARKTHEME } from "./redux/actions";

const DarkThemeToggle = () => {
  const darkThemeEnabled = useSelector(
    (state) => state.preferences.darkThemeEnabled
  );
  const dispach = useDispatch();

  console.log(darkThemeEnabled);

  return (
    <p>
      <input
        type="checkbox"
        checked={darkThemeEnabled}
        onChange={() => dispach({ type: TOOGLE_DARKTHEME })}
      />
      <span>Use Dark Theme</span>
    </p>
  );
};

export default DarkThemeToggle;