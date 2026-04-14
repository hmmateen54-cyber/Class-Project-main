import React from "react";

function Button({ children }) {
  return (
    <div>
      <button className="hidden md:block bg-orange-700 hover:bg-orange-900 px-3 py-2 rounded text-white cursor-pointer">
        {children}
      </button>
    </div>
  );
}

export default Button;
