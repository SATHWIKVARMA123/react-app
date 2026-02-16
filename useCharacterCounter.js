import { useState, useEffect } from "react";

const useCharacterCounter = (initialValue = "", limit = 50) => {
  const [text, setText] = useState(initialValue);
  const [remaining, setRemaining] = useState(limit);

  useEffect(() => {
    setRemaining(limit - text.length);
  }, [text, limit]);

  const handleChange = (e) => {
    if (e.target.value.length <= limit) {
      setText(e.target.value);
    }
  };

  return { text, remaining, handleChange };
};

export default useCharacterCounter;
