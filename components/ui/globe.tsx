import React from "react";

const MAP =
  "url('https://cdn.21st.dev/assets/mirror/f2/f2fe23d0c6a8406962e4c5ef969e13dc9de3faf37d3e7258a1067173325b254f.jpg')";

/** A rotating earth. The map tile repeats, so the spin has no visible seam. */
export default function Globe() {
  return <div className="globe" style={{ "--map": MAP } as React.CSSProperties} />;
}
